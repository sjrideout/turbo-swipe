import { ARENA, PHYSICS } from './constants.js';
import {
  BallState,
  BotDifficulty,
  CarCosmetics,
  CarState,
  GameEvent,
  MatchState,
  PlayerInput,
  ShotType,
  SurfaceType,
  Team,
} from './types.js';

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function wrapAngle(a: number): number {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function lerpAngle(a: number, b: number, t: number): number {
  const diff = wrapAngle(b - a);
  return a + diff * clamp(t, 0, 1);
}

export function createDefaultCosmetics(team: Team, modelId = 'apex-gt', wrapId = '67lord'): CarCosmetics {
  return {
    modelId,
    paintHex: team === 'blue' ? '#00e5ff' : '#ff6a00',
    accentHex: '#f1f5f9',
    boostColor: team === 'blue' ? '#00f0ff' : '#ff2a9d',
    wrapId,
    explosionStyle: team === 'blue' ? 'cyber67' : 'lavatrice',
  };
}

export function createCar(
  id: string,
  name: string,
  team: Team,
  slotIndex: number,
  isBot: boolean,
  cosmetics?: CarCosmetics,
  botDifficulty?: BotDifficulty
): CarState {
  const spawn = getKickoffSpawn(team, slotIndex);
  return {
    id,
    name,
    team,
    isBot,
    botDifficulty,
    cosmetics: cosmetics ?? createDefaultCosmetics(team),
    x: spawn.x,
    y: spawn.y,
    vx: 0,
    vy: 0,
    angle: spawn.angle,
    facing: team === 'blue' ? 1 : -1,
    wheelSpin: 0,
    grounded: true,
    surface: 'floor',
    normalX: 0,
    normalY: 1,
    boost: 100,
    isBoosting: false,
    hasFlip: true,
    flipTimer: 0,
    flipDirX: 0,
    flipDirY: 0,
    flipSpinRate: 0,
    jumpHoldTimer: 0,
    coyoteTimer: 0,
    jumpPrev: false,
    airRollAngle: 0,
    supersonic: false,
    hitCooldown: 0,
    respawnTimer: 0,
    score: 0,
    goals: 0,
    saves: 0,
    shots: 0,
    demos: 0,
  };
}

export function getKickoffSpawn(team: Team, slotIndex: number): { x: number; y: number; angle: number } {
  const sign = team === 'blue' ? -1 : 1;
  const dist = slotIndex === 0 ? 11.5 : 16.5;
  return {
    x: sign * dist,
    y: PHYSICS.CAR_GROUND_R,
    angle: team === 'blue' ? 0 : Math.PI,
  };
}

export function createBall(): BallState {
  return {
    x: 0,
    y: 4.5,
    vx: 0,
    vy: 0,
    spin: 0,
    rotX: 0,
    rotZ: 0,
    lastTouchTeam: null,
    lastTouchPlayerId: null,
    lastShotType: 'normal',
    hitFlash: 0,
  };
}

export function createInitialMatchState(mode: '1v1' | '2v2' | 'freeplay' = '1v1'): MatchState {
  return {
    tick: 0,
    phase: mode === 'freeplay' ? 'playing' : 'countdown',
    timeRemaining: mode === 'freeplay' ? 9999 : PHYSICS.MATCH_DURATION,
    isOvertime: false,
    phaseTimer: mode === 'freeplay' ? 0 : PHYSICS.COUNTDOWN_TIME,
    scoreBlue: 0,
    scoreOrange: 0,
    lastScorerName: '',
    lastScorerTeam: null,
    lastGoalSpeedKph: 0,
    mode,
    cars: [],
    ball: createBall(),
  };
}

export function resetKickoff(state: MatchState): void {
  state.ball = createBall();
  // Drop ball slightly from mid-air in countdown or rest on center pad
  state.ball.y = state.mode === 'freeplay' ? 3.5 : PHYSICS.BALL_RADIUS + 0.05;

  let blueIdx = 0;
  let orangeIdx = 0;
  for (const car of state.cars) {
    const idx = car.team === 'blue' ? blueIdx++ : orangeIdx++;
    const sp = getKickoffSpawn(car.team, idx);
    car.x = sp.x;
    car.y = sp.y;
    car.vx = 0;
    car.vy = 0;
    car.angle = sp.angle;
    car.facing = car.team === 'blue' ? 1 : -1;
    car.grounded = true;
    car.surface = 'floor';
    car.normalX = 0;
    car.normalY = 1;
    car.boost = 100;
    car.isBoosting = false;
    car.boostSpent = false;
    car.hasFlip = true;
    car.flipTimer = 0;
    car.jumpHoldTimer = 0;
    car.coyoteTimer = 0;
    car.airRollAngle = 0;
    car.supersonic = false;
    car.hitCooldown = 0;
    car.respawnTimer = 0;
  }
}

interface WallContact {
  hit: boolean;
  nx: number;
  ny: number;
  pen: number;
  surface: SurfaceType;
  isPost?: boolean;
}

/**
 * Signed-distance collision against the Sideswipe rounded-rectangle arena with elevated goal openings.
 */
function resolveArenaBounds(x: number, y: number, radius: number, allowGoalEntry: boolean): { x: number; y: number; contacts: WallContact[] } {
  const hw = ARENA.HALF_W;
  const h = ARENA.HEIGHT;
  const cr = ARENA.CORNER_R;
  const gBot = ARENA.GOAL_BOTTOM;
  const gTop = ARENA.GOAL_TOP;
  const gDepth = ARENA.GOAL_DEPTH;

  const contacts: WallContact[] = [];
  let px = x;
  let py = y;

  const inGoalYBand = py > gBot + radius * 0.2 && py < gTop - radius * 0.2;
  // Only enter goal pocket geometry once center is actually across the goal line
  // (prevents cars riding up the corner wall from snapping up onto the goal ledge!)
  const insideGoalX = Math.abs(px) > hw + 0.05;

  // Goalpost circular bevels (4 posts: left/right × bottom/top)
  const posts: [number, number][] = [
    [-hw, gBot],
    [-hw, gTop],
    [hw, gBot],
    [hw, gTop],
  ];
  const postRadius = 0.35;
  for (const [postX, postY] of posts) {
    const dx = px - postX;
    const dy = py - postY;
    const dist = Math.hypot(dx, dy);
    const minDist = radius + postRadius;
    if (dist < minDist && dist > 1e-5) {
      const nx = dx / dist;
      const ny = dy / dist;
      const pen = minDist - dist;
      px += nx * pen;
      py += ny * pen;
      contacts.push({ hit: true, nx, ny, pen, surface: 'corner', isPost: true });
    }
  }

  // If inside goal pocket, constrain to goal roof, goal floor, and back net
  if (allowGoalEntry && insideGoalX && py >= gBot - 0.5 && py <= gTop + 0.5) {
    if (py < gBot + radius) {
      const pen = gBot + radius - py;
      py = gBot + radius;
      contacts.push({ hit: true, nx: 0, ny: 1, pen, surface: 'floor' });
    }
    if (py > gTop - radius) {
      const pen = py - (gTop - radius);
      py = gTop - radius;
      contacts.push({ hit: true, nx: 0, ny: -1, pen, surface: 'ceiling' });
    }
    const maxGoalX = hw + gDepth - radius;
    if (px < -maxGoalX) {
      const pen = -maxGoalX - px;
      px = -maxGoalX;
      contacts.push({ hit: true, nx: 1, ny: 0, pen, surface: 'left_wall' });
    } else if (px > maxGoalX) {
      const pen = px - maxGoalX;
      px = maxGoalX;
      contacts.push({ hit: true, nx: -1, ny: 0, pen, surface: 'right_wall' });
    }
    return { x: px, y: py, contacts };
  }

  // Floor (y = 0)
  if (py < radius) {
    const pen = radius - py;
    py = radius;
    contacts.push({ hit: true, nx: 0, ny: 1, pen, surface: 'floor' });
  }
  // Ceiling (y = h)
  if (py > h - radius) {
    const pen = py - (h - radius);
    py = h - radius;
    contacts.push({ hit: true, nx: 0, ny: -1, pen, surface: 'ceiling' });
  }

  // Left & Right walls (outside goal opening)
  if (!(allowGoalEntry && inGoalYBand)) {
    if (px < -hw + radius) {
      const pen = (-hw + radius) - px;
      px = -hw + radius;
      contacts.push({ hit: true, nx: 1, ny: 0, pen, surface: 'left_wall' });
    }
    if (px > hw - radius) {
      const pen = px - (hw - radius);
      px = hw - radius;
      contacts.push({ hit: true, nx: -1, ny: 0, pen, surface: 'right_wall' });
    }
  }

  // 4 Quarter-circle rounded corners (smooth ramps for wall/ceiling riding!)
  const corners: [number, number][] = [
    [-hw + cr, cr],          // bottom-left
    [hw - cr, cr],           // bottom-right
    [-hw + cr, h - cr],      // top-left
    [hw - cr, h - cr],       // top-right
  ];
  for (const [cx, cy] of corners) {
    const inCornerQuadrant =
      (cx < 0 ? px < cx : px > cx) &&
      (cy < h * 0.5 ? py < cy : py > cy);
    if (inCornerQuadrant) {
      const dx = px - cx;
      const dy = py - cy;
      const dist = Math.hypot(dx, dy);
      const maxDist = cr - radius;
      if (dist > maxDist && dist > 1e-5) {
        const nx = -dx / dist;
        const ny = -dy / dist;
        const pen = dist - maxDist;
        px = cx + (dx / dist) * maxDist;
        py = cy + (dy / dist) * maxDist;
        contacts.push({ hit: true, nx, ny, pen, surface: 'corner' });
      }
    }
  }

  return { x: px, y: py, contacts };
}

/** Time is up: overtime if the score is level, otherwise the match is over. */
function endRegulation(state: MatchState, events: GameEvent[]): void {
  if (state.scoreBlue === state.scoreOrange) {
    state.isOvertime = true;
    resetKickoff(state);
    state.phase = 'overtime_countdown';
    state.phaseTimer = PHYSICS.COUNTDOWN_TIME;
    events.push({ type: 'overtime' });
  } else {
    state.phase = 'finished';
    events.push({ type: 'match_end', team: state.scoreBlue > state.scoreOrange ? 'blue' : 'orange' });
  }
}

const GOAL_SLOW_MOTION = 0.42;

/**
 * Moves the cars and the ball one step without deciding anything: no goals, demolitions or clock.
 * An online game runs this ahead of the server, which has the last word on those.
 */
export function stepBodies(state: MatchState, inputsByPlayerId: Record<string, PlayerInput>): GameEvent[] {
  const events: GameEvent[] = [];
  state.tick++;
  const dt = PHYSICS.FIXED_DT * (state.phase === 'goal' ? GOAL_SLOW_MOTION : 1);
  stepPhysicsBody(state, inputsByPlayerId, dt, events, false);
  return events;
}

export function stepMatch(
  state: MatchState,
  inputsByPlayerId: Record<string, PlayerInput>,
  dt: number = PHYSICS.FIXED_DT
): GameEvent[] {
  const events: GameEvent[] = [];
  state.tick++;

  if (state.ball.hitFlash > 0) {
    state.ball.hitFlash = Math.max(0, state.ball.hitFlash - dt * 4.0);
  }

  // Phase management
  if (state.phase === 'countdown' || state.phase === 'overtime_countdown') {
    const prevCeil = Math.ceil(state.phaseTimer);
    state.phaseTimer -= dt;
    const nextCeil = Math.ceil(state.phaseTimer);
    if (nextCeil !== prevCeil && nextCeil > 0) {
      events.push({ type: 'countdown', value: nextCeil });
    }
    if (state.phaseTimer <= 0) {
      state.phase = 'playing';
      state.phaseTimer = 0;
      state.kickoffTick = state.tick;
      events.push({ type: 'kickoff' });
    }
    // During countdown, keep cars locked in kickoff positions (revving allowed cosmetically)
    return events;
  }

  if (state.phase === 'goal') {
    state.phaseTimer -= dt;
    // Keep simulating slow-mo physics during goal celebration for awesome knockback!
    stepPhysicsBody(state, inputsByPlayerId, dt * GOAL_SLOW_MOTION, events, false);
    if (state.phaseTimer <= 0) {
      if (state.isOvertime || state.timeRemaining <= 0) {
        // The clock had already run out, so there is nothing left to kick off for
        endRegulation(state, events);
      } else {
        resetKickoff(state);
        state.phase = 'countdown';
        state.phaseTimer = PHYSICS.COUNTDOWN_TIME;
        events.push({ type: 'countdown', value: 3 });
      }
    }
    return events;
  }

  if (state.phase === 'finished' || state.phase === 'lobby') {
    return events;
  }

  // Playing phase timer
  if (state.mode !== 'freeplay') {
    if (state.isOvertime) {
      state.timeRemaining += dt;
    } else {
      state.timeRemaining -= dt;
      if (state.timeRemaining <= 0) {
        state.timeRemaining = 0;
        // Rocket League 0-second rule: match only ends once ball touches the floor!
        const ballOnFloor = state.ball.y <= PHYSICS.BALL_RADIUS + 0.14 && Math.abs(state.ball.vy) < 4.0;
        if (ballOnFloor) {
          endRegulation(state, events);
          return events;
        }
      }
    }
  }

  stepPhysicsBody(state, inputsByPlayerId, dt, events, true);
  return events;
}

function stepPhysicsBody(
  state: MatchState,
  inputsByPlayerId: Record<string, PlayerInput>,
  dt: number,
  events: GameEvent[],
  checkGoals: boolean
): void {
  // 1. Update each car
  for (const car of state.cars) {
    // Handle demolished car respawn countdown
    if ((car.respawnTimer ?? 0) > 0) {
      car.respawnTimer = Math.max(0, (car.respawnTimer ?? 0) - dt);
      car.isBoosting = false;
      car.vx = 0;
      car.vy = 0;
      if (car.respawnTimer <= 0) {
        const sign = car.team === 'blue' ? -1 : 1;
        car.x = sign * (ARENA.HALF_W - 6.0);
        car.y = PHYSICS.CAR_GROUND_R;
        car.angle = car.team === 'blue' ? 0 : Math.PI;
        car.facing = car.team === 'blue' ? 1 : -1;
        car.grounded = true;
        car.surface = 'floor';
        car.normalX = 0;
        car.normalY = 1;
        car.boost = 35;
        car.hasFlip = true;
        car.supersonic = false;
      }
      continue;
    }

    const raw = inputsByPlayerId[car.id];
    const input: PlayerInput = raw ?? {
      moveX: 0,
      moveY: 0,
      jump: false,
      jumpPressed: false,
      boost: false,
      airRoll: false,
    };
    const jumpEdge = input.jumpPressed || (input.jump && !car.jumpPrev);
    car.jumpPrev = input.jump;

    if (car.hitCooldown > 0) car.hitCooldown = Math.max(0, car.hitCooldown - dt);
    if (car.flipTimer > 0) {
      car.flipTimer = Math.max(0, car.flipTimer - dt);
      car.angle = wrapAngle(car.angle + car.flipSpinRate * dt);
    }

    const stickMag = Math.hypot(input.moveX, input.moveY);
    const stickX = stickMag > 0.12 ? input.moveX / Math.max(1, stickMag) : 0;
    const stickY = stickMag > 0.12 ? input.moveY / Math.max(1, stickMag) : 0;
    const stickActive = stickMag > 0.16;

    // Coyote timer
    if (car.grounded) {
      car.coyoteTimer = PHYSICS.COYOTE_TIME;
      car.hasFlip = true;
      // Fast Sideswipe ground boost regeneration (and infinite in freeplay)
      const regen = state.mode === 'freeplay' ? 140 : PHYSICS.BOOST_GROUND_REGEN;
      car.boost = Math.min(100, car.boost + regen * dt);
    } else {
      car.coyoteTimer = Math.max(0, car.coyoteTimer - dt);
      if (state.mode === 'freeplay') {
        car.boost = Math.min(100, car.boost + 40 * dt);
      }
    }

    // JUMP / DOUBLE-JUMP / DIRECTIONAL DODGE FLIP
    if (jumpEdge) {
      if (car.grounded || car.coyoteTimer > 0) {
        car.grounded = false;
        car.coyoteTimer = 0;
        car.vx += car.normalX * PHYSICS.JUMP_IMPULSE;
        car.vy += car.normalY * PHYSICS.JUMP_IMPULSE;
        car.jumpHoldTimer = PHYSICS.JUMP_HOLD_MAX;
        car.surface = 'air';
        events.push({ type: 'jump', x: car.x, y: car.y, playerId: car.id });
      } else if (car.hasFlip) {
        car.hasFlip = false;
        car.jumpHoldTimer = 0;
        if (stickActive) {
          // Directional Dodge Flip!
          const len = Math.hypot(stickX, stickY) || 1;
          const dx = stickX / len;
          const dy = stickY / len;
          car.flipDirX = dx;
          car.flipDirY = dy;
          car.flipTimer = PHYSICS.FLIP_DURATION;
          // Cancel downward drop slightly (classic Rocket League dodge hover!)
          if (car.vy < 0 && dy > -0.35) car.vy *= 0.25;
          car.vx += dx * PHYSICS.DODGE_SPEED;
          car.vy += dy * PHYSICS.DODGE_SPEED;
          car.angle = Math.atan2(dy, dx);
          car.flipSpinRate = (dx >= 0 ? -1 : 1) * ((Math.PI * 2) / PHYSICS.FLIP_DURATION);
          events.push({ type: 'dodge', x: car.x, y: car.y, playerId: car.id });
        } else {
          // Neutral Double-Jump pop upward!
          car.vy = Math.max(car.vy * 0.5, 0) + PHYSICS.DOUBLE_JUMP_UP;
          events.push({ type: 'jump', x: car.x, y: car.y, playerId: car.id });
        }
      }
    }

    // Extended jump hold lift (gives variable jump height)
    if (input.jump && car.jumpHoldTimer > 0 && !car.grounded) {
      car.vy += PHYSICS.JUMP_HOLD_ACCEL * dt;
      car.jumpHoldTimer -= dt;
    } else {
      car.jumpHoldTimer = 0;
    }

    // GROUNDED DRIVING (Floor, Walls, Corners, Ceiling)
    if (car.grounded) {
      // Tangent vectors along the surface
      const tx = car.normalY;
      const ty = -car.normalX;
      // Project stick onto surface tangent
      const driveInput = stickX * tx + stickY * ty;
      const curTangVel = car.vx * tx + car.vy * ty;

      if (Math.abs(driveInput) > 0.08) {
        const reversing = driveInput * curTangVel < -1.0;
        const accel = reversing ? PHYSICS.GROUND_BRAKE : PHYSICS.GROUND_ACCEL;
        let nextTangVel = curTangVel + driveInput * accel * dt;
        // Soft clamp ground speed unless boosting
        const cap = input.boost && !car.boostSpent ? PHYSICS.MAX_SPEED : PHYSICS.GROUND_MAX_SPEED;
        if (Math.abs(nextTangVel) > cap && Math.sign(nextTangVel) === Math.sign(driveInput)) {
          nextTangVel = curTangVel + (cap * Math.sign(driveInput) - curTangVel) * Math.min(1, dt * 6);
        }
        car.vx = tx * nextTangVel;
        car.vy = ty * nextTangVel;

        // Orient car nose along driving direction on surface
        const targetAngle = driveInput >= 0 ? Math.atan2(ty, tx) : Math.atan2(-ty, -tx);
        car.angle = lerpAngle(car.angle, targetAngle, dt * 22);
        // Keep wheels strictly facing the surface normal (floor, walls, corners, ceiling!)
        const bellyDot = -car.normalX * Math.sin(car.angle) + car.normalY * Math.cos(car.angle);
        car.facing = bellyDot >= 0 ? 1 : -1;
      } else {
        // Friction & gentle slow down on floor/walls
        const drag = Math.pow(PHYSICS.GROUND_DRAG, dt * 120);
        car.vx *= drag;
        car.vy *= drag;
      }

      // Surface adhesion (sticky tires on walls/corners/ceiling when moving!)
      const tangSpeed = Math.abs(car.vx * tx + car.vy * ty);
      if (car.surface === 'ceiling' && tangSpeed < 2.2) {
        // Fall off ceiling if stopped
        car.grounded = false;
        car.surface = 'air';
      } else {
        // Press gently into surface normal so corners stay glued
        car.vx -= car.normalX * 14.0 * dt;
        car.vy -= car.normalY * 14.0 * dt;
      }

      car.wheelSpin += curTangVel * dt * 2.8;
      car.airRollAngle *= 0.85;
    } else {
      // AIRBORNE CONTROL (Signature Sideswipe 1-stick 360° aiming!)
      car.vy += PHYSICS.CAR_GRAVITY * dt;
      if (stickActive && car.flipTimer <= 0) {
        const targetAngle = Math.atan2(stickY, stickX);
        car.angle = lerpAngle(car.angle, targetAngle, dt * PHYSICS.AIR_TURN_RATE);
        if (Math.abs(stickX) > 0.25) {
          car.facing = stickX >= 0 ? 1 : -1;
        }
      }
      if (input.airRoll) {
        car.airRollAngle = wrapAngle(car.airRollAngle + dt * 9.5);
      } else {
        car.airRollAngle *= 0.9;
      }
      const airDrag = Math.pow(PHYSICS.AIR_DRAG, dt * 120);
      car.vx *= airDrag;
      car.vy *= airDrag;
      car.wheelSpin += dt * 4.0;
    }

    // ROCKET BOOST — lifts you straight into the air like Rocket League Sideswipe!
    const wasBoosting = car.isBoosting;
    // Without this, holding Boost on an empty tank spends every drop as it comes back, in tiny hops that stop the car driving
    if (!input.boost || car.boost >= PHYSICS.BOOST_RESTART) car.boostSpent = false;
    else if (car.boost <= 0.5) car.boostSpent = true;
    car.isBoosting = input.boost && !car.boostSpent;
    if (car.isBoosting) {
      // Pressing boost on the floor/walls launches the car airborne (unless actively pushing straight down!)
      if (car.grounded) {
        const pushIntoFloor = stickX * car.normalX + stickY * car.normalY < -0.45;
        if (!pushIntoFloor) {
          car.grounded = false;
          car.surface = 'air';
          // Immediate rocket-liftoff impulse along surface normal!
          if (!wasBoosting) {
            car.vx += car.normalX * PHYSICS.BOOST_LIFTOFF_IMPULSE;
            car.vy += car.normalY * PHYSICS.BOOST_LIFTOFF_IMPULSE;
          } else {
            car.vx += car.normalX * 5.2;
            car.vy += car.normalY * 5.2;
          }
          // Aim car nose upward into the sky (follows stick if pushing up, otherwise ~36 deg climb!)
          if (stickActive && stickY > 0.12) {
            car.angle = Math.atan2(stickY, stickX);
          } else {
            const climbAngle = car.facing >= 0 ? 0.64 : Math.PI - 0.64;
            car.angle = lerpAngle(car.angle, climbAngle, 0.72);
          }
        }
      } else if (!stickActive && car.flipTimer <= 0) {
        // Holding bare Boost in mid-air gently pitches nose upward (~42 deg) so you soar smoothly!
        const soarAngle = car.facing >= 0 ? 0.74 : Math.PI - 0.74;
        car.angle = lerpAngle(car.angle, soarAngle, dt * 6.5);
      }

      const bx = Math.cos(car.angle);
      const by = Math.sin(car.angle);
      car.vx += bx * PHYSICS.BOOST_ACCEL * dt;
      // Add subtle upward rocket lift bias when boosting near-horizontally in air so you stay aloft!
      const extraLift = !car.grounded && by > -0.25 ? 7.5 : 0;
      car.vy += (by * PHYSICS.BOOST_ACCEL + extraLift) * dt;

      if (state.mode !== 'freeplay') {
        car.boost = Math.max(0, car.boost - PHYSICS.BOOST_DRAIN * dt);
      }
    }

    // Clamp total speed
    const spd = Math.hypot(car.vx, car.vy);
    if (spd > PHYSICS.MAX_SPEED) {
      const s = PHYSICS.MAX_SPEED / spd;
      car.vx *= s;
      car.vy *= s;
    }
    car.supersonic = spd >= PHYSICS.SUPERSONIC_SPEED;

    // Integrate car position
    car.x += car.vx * dt;
    car.y += car.vy * dt;

    // Resolve car against arena walls/corners/goals using exact tire-contact radius
    const res = resolveArenaBounds(car.x, car.y, PHYSICS.CAR_GROUND_R, true);
    car.x = res.x;
    car.y = res.y;

    if (res.contacts.length > 0) {
      // Average contact normal
      let nx = 0;
      let ny = 0;
      let mainSurface: SurfaceType = res.contacts[0].surface;
      for (const c of res.contacts) {
        nx += c.nx;
        ny += c.ny;
        if (c.surface === 'floor') mainSurface = 'floor';
      }
      const nLen = Math.hypot(nx, ny) || 1;
      nx /= nLen;
      ny /= nLen;

      const vn = car.vx * nx + car.vy * ny;
      if (vn < 0) {
        // Soft landing with minimal bounce
        const bounce = Math.abs(vn) > 10 ? 0.16 : 0.0;
        car.vx -= (1 + bounce) * vn * nx;
        car.vy -= (1 + bounce) * vn * ny;
      }

      // Snap grounded if landing with reasonable speed or already driving along surface
      const isRoofCeiling = ny < -0.5;
      const tangVel = Math.abs(car.vx * ny - car.vy * nx);
      if (!isRoofCeiling || tangVel > 3.0 || car.grounded) {
        car.grounded = true;
        car.surface = mainSurface;
        car.normalX = nx;
        car.normalY = ny;
        // Align angle smoothly with surface on landing and keep wheels strictly facing surface
        if (car.flipTimer <= 0) {
          const tx = ny;
          const ty = -nx;
          const forwardDot = Math.cos(car.angle) * tx + Math.sin(car.angle) * ty;
          const aligned = forwardDot >= 0 ? Math.atan2(ty, tx) : Math.atan2(-ty, -tx);
          car.angle = lerpAngle(car.angle, aligned, dt * 24);
          const bellyDot = -nx * Math.sin(car.angle) + ny * Math.cos(car.angle);
          car.facing = bellyDot >= 0 ? 1 : -1;
        }
      }
    } else {
      car.grounded = false;
      car.surface = 'air';
    }
  }

  // 2. Car-to-Car collisions (bumping, kickoff 50/50s & SUPERSONIC DEMOLITIONS!)
  for (let i = 0; i < state.cars.length; i++) {
    for (let j = i + 1; j < state.cars.length; j++) {
      const a = state.cars[i];
      const b = state.cars[j];
      if ((a.respawnTimer ?? 0) > 0 || (b.respawnTimer ?? 0) > 0) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy);
      const minDist = PHYSICS.CAR_RADIUS * 1.65;
      if (dist < minDist && dist > 1e-4) {
        const nx = dx / dist;
        const ny = dy / dist;

        // Check Supersonic Demolition (opponent nose-hit at supersonic speed!)
        if (checkGoals && a.team !== b.team) {
          const aNose = Math.cos(a.angle) * nx + Math.sin(a.angle) * ny;
          const bNose = -(Math.cos(b.angle) * nx + Math.sin(b.angle) * ny);
          const aDemo = a.supersonic && aNose > 0.42;
          const bDemo = b.supersonic && bNose > 0.42;
          if (aDemo && !bDemo) {
            b.respawnTimer = PHYSICS.DEMO_RESPAWN_TIME;
            b.isBoosting = false;
            b.vx = 0;
            b.vy = 0;
            a.score += 20;
            a.demos = (a.demos ?? 0) + 1;
            events.push({
              type: 'demo',
              x: b.x,
              y: b.y,
              team: a.team,
              playerId: a.id,
              playerName: a.name,
              victimId: b.id,
              victimName: b.name,
            });
            continue;
          } else if (bDemo && !aDemo) {
            a.respawnTimer = PHYSICS.DEMO_RESPAWN_TIME;
            a.isBoosting = false;
            a.vx = 0;
            a.vy = 0;
            b.score += 20;
            b.demos = (b.demos ?? 0) + 1;
            events.push({
              type: 'demo',
              x: a.x,
              y: a.y,
              team: b.team,
              playerId: b.id,
              playerName: b.name,
              victimId: a.id,
              victimName: a.name,
            });
            continue;
          }
        }

        const pen = (minDist - dist) * 0.5;
        a.x -= nx * pen;
        a.y -= ny * pen;
        b.x += nx * pen;
        b.y += ny * pen;
        const rvx = b.vx - a.vx;
        const rvy = b.vy - a.vy;
        const vn = rvx * nx + rvy * ny;
        if (vn < 0) {
          const imp = -vn * 0.85;
          a.vx -= nx * imp;
          a.vy -= ny * imp;
          b.vx += nx * imp;
          b.vy += ny * imp;
        }
      }
    }
  }

  // 3. Ball physics
  const ball = state.ball;
  ball.vy += PHYSICS.BALL_GRAVITY * dt;
  const bDrag = Math.pow(PHYSICS.BALL_DRAG, dt * 120);
  ball.vx *= bDrag;
  ball.vy *= bDrag;

  ball.x += ball.vx * dt;
  ball.y += ball.vy * dt;

  // Ball visual rolling rotation
  ball.rotZ -= (ball.vx / PHYSICS.BALL_RADIUS) * dt;
  ball.rotX += (ball.vy / PHYSICS.BALL_RADIUS) * dt * 0.35;
  ball.spin *= 0.992;

  // Car-to-Ball collisions (with Red / Gold / Purple shots, Flip Resets, Saves & Aerial Callouts!)
  for (const car of state.cars) {
    if ((car.respawnTimer ?? 0) > 0) continue;
    const dx = ball.x - car.x;
    const dy = ball.y - car.y;
    const dist = Math.hypot(dx, dy);
    const minDist = PHYSICS.CAR_RADIUS + PHYSICS.BALL_RADIUS;
    if (dist < minDist && dist > 1e-4) {
      const preBallVx = ball.vx;
      const nx = dx / dist;
      const ny = dy / dist;
      const pen = minDist - dist;

      // Push ball mostly out (car has inertia too)
      ball.x += nx * pen * 0.88;
      ball.y += ny * pen * 0.88;
      car.x -= nx * pen * 0.12;
      car.y -= ny * pen * 0.12;

      // Determine car orientation vectors (nose & belly/wheels)
      const noseX = Math.cos(car.angle);
      const noseY = Math.sin(car.angle);
      // Belly normal (wheels side depends on facing)
      const upX = -noseY * car.facing;
      const upY = noseX * car.facing;
      const noseDot = nx * noseX + ny * noseY;
      const bellyDot = nx * (-upX) + ny * (-upY);

      // FLIP RESET check: airborne car hits ball with its underside (wheels)!
      if (!car.grounded && !car.hasFlip && bellyDot > 0.42 && car.hitCooldown <= 0) {
        car.hasFlip = true;
        car.boost = Math.min(100, car.boost + PHYSICS.BOOST_FLIP_RESET_BONUS);
        events.push({ type: 'flip_reset', x: car.x, y: car.y, playerId: car.id, team: car.team });
      }

      const rvx = ball.vx - car.vx;
      const rvy = ball.vy - car.vy;
      const vn = rvx * nx + rvy * ny;

      if (vn < 0 || car.flipTimer > 0) {
        let shotType: ShotType = 'normal';
        let powerBoost = 1.0;

        // Classify Sideswipe Signature Shots (balanced for control + rewarding flips)
        if (car.flipTimer > 0.12) {
          if (noseDot > 0.35) {
            shotType = 'red';      // Power Front Flip Shot!
            powerBoost = 1.24;
          } else if (noseDot < -0.35) {
            shotType = 'gold';     // Gold Back-End Shot!
            powerBoost = 1.30;
          } else if (bellyDot > 0.30) {
            shotType = 'purple';   // Purple Pop Shot!
            powerBoost = 1.16;
          }
        } else if (!car.grounded && bellyDot > 0.45 && car.jumpHoldTimer > 0) {
          shotType = 'purple';
          powerBoost = 1.14;
        }

        const carSpeed = Math.hypot(car.vx, car.vy);
        const baseBounce = Math.max(-vn, 0) * 0.72;
        const addedKick = (2.8 + carSpeed * 0.34) * powerBoost;
        const totalImpulse = Math.min(PHYSICS.BALL_MAX_SPEED, baseBounce + addedKick);

        // Blend collision normal with slight upward pop for controlled aerial plays
        let dirX = nx;
        let dirY = ny + (shotType === 'purple' ? 0.30 : 0.10);
        const dLen = Math.hypot(dirX, dirY) || 1;
        dirX /= dLen;
        dirY /= dLen;

        ball.vx = car.vx * 0.28 + dirX * totalImpulse;
        ball.vy = car.vy * 0.28 + dirY * totalImpulse;

        // Clamp ball speed
        const bSpd = Math.hypot(ball.vx, ball.vy);
        if (bSpd > PHYSICS.BALL_MAX_SPEED) {
          const s = PHYSICS.BALL_MAX_SPEED / bSpd;
          ball.vx *= s;
          ball.vy *= s;
        }

        // Gentle recoil on car
        car.vx -= nx * Math.min(3.6, totalImpulse * 0.12);
        car.vy -= ny * Math.min(3.6, totalImpulse * 0.12);

        ball.lastTouchTeam = car.team;
        ball.lastTouchPlayerId = car.id;
        ball.lastTouchX = car.x;
        ball.lastShotType = shotType;
        ball.hitFlash = 1.0;

        if (car.hitCooldown <= 0) {
          car.hitCooldown = 0.14;
          car.score += shotType === 'normal' ? 5 : 15;
          // Track save / shot / aerial callouts
          const ownGoalX = car.team === 'blue' ? -ARENA.HALF_W : ARENA.HALF_W;
          const enemyGoalX = -ownGoalX;
          const distOwnGoal = Math.abs(ball.x - ownGoalX);
          const wasThreat = Math.sign(preBallVx) === Math.sign(ownGoalX) && Math.abs(preBallVx) > 6.5;
          const nowCleared = Math.sign(ball.vx) !== Math.sign(ownGoalX) || Math.abs(ball.vx) < 3.0;

          if (checkGoals && wasThreat && nowCleared && distOwnGoal < 10.5 && ball.y > ARENA.GOAL_BOTTOM - 2.2) {
            const epic = distOwnGoal < 5.2;
            car.saves++;
            car.score += epic ? 75 : 50;
            events.push({
              type: 'callout',
              callout: epic ? 'EPIC SAVE' : 'SAVE',
              x: ball.x,
              y: ball.y,
              team: car.team,
              playerId: car.id,
              playerName: car.name,
            });
          } else if (checkGoals && !car.grounded && ball.y > 8.2 && bSpd > 10) {
            car.score += 20;
            events.push({
              type: 'callout',
              callout: 'AERIAL HIT',
              x: ball.x,
              y: ball.y,
              team: car.team,
              playerId: car.id,
              playerName: car.name,
            });
          }

          if (Math.sign(ball.vx) === Math.sign(enemyGoalX) && bSpd > 14) {
            car.shots++;
          }
          events.push({
            type: 'hit',
            x: ball.x - nx * PHYSICS.BALL_RADIUS,
            y: ball.y - ny * PHYSICS.BALL_RADIUS,
            team: car.team,
            playerId: car.id,
            shotType,
            power: Math.min(1, bSpd / 32),
          });
        }
      }
    }
  }

  // Ball vs Arena Walls / Corners / Goalposts
  const bRes = resolveArenaBounds(ball.x, ball.y, PHYSICS.BALL_RADIUS, true);
  ball.x = bRes.x;
  ball.y = bRes.y;
  for (const c of bRes.contacts) {
    const vn = ball.vx * c.nx + ball.vy * c.ny;
    if (vn < 0) {
      ball.vx -= (1 + PHYSICS.BALL_RESTITUTION) * vn * c.nx;
      ball.vy -= (1 + PHYSICS.BALL_RESTITUTION) * vn * c.ny;
      if (c.isPost && Math.abs(vn) > 6.5) {
        events.push({
          type: 'post_hit',
          x: ball.x,
          y: ball.y,
          power: Math.min(1, Math.abs(vn) / 25),
        });
      }
    }
  }

  // 4. GOAL DETECTION!
  if (checkGoals) {
    const inGoalY = ball.y > ARENA.GOAL_BOTTOM && ball.y < ARENA.GOAL_TOP;
    const goalThreshold = ARENA.HALF_W + PHYSICS.BALL_RADIUS * 0.42;

    if (inGoalY && Math.abs(ball.x) > goalThreshold) {
      // Ball crossed left goal -> Orange scored! Crossed right goal -> Blue scored!
      const scoringTeam: Team = ball.x > 0 ? 'blue' : 'orange';
      const goalSpeedKph = Math.round(Math.hypot(ball.vx, ball.vy) * 3.6);

      if (state.mode === 'freeplay') {
        const fpCar = state.cars.find((c) => c.id === ball.lastTouchPlayerId) ?? state.cars[0];
        events.push({
          type: 'goal',
          x: ball.x,
          y: ball.y,
          team: scoringTeam,
          playerName: 'FREEPLAY GOAL!',
          explosionStyle: fpCar?.cosmetics.explosionStyle ?? 'cyber67',
          power: goalSpeedKph,
        });
        applyGoalExplosion(state, ball.x, ball.y);
        state.ball = createBall();
        state.ball.y = 5.0;
        return;
      }

      if (scoringTeam === 'blue') state.scoreBlue++;
      else state.scoreOrange++;

      const scorer =
        state.cars.find((c) => c.id === ball.lastTouchPlayerId && c.team === scoringTeam) ??
        state.cars.find((c) => c.team === scoringTeam);

      if (scorer) {
        scorer.goals++;
        scorer.score += 100;
      }

      const isLongGoal = ball.lastTouchX !== undefined && Math.abs(ball.x - ball.lastTouchX) > 22.0;

      state.lastScorerName = scorer?.name ?? (scoringTeam === 'blue' ? 'BLUE TEAM' : 'ORANGE TEAM');
      state.lastScorerTeam = scoringTeam;
      state.lastGoalSpeedKph = goalSpeedKph;
      state.phase = 'goal';
      state.phaseTimer = PHYSICS.GOAL_CELEBRATION_TIME;

      applyGoalExplosion(state, ball.x, ball.y);

      events.push({
        type: 'goal',
        x: ball.x,
        y: ball.y,
        team: scoringTeam,
        playerId: scorer?.id,
        playerName: state.lastScorerName,
        explosionStyle: scorer?.cosmetics.explosionStyle ?? 'cyber67',
        callout: isLongGoal ? 'LONG GOAL' : undefined,
        power: goalSpeedKph,
      });
    }
  }
}

function applyGoalExplosion(state: MatchState, gx: number, gy: number): void {
  for (const car of state.cars) {
    const dx = car.x - gx;
    const dy = car.y - gy;
    const dist = Math.max(2.0, Math.hypot(dx, dy));
    const force = Math.min(34, 420 / (dist + 3));
    car.vx += (dx / dist) * force;
    car.vy += (dy / dist) * force + 6;
    car.grounded = false;
    car.surface = 'air';
  }
}
