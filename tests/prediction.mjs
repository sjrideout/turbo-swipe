// Plays an online match against a pretend server with a slow connection, and checks that your own car doesn't wait for it.
// Needs `npm run build` first. Run it with: node tests/prediction.mjs
import { PHYSICS, cleanInput, computeBotInput, createCar, createInitialMatchState, resetKickoff, stepMatch } from '@turbo-swipe/shared';
import { Prediction } from '../client/src/game/Prediction.ts';

const problems = [];
const check = (ok, what) => void (ok ? console.log('ok   ' + what) : problems.push(what));
const NONE = { moveX: 0, moveY: 0, jump: false, jumpPressed: false, boost: false, airRoll: false };
const DT = PHYSICS.FIXED_DT;

/** `play(t)` gives what the player holds at t seconds. Messages take `delay` seconds each way, plus up to `jitter` more. */
function match({ delay = 0.05, jitter = 0, seconds = 2, play, rival = () => NONE, bot = false, each }) {
  const state = createInitialMatchState('1v1');
  state.cars = [createCar('me', 'Me', 'blue', 0, false), createCar('them', 'Them', 'orange', 0, bot)];
  resetKickoff(state);
  state.phase = 'playing';
  const p = new Prediction();
  p.snapshot(structuredClone(state), {}, 'me');
  let seed = 5;
  const late = () => delay + jitter * ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const up = [], down = [];
  let mine = { input: NONE, ticks: 0 }, edge = false, lastUp = 0, lastDown = 0;
  for (let tick = 0; tick < seconds * 120; tick++) {
    const t = tick * DT;
    while (up[0]?.at <= t) { const m = up.shift(); mine = { input: m.input, ticks: 0 }; edge ||= m.input.jumpPressed; }
    const theirs = bot ? computeBotInput(state, state.cars[1]) : rival(t);
    stepMatch(state, { me: { ...mine.input, jumpPressed: edge }, them: theirs }, DT);
    mine.ticks++;
    edge = false;
    if (tick % 4 === 3) down.push({ at: (lastDown = Math.max(lastDown, t + late())), state: structuredClone(state), inputs: { me: structuredClone(mine), them: { input: theirs, ticks: 1 } } });
    while (down[0]?.at <= t) { const m = down.shift(); p.snapshot(m.state, m.inputs, 'me'); }
    if (tick % 2 === 0) {
      const sent = p.input(play(t));
      up.push({ at: (lastUp = Math.max(lastUp, t + late())), input: JSON.parse(JSON.stringify(sent)) });
      const events = p.step(2 * DT);
      each?.({ t, view: p.view(), server: state, events });
    }
  }
  return { view: p.view(), server: state };
}
const hold = (from, input) => t => ({ ...NONE, ...(t >= from ? input : {}) });

{
  const seen = [];
  match({ delay: 0.1, play: hold(0.5, { moveX: -1 }), each: ({ t, view, server }) => seen.push({ t, x: view.cars[0].x, server: server.cars[0].x }) });
  const at = key => seen.find(s => Math.abs(s[key] - seen[0][key]) > 0.01)?.t;
  check(at('x') < 0.56 && at('server') > 0.6, `your car moves ${((at('x') - 0.5) * 1000).toFixed(0)} ms after the stick, where the server needs ${((at('server') - 0.5) * 1000).toFixed(0)} ms to start`);
}
{
  let heard = 0, first = null;
  const tap = t => ({ ...NONE, jump: t >= 0.5 && t < 0.7, jumpPressed: Math.abs(t - 0.5) < DT });
  match({ delay: 0.1, play: tap, each: ({ t, view, events }) => {
    for (const e of events) if (e.type === 'jump') { heard++; first ??= t; }
    if (t > 0.5 && t < 0.52 && view.cars[0].grounded) problems.push('the car is still on the ground after the jump button');
  } });
  check(heard === 1 && first < 0.52, 'a jump starts at once and is heard once');
}
{
  // Everything the player does arrives in order, so once the server has caught up both agree
  const drive = t => (t < 1.2 ? { ...NONE, moveX: Math.sin(t * 5), boost: t > 0.4 && t < 0.9 } : NONE);
  for (const jitter of [0, 0.04]) {
    let worst = 0, last = null;
    const end = match({ jitter, seconds: 3, play: drive, rival: hold(0.3, { moveX: -0.6 }), each: ({ view }) => {
      const x = view.cars[0].x;
      if (last !== null) worst = Math.max(worst, Math.abs(x - last));
      last = x;
    } });
    const gap = Math.hypot(end.view.cars[0].x - end.server.cars[0].x, end.view.cars[0].y - end.server.cars[0].y);
    check(gap < 0.3, `the game and the server agree where your car is (${gap.toFixed(2)} apart, jitter ${jitter * 1000} ms)`);
    check(worst < PHYSICS.MAX_SPEED * DT * 2 * 1.6, `your car never jumps across the screen (biggest step ${worst.toFixed(2)})`);
  }
}
{
  let still = 0, moving = 0, last = null;
  match({ play: () => NONE, rival: hold(0, { moveX: -1 }), seconds: 1, each: ({ t, view }) => {
    const x = view.cars[1].x;
    if (t > 0.4) x === last ? still++ : moving++;
    last = x;
  } });
  check(still === 0 && moving > 20, 'the other car moves on every frame, not only when the server writes');
}
{
  const p = new Prediction();
  const state = createInitialMatchState('1v1');
  state.cars = [createCar('me', 'Me', 'blue', 0, false)];
  resetKickoff(state);
  state.phase = 'countdown';
  p.snapshot(state, {}, 'me');
  const x = p.view().cars[0].x;
  for (let i = 0; i < 60; i++) { p.input({ ...NONE, moveX: 1 }); p.step(1 / 60); }
  check(p.view().cars[0].x === x, 'nobody drives off during the countdown');
  p.snapshot({ ...structuredClone(state), phase: 'playing' }, {}, 'me');
  for (let i = 0; i < 300; i++) { p.input({ ...NONE, moveX: 1 }); p.step(1 / 60); }
  const far = p.view().cars[0].x;
  p.step(1 / 60);
  check(p.view().cars[0].x === far && Math.abs(far - x) < 12, 'without news from the server the guess stops');
}
{
  const odd = cleanInput({ moveX: 'x', moveY: 99, jump: 1, boost: 'yes', airRoll: null, seq: -3.5, extra: 'x'.repeat(1000) });
  check(JSON.stringify(odd) === JSON.stringify({ moveX: 0, moveY: 1, jump: true, jumpPressed: false, boost: true, airRoll: false }), 'made-up input is cleaned before others get it');
  check(cleanInput({ ...NONE, seq: 12 }).seq === 12, 'the number that says which input it is stays');
}

if (problems.length) { console.error(problems.map(p => 'FAIL ' + p).join('\n')); process.exit(1); }
