import {
  BotDifficulty,
  CLOSE_FULL,
  CLOSE_REPLACED,
  CarCosmetics,
  ClientMessage,
  GameEvent,
  LobbyPlayerInfo,
  MatchState,
  PlayerInput,
  RoomSummary,
  ServerMessage,
  Team,
  UsedInput,
} from '@turbo-swipe/shared';

export type DisconnectReason = 'lost' | 'full' | 'replaced';

export interface NetCallbacks {
  onWelcome: (msg: Extract<ServerMessage, { type: 'welcome' }>) => void;
  onLobbyUpdate: (msg: Extract<ServerMessage, { type: 'lobby_update' }>) => void;
  onSnapshot: (state: MatchState, events: GameEvent[], inputs?: Record<string, UsedInput>) => void;
  onQuickChat: (msg: Extract<ServerMessage, { type: 'quick_chat' }>) => void;
  onPing: (ms: number) => void;
  onDisconnect: (reason: DisconnectReason) => void;
}

export class NetClient {
  private ws: WebSocket | null = null;
  private pingTimer: ReturnType<typeof setInterval> | null = null;
  private serverBaseUrl: string;
  private lastMessageAt = 0;
  private callbacks: NetCallbacks;
  public playerId: string | null = null;
  public roomCode: string | null = null;

  constructor(serverBaseUrl: string, callbacks: NetCallbacks) {
    this.serverBaseUrl = serverBaseUrl;
    this.callbacks = callbacks;
  }

  setServerUrl(url: string): void {
    this.serverBaseUrl = url.trim().replace(/\/+$/, '');
  }

  getServerUrl(): string {
    return this.serverBaseUrl;
  }

  private httpUrl(path: string): string {
    if (!this.serverBaseUrl) return path; // uses same-origin / Vite proxy
    return `${this.serverBaseUrl}${path}`;
  }

  private wsUrl(path: string): string {
    if (!this.serverBaseUrl) {
      const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      return `${proto}//${window.location.host}${path}`;
    }
    const base = this.serverBaseUrl.replace(/^http:/i, 'ws:').replace(/^https:/i, 'wss:');
    return `${base}${path}`;
  }

  async checkHealth(): Promise<{ ok: boolean; runtime?: string; rooms?: number; players?: number }> {
    try {
      const res = await fetch(this.httpUrl('/health'), { signal: AbortSignal.timeout(4000) });
      if (!res.ok) return { ok: false };
      return (await res.json()) as { ok: boolean; runtime?: string; rooms?: number; players?: number };
    } catch {
      return { ok: false };
    }
  }

  async listRooms(): Promise<RoomSummary[]> {
    const res = await fetch(this.httpUrl('/api/rooms'), { signal: AbortSignal.timeout(4000) });
    if (!res.ok) throw new Error('Failed to load rooms');
    const data = (await res.json()) as { rooms: RoomSummary[] };
    return data.rooms ?? [];
  }

  async createRoom(opts: { name?: string; mode: '1v1' | '2v2'; isPublic?: boolean; fillBots?: boolean }): Promise<RoomSummary> {
    const res = await fetch(this.httpUrl('/api/rooms'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(opts),
    });
    if (!res.ok) throw new Error('Could not create room');
    return (await res.json()) as RoomSummary;
  }

  async quickMatch(mode: '1v1' | '2v2'): Promise<RoomSummary> {
    const res = await fetch(this.httpUrl('/api/quickmatch'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode }),
    });
    if (!res.ok) throw new Error('Quick match unavailable');
    return (await res.json()) as RoomSummary;
  }

  connectRoom(code: string, mode: '1v1' | '2v2', who: { name: string; cosmetics: CarCosmetics; key: string; tab: string }): void {
    this.disconnect();
    const cleanCode = code.trim().toUpperCase();
    this.roomCode = cleanCode;

    const ws = new WebSocket(this.wsUrl(`/ws/${encodeURIComponent(cleanCode)}?mode=${mode}&sid=${who.tab}`));
    this.ws = ws;

    ws.addEventListener('open', () => {
      this.send({ type: 'join', name: who.name, cosmetics: who.cosmetics, key: who.key });
      this.pingTimer = setInterval(() => {
        this.send({ type: 'ping', t: performance.now() });
      }, 2000);
    });

    ws.addEventListener('message', (evt) => {
      if (typeof evt.data !== 'string' || this.ws !== ws) return;
      this.lastMessageAt = performance.now();
      let msg: ServerMessage;
      try {
        msg = JSON.parse(evt.data) as ServerMessage;
      } catch {
        return;
      }
      switch (msg.type) {
        case 'welcome':
          this.playerId = msg.playerId;
          this.roomCode = msg.roomCode;
          this.callbacks.onWelcome(msg);
          break;
        case 'lobby_update':
          this.callbacks.onLobbyUpdate(msg);
          break;
        case 'snapshot':
          this.callbacks.onSnapshot(msg.state, msg.events, msg.inputs);
          break;
        case 'quick_chat':
          this.callbacks.onQuickChat(msg);
          break;
        case 'pong':
          this.callbacks.onPing(Math.round(performance.now() - msg.t));
          break;
      }
    });

    ws.addEventListener('close', (evt) => {
      // Ignore stale close events from a socket we already intentionally disconnected/replaced
      if (this.ws !== ws) return;
      this.cleanup();
      this.callbacks.onDisconnect(evt.code === CLOSE_FULL ? 'full' : evt.code === CLOSE_REPLACED ? 'replaced' : 'lost');
    });

    ws.addEventListener('error', () => {
      if (this.ws !== ws) return;
      this.cleanup();
      this.callbacks.onDisconnect('lost');
    });
  }

  /** Phones can cut a connection while you are in another app without saying so. Call this on coming back. */
  checkAlive(): void {
    const ws = this.ws;
    if (!ws || ws.readyState === WebSocket.CONNECTING) return;
    const asked = performance.now();
    this.send({ type: 'ping', t: asked });
    setTimeout(() => {
      if (this.ws !== ws || this.lastMessageAt >= asked) return;
      this.disconnect();
      this.callbacks.onDisconnect('lost');
    }, 2500);
  }

  rename(name: string, cosmetics: CarCosmetics, key: string): void {
    this.send({ type: 'join', name, cosmetics, key });
  }

  sendInput(input: PlayerInput): void {
    this.send({ type: 'input', input });
  }

  setTeam(team: Team): void {
    this.send({ type: 'set_team', team });
  }

  setReady(ready: boolean): void {
    this.send({ type: 'set_ready', ready });
  }

  setConfig(cfg: { mode?: '1v1' | '2v2'; fillBots?: boolean; botDifficulty?: BotDifficulty; isPublic?: boolean }): void {
    this.send({ type: 'set_config', ...cfg });
  }

  startMatch(): void {
    this.send({ type: 'start_match' });
  }

  rematch(): void {
    this.send({ type: 'rematch' });
  }

  sendQuickChat(text: string): void {
    this.send({ type: 'quick_chat', text });
  }

  /** Connected, or on the way there. */
  get isActive(): boolean {
    return this.ws !== null;
  }

  disconnect(): void {
    const old = this.ws;
    this.cleanup();
    if (old) {
      old.onclose = null;
      old.onerror = null;
      old.close();
    }
  }

  private cleanup(): void {
    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    this.ws = null;
    this.playerId = null;
    this.roomCode = null;
  }

  private send(msg: ClientMessage): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(msg));
    }
  }
}

export type { LobbyPlayerInfo };
