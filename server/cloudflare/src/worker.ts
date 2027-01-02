import {
  BotDifficulty,
  CLOSE_FULL,
  CLOSE_REPLACED,
  ClientMessage,
  GameEvent,
  LobbyPlayerInfo,
  MatchState,
  PHYSICS,
  PlayerInput,
  RoomSummary,
  SILENT_SEAT_MS,
  ServerMessage,
  Team,
  cleanCosmetics,
  cleanInput,
  cleanName,
  computeBotInput,
  createCar,
  createDefaultCosmetics,
  createInitialMatchState,
  generateRoomCode,
  publicPlayerId,
  resetKickoff,
  stepMatch,
} from '@turbo-swipe/shared';

const GH_PAGES_ORIGIN = 'https://raw.githubusercontent.com/sjrideout/turbo-swipe/gh-pages';

const MIME_BY_EXT: Record<string, string> = {
  html: 'text/html; charset=utf-8',
  js: 'application/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8',
  json: 'application/json; charset=utf-8',
  webmanifest: 'application/manifest+json; charset=utf-8',
  glb: 'model/gltf-binary',
  mp3: 'audio/mpeg',
  png: 'image/png',
  webp: 'image/webp',
  wasm: 'application/wasm',
  svg: 'image/svg+xml',
  ico: 'image/x-icon',
};

function guessMime(pathname: string): string {
  const ext = pathname.split('.').pop()?.toLowerCase() ?? '';
  return MIME_BY_EXT[ext] ?? 'application/octet-stream';
}

async function serveEdgeAsset(request: Request, url: URL): Promise<Response> {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method Not Allowed', { status: 405 });
  }
  const cleanPath = url.pathname === '/' ? '/index.html' : url.pathname.replace(/\/+$/, '/index.html');
  if (cleanPath.includes('..')) {
    return new Response('Bad Request', { status: 400 });
  }

  const cache = (caches as unknown as { default: Cache }).default;
  const cacheKey = new Request(url.toString(), { method: 'GET' });
  const cached = await cache.match(cacheKey);
  if (cached) {
    return request.method === 'HEAD' ? new Response(null, { status: cached.status, headers: cached.headers }) : cached;
  }

  const upstream = await fetch(`${GH_PAGES_ORIGIN}${cleanPath}`, {
    cf: { cacheEverything: true, cacheTtl: 300 },
  });
  if (!upstream.ok) {
    return new Response('Not Found', { status: 404 });
  }

  const headers = new Headers();
  headers.set('Content-Type', guessMime(cleanPath));
  headers.set(
    'Cache-Control',
    cleanPath.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'public, max-age=300'
  );
  if (cleanPath === '/sw.js') {
    headers.set('Service-Worker-Allowed', '/');
    headers.set('Cache-Control', 'no-cache');
  }

  const res = new Response(upstream.body, { status: 200, headers });
  if (request.method === 'GET') {
    await cache.put(cacheKey, res.clone());
  }
  return request.method === 'HEAD' ? new Response(null, { status: 200, headers }) : res;
}

