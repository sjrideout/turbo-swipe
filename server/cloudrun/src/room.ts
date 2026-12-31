import {
  BotDifficulty,
  CarCosmetics,
  ClientMessage,
  GameEvent,
  LobbyPlayerInfo,
  MatchState,
  PHYSICS,
  PlayerInput,
  RoomSummary,
  ServerMessage,
  Team,
  computeBotInput,
  createCar,
  createDefaultCosmetics,
  createInitialMatchState,
  resetKickoff,
  stepMatch,
} from '@turbo-swipe/shared';

export interface RoomSocket {
  send(data: string): void;
  close(): void;
}

interface ConnectedPlayer {
  id: string;
  socket: RoomSocket;
  info: LobbyPlayerInfo;
  input: PlayerInput;
  pendingJumpEdge: boolean;
}

export class GameRoomController {
  readonly code: string;
  name: string;
  mode: '1v1' | '2v2';
  isPublic: boolean;
  fillBots: boolean;
  botDifficulty: BotDifficulty;
  state: MatchState;

  private players = new Map<string, ConnectedPlayer>();
  private loopTimer: ReturnType<typeof setInterval> | null = null;
  private lastTickMs = 0;
  private accumulator = 0;
  private snapshotCounter = 0;
  private queuedEvents: GameEvent[] = [];
  private onSummaryChange?: (summary: RoomSummary | null) => void;
  private emptySince: number | null = null;

  constructor(
    code: string,
    opts?: {
      name?: string;
      mode?: '1v1' | '2v2';
      isPublic?: boolean;
      fillBots?: boolean;
      botDifficulty?: BotDifficulty;
      onSummaryChange?: (summary: RoomSummary | null) => void;
    }
  ) {
    this.code = code;
    this.name = opts?.name?.trim() || `Arena ${code}`;
    this.mode = opts?.mode ?? '1v1';
    this.isPublic = opts?.isPublic ?? true;
    this.fillBots = opts?.fillBots ?? true;
    this.botDifficulty = opts?.botDifficulty ?? 'chill';
    this.onSummaryChange = opts?.onSummaryChange;
    this.state = createInitialMatchState(this.mode);
    this.state.phase = 'lobby';
  }

  get maxPlayers(): number {
    return this.mode === '2v2' ? 4 : 2;
  }

  get playerCount(): number {
    return this.players.size;
  }

  get isExpired(): boolean {
    return this.players.size === 0 && this.emptySince !== null && Date.now() - this.emptySince > 45_000;
  }

  getSummary(): RoomSummary {
    return {
      code: this.code,
      name: this.name,
      mode: this.mode,
      players: this.players.size,
      maxPlayers: this.maxPlayers,
      phase: this.state.phase,
      isPublic: this.isPublic,
      fillBots: this.fillBots,
    };
  }

  private getLobbyList(): LobbyPlayerInfo[] {
    return Array.from(this.players.values()).map((p) => p.info);
  }

  private pickTeam(requested?: Team): Team {
    let blue = 0;
    let orange = 0;
    for (const p of this.players.values()) {
      if (p.info.team === 'blue') blue++;
      else orange++;
    }
    const perTeam = this.mode === '2v2' ? 2 : 1;
    if (requested === 'blue' && blue < perTeam) return 'blue';
    if (requested === 'orange' && orange < perTeam) return 'orange';
    return blue <= orange ? 'blue' : 'orange';
  }

