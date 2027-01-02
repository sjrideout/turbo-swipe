import { PHYSICS, computeBotInput, stepBodies } from '@turbo-swipe/shared';
import type { GameEvent, MatchState, PlayerInput, UsedInput } from '@turbo-swipe/shared';

const NO_INPUT: PlayerInput = { moveX: 0, moveY: 0, jump: false, jumpPressed: false, boost: false, airRoll: false };
/** How far the guess may run ahead of the server, in physics steps (a third of a second). */
const MAX_LEAD = 40;
/** A correction this large is a new kickoff or a respawn, so it is not smoothed. */
const SNAP_DISTANCE = 5;
/** Seconds in which a correction shrinks to about a third. */
const SMOOTH = 0.08;

interface Offset {
  x: number;
  y: number;
  angle: number;
}

/**
 * In an online match the server decides, but its answer to a touch takes a round trip. This runs the same physics here
 * with what the player just did, so the car answers at once. Each message from the server replaces the guess: it says
 * which input it had used and for how long, the steps since then are played again, and any difference fades out.
 */
export class Prediction {
  private id = '';
  private state: MatchState | null = null;
  private held = NO_INPUT;
  /** What the player held in each step since the one the server last used, oldest first. */
  private history: { step: number; input: PlayerInput }[] = [];
  private inputs: Record<string, UsedInput> = {};
  private now = 0; // the number of the next step
  private lead = 0; // steps since the server's message
  private spare = 0;
  private offsets = new Map<string, Offset>();

  /** What the player does from the next step on. Send what this returns: it carries the number of that step. */
  input(input: PlayerInput): PlayerInput {
    this.held = input;
    return { ...input, seq: this.now };
  }

  /** Lets time pass. Returns the player's own jumps, which don't have to wait for the server to be heard. */
  step(dt: number): GameEvent[] {
    const events: GameEvent[] = [];
    for (const [id, o] of this.offsets) {
      const left = Math.exp(-dt / SMOOTH);
      o.x *= left;
      o.y *= left;
      o.angle *= left;
      if (Math.abs(o.x) + Math.abs(o.y) + Math.abs(o.angle) < 0.001) this.offsets.delete(id);
    }
    this.spare += dt;
    while (this.spare >= PHYSICS.FIXED_DT - 1e-9) {
      this.spare -= PHYSICS.FIXED_DT;
      const input = this.held;
      this.history.push({ step: this.now++, input });
      if (this.history.length > 240) this.history.shift();
      this.held = { ...input, jumpPressed: false }; // one press is one jump
      if (this.lead < MAX_LEAD) events.push(...this.advance(input));
    }
    return events.filter((e) => this.isOwnJump(e));
  }

  isOwnJump(e: GameEvent): boolean {
    return (e.type === 'jump' || e.type === 'dodge') && e.playerId === this.id;
  }

  /** News from the server. */
  snapshot(state: MatchState, inputs: Record<string, UsedInput> | undefined, id: string): void {
    const shown = this.state && id === this.id ? this.view() : null;
    this.id = id;
    this.state = state;
    this.inputs = inputs ?? {};
    this.lead = 0;
    const used = this.inputs[id];
    // A number from before a reload or a new connection is from another count, so nothing is played again
    const from = used?.input.seq === undefined ? this.now : used.input.seq + used.ticks;
    while (this.history.length > 0 && this.history[0].step < from) this.history.shift();
    for (const h of this.history.slice(0, MAX_LEAD)) this.advance(h.input);
    this.offsets.clear();
    if (!shown) return;
    this.smooth('ball', shown.ball, state.ball);
    for (const car of state.cars) {
      const before = shown.cars.find((c) => c.id === car.id);
      if (before && !((before.respawnTimer ?? 0) > 0)) this.smooth(car.id, before, car);
    }
  }

  /** The match as it should be drawn now. */
  view(): MatchState {
    const s = this.state!;
    const ball = this.offsets.get('ball');
    return {
      ...s,
      ball: ball ? { ...s.ball, x: s.ball.x + ball.x, y: s.ball.y + ball.y } : s.ball,
      cars: s.cars.map((car) => {
        const o = this.offsets.get(car.id);
        return o ? { ...car, x: car.x + o.x, y: car.y + o.y, angle: car.angle + o.angle } : car;
      }),
    };
  }

  private advance(input: PlayerInput): GameEvent[] {
    const s = this.state;
    if (!s || (s.phase !== 'playing' && s.phase !== 'goal')) return [];
    this.lead++;
    const all: Record<string, PlayerInput> = {};
    for (const car of s.cars) {
      // Their press was already used, but what they hold goes on
      if (car.id === this.id) all[car.id] = input;
      else all[car.id] = car.isBot ? computeBotInput(s, car) : { ...(this.inputs[car.id]?.input ?? NO_INPUT), jumpPressed: false };
    }
    return stepBodies(s, all);
  }

  private smooth(id: string, before: { x: number; y: number; angle?: number }, after: { x: number; y: number; angle?: number }): void {
    const x = before.x - after.x;
    const y = before.y - after.y;
    if (Math.hypot(x, y) > SNAP_DISTANCE) return;
    const turn = (before.angle ?? 0) - (after.angle ?? 0);
    this.offsets.set(id, { x, y, angle: Math.atan2(Math.sin(turn), Math.cos(turn)) });
  }
}
