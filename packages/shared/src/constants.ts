export const ARENA = {
  HALF_W: 24.0,          // X in [-24, 24]
  HEIGHT: 19.5,          // Y in [0, 19.5]
  CORNER_R: 4.2,         // Rounded corner radius for smooth wall/ceiling driving
  GOAL_BOTTOM: 4.2,      // Elevated Sideswipe-style goal floor
  GOAL_TOP: 11.4,        // Elevated goal crossbar (7.2m tall opening)
  GOAL_DEPTH: 4.4,       // Net depth beyond wall
  DEPTH_Z: 10.0,         // Visual 3D depth of the arena
} as const;

export const PHYSICS = {
  FIXED_DT: 1 / 120,     // 120Hz physics tick for iPhone 17 ProMotion smoothness
  CAR_GRAVITY: -25.0,
  BALL_GRAVITY: -18.5,

  CAR_HALF_LEN: 1.22,    // 2.44m long (matches Blender normalized GLBs!)
  CAR_HALF_H: 0.56,      // visual body half-height
  CAR_GROUND_R: 0.52,    // exact tire-contact center-to-ground distance (wheels sit flush at Y=0!)
  CAR_RADIUS: 1.05,      // effective sphere/capsule ball-hit collision radius

  GROUND_ACCEL: 38.0,
  GROUND_BRAKE: 56.0,
  GROUND_MAX_SPEED: 18.5,
  SUPERSONIC_SPEED: 23.0,
  MAX_SPEED: 29.5,
  GROUND_DRAG: 0.988,
  AIR_DRAG: 0.997,

  JUMP_IMPULSE: 13.8,
  JUMP_HOLD_ACCEL: 15.0,
  JUMP_HOLD_MAX: 0.16,
  COYOTE_TIME: 0.10,

  DODGE_SPEED: 14.5,
  DOUBLE_JUMP_UP: 11.4,
  FLIP_DURATION: 0.40,

  BOOST_ACCEL: 36.5,
  BOOST_DRAIN: 46.0,     // per second
  BOOST_GROUND_REGEN: 58.0, // Sideswipe fast ground boost recharge!
  BOOST_FLIP_RESET_BONUS: 35.0,

  AIR_TURN_RATE: 11.5,   // snappy 1-stick aerial pointing

  BALL_RADIUS: 1.48,
  BALL_RESTITUTION: 0.78,
  BALL_MAX_SPEED: 42.0,
  BALL_DRAG: 0.9985,

  MATCH_DURATION: 120,   // 2-minute authentic Sideswipe matches
  COUNTDOWN_TIME: 3.0,
  GOAL_CELEBRATION_TIME: 2.8,
} as const;

export const CAR_CATALOG = [
  { id: 'apex-gt', name: 'Apex GT', badge: 'SUPER', desc: 'Balanced aero supercar' },
  { id: 'hyper-viper', name: 'Hyper Viper', badge: 'SPEED', desc: 'Low-slung track weapon' },
  { id: 'octane-sedan', name: 'Octane RS', badge: 'CLASSIC', desc: 'All-around aerial legend' },
  { id: 'turbo-hatch', name: 'Turbo Hatch', badge: 'AGILE', desc: 'Compact flip-reset beast' },
  { id: 'interceptor', name: 'Interceptor', badge: 'TURBO', desc: 'Heavy-hitting striker' },
  { id: 'titan-suv', name: 'Titan SUV', badge: 'TANK', desc: 'Big hitbox defensive wall' },
] as const;

export const PAINT_SWATCHES = [
  { name: 'Cyber Cyan', hex: '#00d4ff' },
  { name: 'Solar Blaze', hex: '#ff6a00' },
  { name: 'Hyper Lime', hex: '#39ff14' },
  { name: 'Plasma Pink', hex: '#ff2a85' },
  { name: 'Royal Violet', hex: '#8b5cf6' },
  { name: 'Gold Chrome', hex: '#ffd000' },
  { name: 'Crimson Fury', hex: '#ef4444' },
  { name: 'Arctic White', hex: '#f1f5f9' },
  { name: 'Stealth Carbon', hex: '#262b38' },
] as const;

export const BOOST_SWATCHES = [
  { name: 'Ion Blue', hex: '#38bdf8' },
  { name: 'Solar Flare', hex: '#ff7b00' },
  { name: 'Neon Plasma', hex: '#e879f9' },
  { name: 'Emerald Flame', hex: '#22c55e' },
  { name: 'Golden Nitro', hex: '#facc15' },
  { name: 'Crimson Jet', hex: '#ff2244' },
] as const;

export const QUICK_CHATS = [
  'Nice Shot!',
  'What a Save!',
  'Calculated.',
  'Close One!',
  'GG!',
  'Need Boost!',
] as const;