export interface Env {
  LOBBY_DIRECTORY: DurableObjectNamespace;
  GAME_ROOM: DurableObjectNamespace;
  ASSETS?: Fetcher;
}

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    const url = new URL(request.url);

    if (request.method === 'GET' && url.pathname === '/health') {
      return jsonResponse({ ok: true, runtime: 'cloudflare-workers-durable-objects' });
    }

    const dirStub = env.LOBBY_DIRECTORY.get(env.LOBBY_DIRECTORY.idFromName('global'));

    if (request.method === 'GET' && url.pathname === '/api/rooms') {
      return dirStub.fetch(new Request('https://internal/rooms'));
    }

    if (request.method === 'POST' && url.pathname === '/api/rooms') {
      const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
      const code = generateRoomCode();
      const mode = body.mode === '2v2' ? '2v2' : '1v1';
      const summary: RoomSummary = {
        code,
        name: cleanName(body.name, `Arena ${code}`, 32),
        mode,
        players: 0,
        maxPlayers: mode === '2v2' ? 4 : 2,
        phase: 'lobby',
        isPublic: body.isPublic !== false,
        fillBots: body.fillBots !== false,
      };
      // Pre-configure room Durable Object
      const roomStub = env.GAME_ROOM.get(env.GAME_ROOM.idFromName(code));
      await roomStub.fetch(
        new Request('https://internal/init', { method: 'POST', body: JSON.stringify(summary) })
      );
      await dirStub.fetch(
        new Request('https://internal/upsert', { method: 'POST', body: JSON.stringify(summary) })
      );
      return jsonResponse(summary, 201);
    }

    if (request.method === 'POST' && url.pathname === '/api/quickmatch') {
      const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
      const mode = body.mode === '2v2' ? '2v2' : '1v1';
      const res = await dirStub.fetch(
        new Request('https://internal/quickmatch', { method: 'POST', body: JSON.stringify({ mode }) })
      );
      const found = (await res.json()) as { room: RoomSummary | null };
      if (found.room) {
        return jsonResponse(found.room);
      }
      const code = generateRoomCode();
      const created: RoomSummary = {
        code,
        name: `Quick ${mode.toUpperCase()}`,
        mode,
        players: 0,
        maxPlayers: mode === '2v2' ? 4 : 2,
        phase: 'lobby',
        isPublic: true,
        fillBots: true,
      };
      const roomStub = env.GAME_ROOM.get(env.GAME_ROOM.idFromName(code));
      await roomStub.fetch(
        new Request('https://internal/init', { method: 'POST', body: JSON.stringify(created) })
      );
      await dirStub.fetch(
        new Request('https://internal/upsert', { method: 'POST', body: JSON.stringify(created) })
      );
      return jsonResponse(created);
    }

    const wsMatch = url.pathname.match(/^\/ws\/([A-Za-z0-9_-]{2,12})$/);
    if (wsMatch && request.headers.get('Upgrade')?.toLowerCase() === 'websocket') {
      const code = wsMatch[1].toUpperCase();
      const roomStub = env.GAME_ROOM.get(env.GAME_ROOM.idFromName(code));
      return roomStub.fetch(request);
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return serveEdgeAsset(request, url);
  },
};

/**
 * Global Lobby Directory Durable Object
 */
export class LobbyDirectory {
  private rooms = new Map<string, RoomSummary & { updatedAt: number }>();

  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const now = Date.now();
    // Prune stale lobbies (> 2 min without update)
    for (const [k, v] of this.rooms.entries()) {
      if (now - v.updatedAt > 120_000) this.rooms.delete(k);
    }

    if (url.pathname === '/rooms') {
      const active = Array.from(this.rooms.values())
        .filter((r) => r.isPublic && r.players > 0)
        .map(({ updatedAt: _u, ...rest }) => rest);
      return jsonResponse({ rooms: active });
    }

    if (url.pathname === '/upsert') {
      const summary = (await request.json()) as RoomSummary;
      if (summary.players === 0 && summary.phase !== 'lobby') {
        this.rooms.delete(summary.code);
      } else {
        this.rooms.set(summary.code, { ...summary, updatedAt: now });
      }
      return jsonResponse({ ok: true });
    }

    if (url.pathname === '/remove') {
      const { code } = (await request.json()) as { code: string };
      this.rooms.delete(code);
      return jsonResponse({ ok: true });
    }

    if (url.pathname === '/quickmatch') {
      const { mode } = (await request.json()) as { mode: '1v1' | '2v2' };
      for (const r of this.rooms.values()) {
        if (r.isPublic && r.mode === mode && r.players > 0 && r.players < r.maxPlayers && (r.phase === 'lobby' || r.phase === 'finished')) {
          const { updatedAt: _u, ...rest } = r;
          return jsonResponse({ room: rest });
        }
      }
      return jsonResponse({ room: null });
    }

    return jsonResponse({ error: 'Unknown directory route' }, 404);
  }
}

/** The directory forgets a lobby after two quiet minutes, so a waiting lobby says it is still there this often. */
const DIRECTORY_REFRESH_MS = 45_000;

/** A game in view sends input many times a second. After this long without any, the car stops instead of driving on. */
const INPUT_TIMEOUT_MS = 700;

/** How long an unused lobby keeps its settings. */
const KEEP_LOBBY_MS = 90 * 24 * 60 * 60 * 1000;

type LobbySettings = Pick<RoomSummary, 'name' | 'mode' | 'isPublic' | 'fillBots'> & { botDifficulty: BotDifficulty };

interface CfPlayer {
  id: string;
  sid: string | null;
  lastSeen: number;
  ws: WebSocket;
  info: LobbyPlayerInfo;
  input: PlayerInput;
  inputAt: number;
  inputTicks: number; // physics steps that used this input
  pendingJumpEdge: boolean;
}

