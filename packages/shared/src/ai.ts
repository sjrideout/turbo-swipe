import { ARENA, PHYSICS } from './constants.js';
import { BotDifficulty, CarState, MatchState, PlayerInput } from './types.js';

/**
 * Smart Rocket League Sideswipe AI Bot.
 * Predicts ball trajectory, positions on the defensive side of the ball,
 * drives up walls, boosts into aerials, and executes power dodge flips into shots!
 */
export function computeBotInput(state: MatchState, car: CarState): PlayerInput {
  const diff: BotDifficulty = car.botDifficulty ?? 'pro';
  const ball = state.ball;

  // Skill tuning per difficulty
  const skill =
    diff === 'rookie'
      ? { lookAhead: 0.14, aerialMinY: 9.0, boostThreshold: 0.72, flipChance: 0.18, reactionErr: 1.8 }
      : diff === 'pro'
      ? { lookAhead: 0.28, aerialMinY: 5.2, boostThreshold: 0.45, flipChance: 0.55, reactionErr: 0.55 }
      : { lookAhead: 0.42, aerialMinY: 3.4, boostThreshold: 0.28, flipChance: 0.90, reactionErr: 0.12 };

  const attackDir = car.team === 'blue' ? 1 : -1;
  const ownGoalX = car.team === 'blue' ? -ARENA.HALF_W : ARENA.HALF_W;
  const enemyGoalX = -ownGoalX;
  const goalMidY = (ARENA.GOAL_BOTTOM + ARENA.GOAL_TOP) * 0.5;

  // Predict ball position slightly ahead
  const predX = Math.max(-ARENA.HALF_W + 1.5, Math.min(ARENA.HALF_W - 1.5, ball.x + ball.vx * skill.lookAhead));
  const predY = Math.max(
    PHYSICS.BALL_RADIUS,
    Math.min(ARENA.HEIGHT - 1.5, ball.y + ball.vy * skill.lookAhead + 0.5 * PHYSICS.BALL_GRAVITY * skill.lookAhead * skill.lookAhead)
  );

  // Check if car is on the wrong side of the ball (between ball and enemy goal)
  const carPastBall = attackDir > 0 ? car.x > predX + 1.2 : car.x < predX - 1.2;
  const ballThreateningOwnGoal = attackDir > 0 ? predX < -8.0 && ball.vx < -2.0 : predX > 8.0 && ball.vx > 2.0;

  let targetX = predX - attackDir * 1.4;
  let targetY = predY;

  if (ballThreateningOwnGoal && carPastBall) {
    // Race back to defend goal line!
    targetX = ownGoalX + attackDir * 3.5;
    targetY = Math.min(predY, goalMidY);
  } else if (carPastBall) {
    // Rotate underneath/behind the ball so we don't own-goal
    targetX = predX - attackDir * 4.5;
    targetY = Math.max(1.2, predY - 2.0);
  } else {
    // Line up shot toward enemy goal center
    const toGoalX = enemyGoalX - predX;
    const toGoalY = goalMidY - predY;
    const gLen = Math.hypot(toGoalX, toGoalY) || 1;
    targetX = predX - (toGoalX / gLen) * 1.1;
    targetY = predY - (toGoalY / gLen) * 0.8;
  }

  // Slight organic wobble on lower difficulties
  const wobble = Math.sin(state.tick * 0.03 + car.x) * skill.reactionErr;
  targetX += wobble * 0.35;

  const dx = targetX - car.x;
  const dy = targetY - car.y;
  const distToTarget = Math.hypot(dx, dy);
  const distToBall = Math.hypot(ball.x - car.x, ball.y - car.y);

  let moveX = Math.max(-1, Math.min(1, dx / 4.0));
  let moveY = Math.max(-1, Math.min(1, dy / 4.0));
  let jump = false;
  let jumpPressed = false;
  let boost = false;

  // Kickoff sprint!
  const isKickoff = Math.hypot(ball.x, ball.vx) < 1.2 && state.tick % 600 < 240;
  if (isKickoff) {
    moveX = attackDir;
    moveY = 0;
    boost = car.boost > 20;
    if (distToBall < 4.8 && car.grounded) {
      jump = true;
      jumpPressed = true;
    }
    return { moveX, moveY, jump, jumpPressed, boost, airRoll: false };
  }

  // Aerial launch decision
  const wantAerial =
    targetY > skill.aerialMinY &&
    Math.abs(dx) < 13.0 &&
    car.boost > 32 &&
    !carPastBall;

  if (car.grounded) {
    // Jump up to intercept aerial ball or pop a mid-height ball
    if (wantAerial && car.surface === 'floor') {
      jump = true;
      jumpPressed = true;
    } else if (distToBall < 4.2 && ball.y > car.y + 1.6 && ball.y < 7.5 && !carPastBall) {
      jump = true;
      jumpPressed = true;
    } else if (car.surface === 'ceiling' && ball.y < 12) {
      // Drop off ceiling toward ball
      jump = true;
      jumpPressed = true;
    }

    // Ground boost when chasing ball or rushing back
    if (distToTarget > 6.5 && car.boost > 45 && Math.abs(moveX) > skill.boostThreshold) {
      boost = true;
    }
  } else {
    // Airborne: aim directly at target!
    const len = Math.hypot(dx, dy) || 1;
    moveX = dx / len;
    moveY = dy / len;

    // Boost when nose is aligned toward target
    const noseX = Math.cos(car.angle);
    const noseY = Math.sin(car.angle);
    const align = noseX * moveX + noseY * moveY;
    if (align > 0.62 && car.boost > 12 && (distToTarget > 2.2 || targetY > car.y + 1.0)) {
      boost = true;
    }

    // Dodge-flip power strike when close to the ball!
    if (
      car.hasFlip &&
      distToBall < 4.2 &&
      !carPastBall &&
      (state.tick % 12 === 0) &&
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

  return {
    moveX,
    moveY,
    jump,
    jumpPressed,
    boost,
    airRoll: false,
  };
}
