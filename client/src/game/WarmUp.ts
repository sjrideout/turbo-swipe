import { CarState, GameEvent, PlayerInput } from '@turbo-swipe/shared';

const touch = () => window.matchMedia('(pointer: coarse)').matches;

/** A new player's first minute: four things to try with just the ball, before the first match. */
const STEPS: { text: () => string }[] = [
  { text: () => (touch() ? 'Slide your left thumb to drive into the ball' : 'Press A and D, or the arrow keys, to drive into the ball') },
  { text: () => (touch() ? 'Tap JUMP, then tap it again in the air' : 'Press Space to jump, then again in the air') },
  { text: () => (touch() ? 'Jump, then hold BOOST and push the stick up to fly' : 'Jump, then hold Shift and W to fly') },
  { text: () => 'Now knock the ball into the orange goal, on the right' },
];
const LAST = STEPS.length - 1;

export class WarmUp {
  private step = 0;
  private flying = 0;
  private scored = false;
  private ending = -1;
  private wasGrounded = true;

  constructor(
    private show: (text: string, progress: string) => void,
    private finish: () => void
  ) {
    this.render();
  }

  private render(): void {
    this.show(STEPS[this.step].text(), `${this.step + 1} of ${STEPS.length}`);
  }

  update(dt: number, car: CarState, input: PlayerInput, events: GameEvent[]): void {
    if (this.ending >= 0) {
      this.ending -= dt;
      if (this.ending < 0) this.finish();
      return;
    }
    const mine = (type: GameEvent['type']) => events.some((e) => e.type === type && e.playerId === car.id);
    if (events.some((e) => e.type === 'goal' && e.team === car.team)) this.scored = true;
    this.flying = this.step === 2 && input.boost && !car.grounded ? this.flying + dt : 0;

    // The second tap flips when the stick is pushed and hops when it isn't; both count
    const secondTap = mine('dodge') || (mine('jump') && !this.wasGrounded);
    this.wasGrounded = car.grounded;

    const done = [mine('hit'), secondTap, this.flying > 0.6, this.scored][this.step];
    if (!done) return;
    if (this.step < LAST && !(this.step + 1 === LAST && this.scored)) {
      this.step++;
      this.render();
    } else {
      this.show('You got it! Here comes your first match', '');
      this.ending = 2;
    }
  }
}