const NO_INPUT: PlayerInput = { moveX: 0, moveY: 0, jump: false, jumpPressed: false, boost: false, airRoll: false };

/**
 * Authoritative 120Hz Physics Game Room Durable Object
 */
export class GameRoom {
  private env: Env;
  private storage: DurableObjectStorage;
  private code = 'ROOM';
  private name = 'Turbo Arena';
  private mode: '1v1' | '2v2' = '1v1';
  private isPublic = false; // a code nobody set up stays off the public list
  private fillBots = true;
  private botDifficulty: BotDifficulty = 'chill';
  private state: MatchState = createInitialMatchState('1v1');
  private players = new Map<string, CfPlayer>();
  /** Which car each browser tab had in this match, so someone who drops out gets the same one back. */
  private carByTab = new Map<string, string>();
  private syncedAt = 0;
  private loopTimer: ReturnType<typeof setInterval> | null = null;
  private lastTickMs = 0;
  private accumulator = 0;
  private snapshotCounter = 0;
  private queuedEvents: GameEvent[] = [];

  constructor(ctx: DurableObjectState, env: Env) {
    this.env = env;
    this.storage = ctx.storage;
    this.state.phase = 'lobby';
    // Cloudflare forgets an empty lobby within seconds, so its settings are kept in storage for saved lobbies and links
    void ctx.blockConcurrencyWhile(async () => {
      const saved = await this.storage.get<LobbySettings>('settings');
      if (!saved) return;
      this.name = saved.name;
      this.mode = saved.mode;
      this.isPublic = saved.isPublic;
      this.fillBots = saved.fillBots;
      this.botDifficulty = saved.botDifficulty;
    });
  }

  /** Runs once a lobby has gone unused for KEEP_LOBBY_MS. */
  async alarm(): Promise<void> {
    if (this.players.size === 0) await this.storage.deleteAll();
    else await this.storage.setAlarm(Date.now() + KEEP_LOBBY_MS);
  }

  private async saveSettings(): Promise<void> {
    const { name, mode, isPublic, fillBots, botDifficulty } = this;
    await this.storage.put<LobbySettings>('settings', { name, mode, isPublic, fillBots, botDifficulty });
    await this.storage.setAlarm(Date.now() + KEEP_LOBBY_MS);
  }

