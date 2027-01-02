export type Team = 'blue' | 'orange';
export type MatchPhase = 'lobby' | 'countdown' | 'playing' | 'goal' | 'overtime_countdown' | 'finished';
export type SurfaceType = 'air' | 'floor' | 'ceiling' | 'left_wall' | 'right_wall' | 'corner';
export type ShotType = 'normal' | 'red' | 'gold' | 'purple';
export type BotDifficulty = 'chill' | 'rookie' | 'pro' | 'allstar';
export type ExplosionStyle = 'lavatrice' | 'bananas' | 'fridge' | 'cyber67' | 'nova' | 'plasma' | 'solar' | 'cyber';
export type CalloutType = 'SAVE' | 'EPIC SAVE' | 'AERIAL HIT' | 'LONG GOAL';

export interface CarCosmetics {
  modelId: string;
  paintHex: string;
  accentHex: string;
  boostColor: string;
  wrapId?: string;
  explosionStyle: ExplosionStyle;
}

export interface PlayerInput {
  moveX: number;      // -1..1 joystick X
  moveY: number;      // -1..1 joystick Y
  jump: boolean;      // held state
  jumpPressed: boolean; // edge-triggered press
  boost: boolean;
  airRoll: boolean;
  seq?: number;       // online: the player's own count of steps when this input began
}

/** The input the server is using for a player, and for how many physics steps it has. */
export interface UsedInput {
  input: PlayerInput;
  ticks: number;
}

export interface CarState {
  id: string;
  name: string;
  team: Team;
  isBot: boolean;
  botDifficulty?: BotDifficulty;
  cosmetics: CarCosmetics;

  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;        // radians, 0 = +X, PI = -X
  facing: 1 | -1;       // preferred horizontal orientation for visual uprightness
  wheelSpin: number;

  grounded: boolean;
  surface: SurfaceType;
  normalX: number;
  normalY: number;

  boost: number;        // 0..100
  isBoosting: boolean;
  boostSpent?: boolean; // ran dry with Boost held: waits for a new press or a part-full tank
  hasFlip: boolean;
  flipTimer: number;    // > 0 during dodge flip animation
  flipDirX: number;
  flipDirY: number;
  flipSpinRate: number;
  jumpHoldTimer: number;
  coyoteTimer: number;
  jumpPrev: boolean;
  airRollAngle: number;
  supersonic: boolean;
  hitCooldown: number;
  respawnTimer?: number;

  score: number;
  goals: number;
  saves: number;
  shots: number;
  demos?: number;
  stillTicks?: number;  // bots only: how long the car and the ball have both stood still
}

export interface BallState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  spin: number;
  rotX: number;
  rotZ: number;
  lastTouchTeam: Team | null;
  lastTouchPlayerId: string | null;
  lastTouchX?: number;
  lastShotType: ShotType;
  hitFlash: number;
}

export interface GameEvent {
  type:
    | 'goal'
    | 'hit'
    | 'flip_reset'
    | 'jump'
    | 'dodge'
    | 'post_hit'
    | 'countdown'
    | 'kickoff'
    | 'overtime'
    | 'match_end'
    | 'quick_chat'
    | 'demo'
    | 'callout';
  x?: number;
  y?: number;
  team?: Team;
  playerId?: string;
  playerName?: string;
  victimId?: string;
  victimName?: string;
  shotType?: ShotType;
  explosionStyle?: ExplosionStyle;
  callout?: CalloutType;
  power?: number;
  text?: string;
  value?: number;
}

export interface MatchState {
  tick: number;
  phase: MatchPhase;
  timeRemaining: number; // seconds (counts down in regulation, up in overtime)
  isOvertime: boolean;
  phaseTimer: number;    // countdown / goal celebration timer
  kickoffTick?: number;  // tick at which play last started
  scoreBlue: number;
  scoreOrange: number;
  lastScorerName: string;
  lastScorerTeam: Team | null;
  lastGoalSpeedKph: number;
  mode: '1v1' | '2v2' | 'freeplay';
  cars: CarState[];
  ball: BallState;
}

export interface LobbyPlayerInfo {
  id: string;
  name: string;
  team: Team;
  ready: boolean;
  isHost: boolean;
  /** Stays the same between visits and can't be copied. Missing for older games. */
  pid?: string;
  cosmetics: CarCosmetics;
}

export interface RoomSummary {
  code: string;
  name: string;
  mode: '1v1' | '2v2';
  players: number;
  maxPlayers: number;
  phase: MatchPhase;
  region?: string;
  isPublic: boolean;
  fillBots: boolean;
}

// Client <-> Server WebSocket messages
export type ClientMessage =
  | { type: 'join'; name: string; cosmetics: CarCosmetics; team?: Team; key?: string }
  | { type: 'set_team'; team: Team }
  | { type: 'set_ready'; ready: boolean }
  | { type: 'set_config'; mode?: '1v1' | '2v2'; fillBots?: boolean; botDifficulty?: BotDifficulty; isPublic?: boolean }
  | { type: 'start_match' }
  | { type: 'rematch' }
  | { type: 'input'; input: PlayerInput }
  | { type: 'quick_chat'; text: string }
  | { type: 'ping'; t: number };

export type ServerMessage =
  | { type: 'welcome'; playerId: string; roomCode: string; roomName: string; mode: '1v1' | '2v2'; fillBots: boolean; botDifficulty: BotDifficulty; isPublic: boolean; players: LobbyPlayerInfo[]; state: MatchState }
  | { type: 'lobby_update'; players: LobbyPlayerInfo[]; mode: '1v1' | '2v2'; fillBots: boolean; botDifficulty: BotDifficulty; isPublic: boolean }
  | { type: 'snapshot'; state: MatchState; inputs?: Record<string, UsedInput>; events: GameEvent[]; serverTime: number }
  | { type: 'quick_chat'; playerId: string; playerName: string; team: Team; text: string }
  | { type: 'pong'; t: number; serverTime: number }
  | { type: 'error'; message: string };
