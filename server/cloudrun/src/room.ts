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
  publicPlayerId,
  resetKickoff,
  stepMatch,
} from '@turbo-swipe/shared';

export interface RoomSocket {
  send(data: string): void;
  close(code?: number): void;
}

interface ConnectedPlayer {
  id: string;
  sid: string | null;
  lastSeen: number;
  socket: RoomSocket;
  info: LobbyPlayerInfo;
  input: PlayerInput;
  inputTicks: number; // physics steps that used this input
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
    this.name = cleanName(opts?.name, `Arena ${code}`, 32);
    this.mode = opts?.mode ?? '1v1';
    this.isPublic = opts?.isPublic ?? false; // a code nobody set up stays off the public list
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

  private drop(player: ConnectedPlayer, code: number): void {
    this.removeConnection(player.id);
    player.socket.close(code);
  }

  addConnection(socket: RoomSocket, playerId: string, sid: string | null): void {
    const seat = this.takeSeat(sid);
    if (!seat.ok) {
      socket.close(CLOSE_FULL);
      return;
    }
    this.emptySince = null;
    const isHost = this.players.size === 0 || !!seat.previous?.isHost;
    if (isHost) for (const p of this.players.values()) p.info.isHost = false;
    const team = this.pickTeam(seat.previous?.team);
    const player: ConnectedPlayer = {
      id: playerId,
      sid,
      lastSeen: Date.now(),
      socket,
      info: {
        id: playerId,
        name: `Pilot ${playerId.slice(-4).toUpperCase()}`,
        team,
        ready: false,
        isHost,
        cosmetics: createDefaultCosmetics(team),
      },
      input: { moveX: 0, moveY: 0, jump: false, jumpPressed: false, boost: false, airRoll: false },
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
      this.state.phase = 'lobby';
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
    player.lastSeen = Date.now();
    let msg: ClientMessage;
    try {
      msg = JSON.parse(raw) as ClientMessage;
    } catch {
      return;
    }
    if (!msg || typeof msg !== 'object') return;

    switch (msg.type) {
      case 'join': {
        player.info.name = cleanName(msg.name, 'Pilot');
        if (msg.cosmetics) player.info.cosmetics = cleanCosmetics(msg.cosmetics, player.info.team);
        if (msg.team) player.info.team = this.pickTeam(msg.team);
        // Joining mid-match takes over a bot's car, so a friend who opens the link late still gets to play
        if (this.state.phase !== 'lobby' && this.state.phase !== 'finished' && !this.state.cars.some((c) => c.id === playerId)) {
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
        void publicPlayerId(msg.key).then((pid) => {
          if (!pid || pid === player.info.pid || !this.players.has(playerId)) return;
          player.info.pid = pid;
          this.broadcastLobby();
        });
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
        if (msg.mode === '2v2' || (msg.mode === '1v1' && this.players.size <= 2)) this.mode = msg.mode;
        if (typeof msg.fillBots === 'boolean') this.fillBots = msg.fillBots;
        if (msg.botDifficulty && ['chill', 'rookie', 'pro', 'allstar'].includes(msg.botDifficulty)) this.botDifficulty = msg.botDifficulty;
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
        player.input = cleanInput(msg.input);
        player.inputTicks = 0;
        if (player.input.jumpPressed) player.pendingJumpEdge = true;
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
          p.inputTicks++;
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
      inputs: Object.fromEntries([...this.players.values()].map((p) => [p.id, { input: p.input, ticks: p.inputTicks }])),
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