  addConnection(socket: RoomSocket, playerId: string): void {
    this.emptySince = null;
    const isFirst = this.players.size === 0;
    const team = this.pickTeam();
    const player: ConnectedPlayer = {
      id: playerId,
      socket,
      info: {
        id: playerId,
        name: `Pilot ${playerId.slice(-4).toUpperCase()}`,
        team,
        ready: false,
        isHost: isFirst,
        cosmetics: createDefaultCosmetics(team),
      },
      input: { moveX: 0, moveY: 0, jump: false, jumpPressed: false, boost: false, airRoll: false },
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
    this.onSummaryChange?.(this.getSummary());
  }

  removeConnection(playerId: string): void {
    const removed = this.players.get(playerId);
    if (!removed) return;
    this.players.delete(playerId);

    // Promote new host if host left
    if (removed.info.isHost && this.players.size > 0) {
      const next = this.players.values().next().value;
      if (next) next.info.isHost = true;
    }

    // If match is in progress and a human left, convert their car to a bot so the match stays playable
    const car = this.state.cars.find((c) => c.id === playerId);
    if (car && this.state.phase !== 'lobby' && this.players.size > 0) {
      car.isBot = true;
      car.botDifficulty = this.botDifficulty;
      car.name = `${car.name} (BOT)`;
    }

    if (this.players.size === 0) {
      this.stopLoop();
      this.emptySince = Date.now();
      this.onSummaryChange?.(null);
    } else {
      this.broadcastLobby();
      this.onSummaryChange?.(this.getSummary());
    }
  }

  handleMessage(playerId: string, raw: string): void {
    const player = this.players.get(playerId);
    if (!player) return;
    let msg: ClientMessage;
    try {
      msg = JSON.parse(raw) as ClientMessage;
    } catch {
      return;
    }

    switch (msg.type) {
      case 'join': {
        const cleanName = (msg.name || 'Pilot').trim().slice(0, 16) || 'Pilot';
        player.info.name = cleanName;
        if (msg.cosmetics) {
          player.info.cosmetics = msg.cosmetics;
        }
        if (msg.team) {
          player.info.team = this.pickTeam(msg.team);
        }
        // If joining mid-game with an open bot slot, take over the bot's car!
        if (this.state.phase !== 'lobby' && this.state.phase !== 'finished') {
          const botCar = this.state.cars.find((c) => c.isBot && c.team === player.info.team) ?? this.state.cars.find((c) => c.isBot);
          if (botCar) {
            botCar.id = player.id;
            botCar.name = player.info.name;
            botCar.isBot = false;
            botCar.cosmetics = player.info.cosmetics;
            player.info.team = botCar.team;
          }
        }
        this.broadcastLobby();
        this.onSummaryChange?.(this.getSummary());
        break;
      }

      case 'set_team': {
        if (this.state.phase !== 'lobby') return;
        const perTeam = this.mode === '2v2' ? 2 : 1;
        let count = 0;
        for (const p of this.players.values()) {
          if (p.id !== playerId && p.info.team === msg.team) count++;
        }
        if (count < perTeam) {
          player.info.team = msg.team;
          this.broadcastLobby();
        }
        break;
      }

      case 'set_ready': {
        player.info.ready = !!msg.ready;
        this.broadcastLobby();
        // Auto-start when at least 2 humans are present and everyone is ready
        if (this.state.phase === 'lobby' && this.players.size >= 2) {
          const allReady = Array.from(this.players.values()).every((p) => p.info.ready);
          if (allReady) this.startMatch();
        }
        break;
      }

      case 'set_config': {
        if (!player.info.isHost || this.state.phase !== 'lobby') return;
        if (msg.mode) this.mode = msg.mode;
        if (typeof msg.fillBots === 'boolean') this.fillBots = msg.fillBots;
        if (msg.botDifficulty) this.botDifficulty = msg.botDifficulty;
        if (typeof msg.isPublic === 'boolean') this.isPublic = msg.isPublic;
        this.broadcastLobby();
        this.onSummaryChange?.(this.getSummary());
        break;
      }

      case 'start_match': {
        if (!player.info.isHost) return;
        this.startMatch();
        break;
      }

      case 'rematch': {
        if (this.state.phase === 'finished') {
          this.startMatch();
        }
        break;
      }

      case 'input': {
        if (msg.input.jumpPressed) {
          player.pendingJumpEdge = true;
        }
        player.input = msg.input;
        break;
      }

      case 'quick_chat': {
        const text = String(msg.text || '').trim().slice(0, 32);
        if (!text) return;
        this.broadcast({
          type: 'quick_chat',
          playerId: player.id,
          playerName: player.info.name,
          team: player.info.team,
          text,
        });
        break;
      }

      case 'ping': {
        this.sendTo(player, { type: 'pong', t: msg.t, serverTime: Date.now() });
        break;
      }
    }
  }

  startMatch(): void {
    this.state = createInitialMatchState(this.mode);
    const perTeam = this.mode === '2v2' ? 2 : 1;
    const blueHumans = Array.from(this.players.values()).filter((p) => p.info.team === 'blue');
    const orangeHumans = Array.from(this.players.values()).filter((p) => p.info.team === 'orange');

    const cars = [];
    for (let i = 0; i < blueHumans.length; i++) {
      const p = blueHumans[i];
      cars.push(createCar(p.id, p.info.name, 'blue', i, false, p.info.cosmetics));
    }
    for (let i = 0; i < orangeHumans.length; i++) {
      const p = orangeHumans[i];
      cars.push(createCar(p.id, p.info.name, 'orange', i, false, p.info.cosmetics));
    }

    const botModels = ['mega-hummer', 'hex-crawler', 'hyper-viper', 'octane-sedan'];
    const botNames = ['LAVATRICE', 'NEW FRIDGE', 'REBEL BROCCOLI', 'SELF-CHECKOUT'];
    if (this.fillBots || orangeHumans.length === 0 || blueHumans.length === 0) {
      let bIdx = blueHumans.length;
      while (bIdx < perTeam) {
        const cos = createDefaultCosmetics('blue', botModels[bIdx % botModels.length], 'lavatrice');
        cars.push(createCar(`bot-blue-${bIdx}`, botNames[bIdx % botNames.length], 'blue', bIdx, true, cos, this.botDifficulty));
        bIdx++;
      }
      let oIdx = orangeHumans.length;
      while (oIdx < perTeam) {
        const cos = createDefaultCosmetics('orange', botModels[(oIdx + 1) % botModels.length], 'fridge-war');
        cars.push(createCar(`bot-orange-${oIdx}`, botNames[(oIdx + 1) % botNames.length], 'orange', oIdx, true, cos, this.botDifficulty));
        oIdx++;
      }
    }

    this.state.cars = cars;
    resetKickoff(this.state);
    this.state.phase = 'countdown';
    this.state.phaseTimer = PHYSICS.COUNTDOWN_TIME;
    this.queuedEvents = [{ type: 'countdown', value: 3 }];

    this.startLoop();
    this.broadcastSnapshot();
    this.onSummaryChange?.(this.getSummary());
  }

  private startLoop(): void {
    this.stopLoop();
    this.lastTickMs = Date.now();
    this.accumulator = 0;
    this.snapshotCounter = 0;

    // 60Hz host tick stepping 120Hz physics (2 substeps/tick), broadcasting snapshots at 30Hz!
    this.loopTimer = setInterval(() => {
      const now = Date.now();
      const elapsed = Math.min(0.05, (now - this.lastTickMs) / 1000);
      this.lastTickMs = now;
      this.accumulator += elapsed;

      while (this.accumulator >= PHYSICS.FIXED_DT) {
        this.accumulator -= PHYSICS.FIXED_DT;

        const inputs: Record<string, PlayerInput> = {};
        for (const p of this.players.values()) {
          inputs[p.id] = {
            ...p.input,
            jumpPressed: p.pendingJumpEdge,
          };
          p.pendingJumpEdge = false;
        }
        for (const car of this.state.cars) {
          if (car.isBot) {
            inputs[car.id] = computeBotInput(this.state, car);
          }
        }

        const evts = stepMatch(this.state, inputs, PHYSICS.FIXED_DT);
        if (evts.length > 0) {
          this.queuedEvents.push(...evts);
        }
      }

      this.snapshotCounter++;
      if (this.snapshotCounter >= 2 || this.queuedEvents.length > 0) {
        this.snapshotCounter = 0;
        this.broadcastSnapshot();
      }

      if (this.state.phase === 'finished') {
        this.stopLoop();
        for (const p of this.players.values()) p.info.ready = false;
        this.broadcastLobby();
        this.onSummaryChange?.(this.getSummary());
      }
    }, 16);
  }

  stopLoop(): void {
    if (this.loopTimer) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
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
    this.broadcast({
      type: 'snapshot',
      state: this.state,
      events,
      serverTime: Date.now(),
    });
  }

  private sendTo(player: ConnectedPlayer, msg: ServerMessage): void {
    try {
      player.socket.send(JSON.stringify(msg));
    } catch {
      // ignore closed socket
    }
  }

  private broadcast(msg: ServerMessage): void {
    const payload = JSON.stringify(msg);
    for (const player of this.players.values()) {
      try {
        player.socket.send(payload);
      } catch {
        // ignore closed socket
      }
    }
  }
}

export function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}