  private async renewSettings(): Promise<void> {
    if (await this.storage.get('settings')) await this.storage.setAlarm(Date.now() + KEEP_LOBBY_MS);
  }

  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/init' && request.method === 'POST') {
      const cfg = (await request.json()) as RoomSummary;
      this.code = cfg.code;
      this.name = cfg.name;
      this.mode = cfg.mode;
      this.isPublic = cfg.isPublic;
      this.fillBots = cfg.fillBots;
      await this.saveSettings();
      return jsonResponse({ ok: true });
    }

    if (request.headers.get('Upgrade')?.toLowerCase() === 'websocket') {
      const wsMatch = url.pathname.match(/^\/ws\/([A-Za-z0-9_-]{2,12})$/);
      if (wsMatch) this.code = wsMatch[1].toUpperCase();

      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);
      server.accept();

      const sid = url.searchParams.get('sid');
      const seat = this.takeSeat(sid);
      if (!seat.ok) {
        server.close(CLOSE_FULL, 'full');
        return new Response(null, { status: 101, webSocket: client });
      }

      const playerId = `cf_${crypto.randomUUID().slice(0, 8)}`;
      const isHost = this.players.size === 0 || !!seat.previous?.isHost;
      if (isHost) for (const p of this.players.values()) p.info.isHost = false;
      const team = this.pickTeam(seat.previous?.team);
      const player: CfPlayer = {
        id: playerId,
        sid,
        lastSeen: Date.now(),
        ws: server,
        info: {
          id: playerId,
          name: `Pilot ${playerId.slice(-4).toUpperCase()}`,
          team,
          ready: false,
          isHost,
          cosmetics: createDefaultCosmetics(team),
        },
        input: NO_INPUT,
        inputAt: 0,
        inputTicks: 0,
        pendingJumpEdge: false,
      };
      this.players.set(playerId, player);

      this.sendTo(player, {
        type: 'welcome',
        playerId,
        roomCode: this.code,
        roomName: this.name,
        mode: this.mode,
        fillBots: this.fillBots,
        botDifficulty: this.botDifficulty,
        isPublic: this.isPublic,
        players: this.getLobbyList(),
        state: this.state,
      });

      this.broadcastLobby();
      void this.syncDirectory();

      server.addEventListener('message', (evt) => {
        if (typeof evt.data === 'string') {
          this.handleMessage(playerId, evt.data);
        }
      });

      server.addEventListener('close', () => this.onDisconnect(playerId));
      server.addEventListener('error', () => this.onDisconnect(playerId));

      return new Response(null, { status: 101, webSocket: client });
    }

    return jsonResponse({ error: 'Expected WebSocket upgrade' }, 426);
  }

  private get maxPlayers(): number {
    return this.mode === '2v2' ? 4 : 2;
  }

  private getLobbyList(): LobbyPlayerInfo[] {
    return Array.from(this.players.values()).map((p) => p.info);
  }

  /** Frees this tab's old seat, then says whether there is room. */
  private takeSeat(sid: string | null): { ok: boolean; previous?: LobbyPlayerInfo } {
    let previous: LobbyPlayerInfo | undefined;
    for (const p of [...this.players.values()]) {
      if (sid && p.sid === sid) {
        previous = { ...p.info };
        this.drop(p, CLOSE_REPLACED);
      }
    }
    if (this.players.size >= this.maxPlayers) {
      const silent = [...this.players.values()].find((p) => Date.now() - p.lastSeen > SILENT_SEAT_MS);
      if (silent) this.drop(silent, CLOSE_FULL);
    }
    return { ok: this.players.size < this.maxPlayers, previous };
  }

  private drop(player: CfPlayer, code: number): void {
    this.onDisconnect(player.id);
    try {
      player.ws.close(code);
    } catch {
      // already closed
    }
  }

  private pickTeam(requested?: Team, self?: CfPlayer): Team {
    let blue = 0;
    let orange = 0;
    for (const p of this.players.values()) {
      if (p === self) continue;
      if (p.info.team === 'blue') blue++;
      else orange++;
    }
    const perTeam = this.mode === '2v2' ? 2 : 1;
    if (requested === 'blue' && blue < perTeam) return 'blue';
    if (requested === 'orange' && orange < perTeam) return 'orange';
    return blue <= orange ? 'blue' : 'orange';
  }

  private onDisconnect(playerId: string): void {
    const removed = this.players.get(playerId);
    if (!removed) return;
    this.players.delete(playerId);
    if (removed.info.isHost && this.players.size > 0) {
      const next = this.players.values().next().value;
      if (next) next.info.isHost = true;
    }
    const car = this.state.cars.find((c) => c.id === playerId);
    if (car && removed.sid) this.carByTab.set(removed.sid, playerId);
    if (car && this.state.phase !== 'lobby' && this.players.size > 0) {
      car.isBot = true;
      car.botDifficulty = this.botDifficulty;
      car.name = `${car.name} (BOT)`;
    }
    if (this.players.size === 0) {
      this.stopLoop();
      this.state.phase = 'lobby';
      void this.renewSettings();
    } else {
      this.broadcastLobby();
    }
    void this.syncDirectory();
  }

  private handleMessage(playerId: string, raw: string): void {
    const player = this.players.get(playerId);
    if (!player) return;
    player.lastSeen = Date.now();
    let msg: ClientMessage;
    try {
      msg = JSON.parse(raw) as ClientMessage;
    } catch {
      return;
    }
    if (!msg || typeof msg !== 'object') return;
    switch (msg.type) {
      case 'join':
        player.info.name = cleanName(msg.name, 'Pilot');
        if (msg.cosmetics) player.info.cosmetics = cleanCosmetics(msg.cosmetics, player.info.team);
        if (msg.team) player.info.team = this.pickTeam(msg.team, player);
        // Joining mid-match takes over a bot's car, so a friend who opens the link late still gets to play
        if (this.state.phase !== 'lobby' && this.state.phase !== 'finished' && !this.state.cars.some((c) => c.id === playerId)) {
          const oldCar = player.sid ? this.carByTab.get(player.sid) : undefined;
          const botCar = this.state.cars.find((c) => c.isBot && c.id === oldCar) ?? this.state.cars.find((c) => c.isBot && c.team === player.info.team) ?? this.state.cars.find((c) => c.isBot);
          if (botCar) {
            botCar.id = player.id;
            botCar.name = player.info.name;
            botCar.isBot = false;
            botCar.cosmetics = player.info.cosmetics;
            player.info.team = botCar.team;
          }
        }
        void publicPlayerId(msg.key).then((pid) => {
          if (!pid || pid === player.info.pid || !this.players.has(playerId)) return;
          player.info.pid = pid;
          this.broadcastLobby();
        });
        this.broadcastLobby();
        void this.syncDirectory();
        break;
      case 'set_team':
        if (this.betweenMatches) {
          player.info.team = this.pickTeam(msg.team, player);
          this.broadcastLobby();
        }
        break;
      case 'set_ready':
        player.info.ready = !!msg.ready;
        this.broadcastLobby();
        if (this.betweenMatches && this.players.size >= 2 && Array.from(this.players.values()).every((p) => p.info.ready)) {
          this.startMatch();
        }
        break;
      case 'set_config':
        if (!player.info.isHost || !this.betweenMatches) return;
        if (msg.mode === '2v2' || (msg.mode === '1v1' && this.players.size <= 2)) this.mode = msg.mode;
        this.evenTeams();
        if (typeof msg.fillBots === 'boolean') this.fillBots = msg.fillBots;
        if (msg.botDifficulty && ['chill', 'rookie', 'pro', 'allstar'].includes(msg.botDifficulty)) this.botDifficulty = msg.botDifficulty;
        if (typeof msg.isPublic === 'boolean') this.isPublic = msg.isPublic;
        void this.saveSettings();
        this.broadcastLobby();
        void this.syncDirectory();
        break;
      case 'start_match':
        if (player.info.isHost) this.startMatch();
        break;
      case 'rematch':
        if (this.state.phase === 'finished') this.startMatch();
        break;
      case 'input':
        player.input = cleanInput(msg.input);
        player.inputTicks = 0;
        if (player.input.jumpPressed) player.pendingJumpEdge = true;
        player.inputAt = Date.now();
        break;
      case 'quick_chat': {
        const text = String(msg.text || '').trim().slice(0, 32);
        if (text) {
          this.broadcast({ type: 'quick_chat', playerId: player.id, playerName: player.info.name, team: player.info.team, text });
        }
        break;
      }
      case 'ping':
        this.sendTo(player, { type: 'pong', t: msg.t, serverTime: Date.now() });
        if (Date.now() - this.syncedAt > DIRECTORY_REFRESH_MS) void this.syncDirectory();
        break;
    }
  }

  /** Teams and settings can change before the first match and after each one. */
  private get betweenMatches(): boolean {
    return this.state.phase === 'lobby' || this.state.phase === 'finished';
  }

  /** Going from 2v2 to 1v1 can leave both players on one team. The host keeps theirs. */
  private evenTeams(): void {
    if (this.mode !== '1v1' || this.players.size !== 2) return;
    const [a, b] = [...this.players.values()].sort((x, y) => Number(y.info.isHost) - Number(x.info.isHost));
    if (a.info.team === b.info.team) b.info.team = a.info.team === 'blue' ? 'orange' : 'blue';
  }

  private startMatch(): void {
    this.carByTab.clear();
    this.state = createInitialMatchState(this.mode);
    const perTeam = this.mode === '2v2' ? 2 : 1;
    const blueHumans = Array.from(this.players.values()).filter((p) => p.info.team === 'blue');
    const orangeHumans = Array.from(this.players.values()).filter((p) => p.info.team === 'orange');

    const cars = [];
    blueHumans.forEach((p, i) => cars.push(createCar(p.id, p.info.name, 'blue', i, false, p.info.cosmetics)));
    orangeHumans.forEach((p, i) => cars.push(createCar(p.id, p.info.name, 'orange', i, false, p.info.cosmetics)));

    const botModels = ['mega-hummer', 'hex-crawler', 'hyper-viper', 'octane-sedan'];
    const botNames = ['LAVATRICE', 'NEW FRIDGE', 'REBEL BROCCOLI', 'SELF-CHECKOUT'];
    if (this.fillBots || blueHumans.length === 0 || orangeHumans.length === 0) {
      for (let i = blueHumans.length; i < perTeam; i++) {
        cars.push(createCar(`bot-b-${i}`, botNames[i % 4], 'blue', i, true, createDefaultCosmetics('blue', botModels[i % 4], 'lavatrice'), this.botDifficulty));
      }
      for (let i = orangeHumans.length; i < perTeam; i++) {
        cars.push(createCar(`bot-o-${i}`, botNames[(i + 1) % 4], 'orange', i, true, createDefaultCosmetics('orange', botModels[(i + 1) % 4], 'fridge-war'), this.botDifficulty));
      }
    }

    this.state.cars = cars;
    resetKickoff(this.state);
    this.state.phase = 'countdown';
    this.state.phaseTimer = PHYSICS.COUNTDOWN_TIME;
    this.queuedEvents = [{ type: 'countdown', value: 3 }];
    this.startLoop();
    this.broadcastSnapshot();
    void this.syncDirectory();
  }

  private startLoop(): void {
    this.stopLoop();
    this.lastTickMs = Date.now();
    this.accumulator = 0;
    this.snapshotCounter = 0;

    this.loopTimer = setInterval(() => {
      const now = Date.now();
      const dt = Math.min(0.05, (now - this.lastTickMs) / 1000);
      this.lastTickMs = now;
      this.accumulator += dt;

      while (this.accumulator >= PHYSICS.FIXED_DT) {
        this.accumulator -= PHYSICS.FIXED_DT;
        const inputs: Record<string, PlayerInput> = {};
        for (const p of this.players.values()) {
          const input = now - p.inputAt > INPUT_TIMEOUT_MS ? NO_INPUT : p.input;
          inputs[p.id] = { ...input, jumpPressed: p.pendingJumpEdge };
          p.pendingJumpEdge = false;
          p.inputTicks++;
        }
        for (const car of this.state.cars) {
          if (car.isBot) inputs[car.id] = computeBotInput(this.state, car);
        }
        const evts = stepMatch(this.state, inputs, PHYSICS.FIXED_DT);
        if (evts.length > 0) this.queuedEvents.push(...evts);
      }

      this.snapshotCounter++;
      if (this.snapshotCounter >= 2 || this.queuedEvents.length > 0) {
        this.snapshotCounter = 0;
        this.broadcastSnapshot();
      }

      // Stop ticking once match ends so finished rooms don't burn DO CPU forever
      if (this.state.phase === 'finished') {
        this.stopLoop();
        for (const p of this.players.values()) p.info.ready = false;
        this.broadcastLobby();
        void this.syncDirectory();
      }
    }, 16);
  }

  private stopLoop(): void {
    if (this.loopTimer) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  private async syncDirectory(): Promise<void> {
    this.syncedAt = Date.now();
    const dirStub = this.env.LOBBY_DIRECTORY.get(this.env.LOBBY_DIRECTORY.idFromName('global'));
    if (this.players.size === 0) {
      await dirStub.fetch(new Request('https://internal/remove', { method: 'POST', body: JSON.stringify({ code: this.code }) }));
    } else {
      const summary: RoomSummary = {
        code: this.code,
        name: this.name,
        mode: this.mode,
        players: this.players.size,
        maxPlayers: this.maxPlayers,
        phase: this.state.phase,
        isPublic: this.isPublic,
        fillBots: this.fillBots,
      };
      await dirStub.fetch(new Request('https://internal/upsert', { method: 'POST', body: JSON.stringify(summary) }));
    }
  }

  private broadcastLobby(): void {
    this.broadcast({
      type: 'lobby_update',
      players: this.getLobbyList(),
      mode: this.mode,
      fillBots: this.fillBots,
      botDifficulty: this.botDifficulty,
      isPublic: this.isPublic,
    });
  }

  private broadcastSnapshot(): void {
    const events = this.queuedEvents;
    this.queuedEvents = [];
    const now = Date.now();
    const inputs = Object.fromEntries(
      [...this.players.values()].map((p) => [p.id, { input: now - p.inputAt > INPUT_TIMEOUT_MS ? NO_INPUT : p.input, ticks: p.inputTicks }])
    );
    this.broadcast({ type: 'snapshot', state: this.state, inputs, events, serverTime: now });
  }

  private sendTo(player: CfPlayer, msg: ServerMessage): void {
    try {
      player.ws.send(JSON.stringify(msg));
    } catch {
      // closed
    }
  }

  private broadcast(msg: ServerMessage): void {
    const payload = JSON.stringify(msg);
    for (const p of this.players.values()) {
      try {
        p.ws.send(payload);
      } catch {
        // closed
      }
    }
  }
}
