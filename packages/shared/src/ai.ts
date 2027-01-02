import { ARENA, PHYSICS } from './constants.js';
import { BotDifficulty, CarState, MatchState, PlayerInput } from './types.js';

/** How long a bot and the ball may both stand still, and how long it then backs off, in ticks. */
const STILL_LIMIT = 240;
const BACK_OFF_TICKS = 96;

/**
 * 4-Tier Tuned Sideswipe AI Bot:
 * - chill (default): Relaxed, fun, beatable — great for learning aerials & scoring bangers!
 * - rookie: Casual ground & basic jump opponent
 * - pro: Uses boost, mid-height aerials, and occasional flips
 * - allstar: Full 67LORD sweat mode with bounce prediction, high aerials, and power flips
 */
export function computeBotInput(state: MatchState, car: CarState): PlayerInput {
  const diff: BotDifficulty = car.botDifficulty ?? 'chill';
  const ball = state.ball;

  // A ball resting in a corner can leave the bot pushing on it forever, so it backs off and comes at it again
  const still = state.phase === 'playing' && Math.hypot(car.vx, car.vy) < 1.5 && Math.hypot(ball.vx, ball.vy) < 1.5;
  if (still || (car.stillTicks ?? 0) >= STILL_LIMIT) car.stillTicks = (car.stillTicks ?? 0) + 1;
  else car.stillTicks = 0;
  if (car.stillTicks >= STILL_LIMIT) {
    if (car.stillTicks >= STILL_LIMIT + BACK_OFF_TICKS) car.stillTicks = 0;
    const jumpPressed = car.stillTicks === STILL_LIMIT;
    return { moveX: car.x > 0 ? -1 : 1, moveY: 0, jump: jumpPressed, jumpPressed, boost: false, airRoll: false };
  }

  const skill =
    diff === 'chill'
      ? {
          throttle: 0.42,
          lookAhead: 0.04,
          canAerial: false,
          canGroundJump: false,
          aerialMinY: 99,
          canBoost: false,
          kickoffBoost: false,
          flipChance: 0.0,
          reactionErr: 4.5,
          pauseMask: 90,
          pauseTicks: 36,
        }
      : diff === 'rookie'
      ? {
          throttle: 0.74,
          lookAhead: 0.14,
          canAerial: false,
          canGroundJump: true,
          aerialMinY: 99,
          canBoost: true,
          kickoffBoost: false,
          flipChance: 0.0,
          reactionErr: 2.0,
          pauseMask: 180,
          pauseTicks: 22,
        }
      : diff === 'pro'
      ? {
          throttle: 0.90,
          lookAhead: 0.28,
          canAerial: true,
          canGroundJump: true,
          aerialMinY: 5.5,
          canBoost: true,
          kickoffBoost: true,
          flipChance: 0.45,
          reactionErr: 0.65,
          pauseMask: 0,
          pauseTicks: 0,
        }
      : {
          throttle: 1.0,
          lookAhead: 0.42,
          canAerial: true,
          canGroundJump: true,
          aerialMinY: 3.3,
          canBoost: true,
          kickoffBoost: true,
          flipChance: 0.88,
          reactionErr: 0.12,
          pauseMask: 0,
          pauseTicks: 0,
        };

  // On Chill / Rookie, add brief human-like hesitation pauses so the bot isn't relentless
  if (skill.pauseMask > 0 && state.tick % skill.pauseMask > skill.pauseMask - skill.pauseTicks) {
    return { moveX: 0, moveY: 0, jump: false, jumpPressed: false, boost: false, airRoll: false };
  }

  const attackDir = car.team === 'blue' ? 1 : -1;
  const ownGoalX = car.team === 'blue' ? -ARENA.HALF_W : ARENA.HALF_W;
  const enemyGoalX = -ownGoalX;
  const goalMidY = (ARENA.GOAL_BOTTOM + ARENA.GOAL_TOP) * 0.5;

  const predX = Math.max(-ARENA.HALF_W + 1.5, Math.min(ARENA.HALF_W - 1.5, ball.x + ball.vx * skill.lookAhead));
  const predY = Math.max(
    PHYSICS.BALL_RADIUS,
    Math.min(ARENA.HEIGHT - 1.5, ball.y + ball.vy * skill.lookAhead + 0.5 * PHYSICS.BALL_GRAVITY * skill.lookAhead * skill.lookAhead)
  );

  const carPastBall = attackDir > 0 ? car.x > predX + 1.4 : car.x < predX - 1.4;
  const ballThreateningOwnGoal = attackDir > 0 ? predX < -9.0 && ball.vx < -2.5 : predX > 9.0 && ball.vx > 2.5;

  let targetX = predX - attackDir * 1.5;
  let targetY = predY;

  if (ballThreateningOwnGoal && carPastBall) {
    targetX = ownGoalX + attackDir * 4.0;
    targetY = Math.min(predY, goalMidY);
  } else if (carPastBall) {
    targetX = predX - attackDir * 4.5;
    targetY = Math.max(1.2, predY - 2.0);
  } else {
    const toGoalX = enemyGoalX - predX;
    const toGoalY = goalMidY - predY;
    const gLen = Math.hypot(toGoalX, toGoalY) || 1;
    targetX = predX - (toGoalX / gLen) * 1.15;
    targetY = predY - (toGoalY / gLen) * 0.8;
  }

  // Organic wobble/aim error on lower difficulties
  const wobble = Math.sin(state.tick * 0.025 + car.x * 0.4) * skill.reactionErr;
  targetX += wobble * 0.45;

  const dx = targetX - car.x;
  const dy = targetY - car.y;
  const distToTarget = Math.hypot(dx, dy);
  const distToBall = Math.hypot(ball.x - car.x, ball.y - car.y);

  let moveX = Math.max(-1, Math.min(1, dx / 4.2)) * skill.throttle;
  let moveY = Math.max(-1, Math.min(1, dy / 4.2)) * skill.throttle;
  let jump = false;
  let jumpPressed = false;
  let boost = false;

  // Kickoff behavior scaled by difficulty (hold slightly down when boosting on kickoff so bot stays grounded!)
  // Better bots always charge the opening kickoff. Charging every later one too makes them score straight from most kickoffs.
  const isOpening = state.scoreBlue + state.scoreOrange === 0 && !state.isOvertime && state.tick - (state.kickoffTick ?? -Infinity) < 240;
  const isKickoff = Math.hypot(ball.x, ball.vx) < 1.2 && (state.tick % 600 < 240 || (skill.kickoffBoost && isOpening));
  if (isKickoff) {
    moveX = attackDir * skill.throttle;
    boost = skill.kickoffBoost && car.boost > 25;
    moveY = boost ? -0.55 : 0;
    if (skill.canGroundJump && distToBall < 4.5 && car.grounded) {
      jump = true;
      jumpPressed = true;
      moveY = 0;
    }
    return { moveX, moveY, jump, jumpPressed, boost, airRoll: false };
  }

  const wantAerial =
    skill.canAerial &&
    targetY > skill.aerialMinY &&
    Math.abs(dx) < 12.5 &&
    car.boost > 36 &&
    !carPastBall;

  if (car.grounded) {
    if (wantAerial && car.surface === 'floor') {
      jump = true;
      jumpPressed = true;
    } else if (skill.canGroundJump && distToBall < 4.0 && ball.y > car.y + 1.8 && ball.y < 6.8 && !carPastBall) {
      jump = true;
      jumpPressed = true;
    } else if (car.surface === 'ceiling' && ball.y < 12) {
      jump = true;
      jumpPressed = true;
    }

    // Only boost on the ground for aerial takeoff (since Boost now lifts you into the air!)
    if (wantAerial && skill.canBoost && car.boost > 45) {
      boost = true;
      moveY = 0.7;
    }
  } else {
    const len = Math.hypot(dx, dy) || 1;
    moveX = (dx / len) * skill.throttle;
    moveY = (dy / len) * skill.throttle;

    if (skill.canAerial && skill.canBoost) {
      const noseX = Math.cos(car.angle);
      const noseY = Math.sin(car.angle);
      const align = noseX * (dx / len) + noseY * (dy / len);
      if (align > 0.65 && car.boost > 16 && (distToTarget > 2.4 || targetY > car.y + 1.0)) {
        boost = true;
      }
    }

    if (
      skill.flipChance > 0 &&
      car.hasFlip &&
      distToBall < 4.2 &&
      !carPastBall &&
      state.tick % 14 === 0 &&
      ((state.tick * 17) % 100) / 100 < skill.flipChance
    ) {
      const bdx = ball.x - car.x;
      const bdy = ball.y - car.y;
      const bl = Math.hypot(bdx, bdy) || 1;
      moveX = bdx / bl;
      moveY = bdy / bl;
      jump = true;
      jumpPressed = true;
    }
  }

  return { moveX, moveY, jump, jumpPressed, boost, airRoll: false };
}
