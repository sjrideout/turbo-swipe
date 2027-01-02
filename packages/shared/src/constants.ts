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
  FIXED_DT: 1 / 120,
  CAR_GRAVITY: -23.5,
  BALL_GRAVITY: -18.2,

  CAR_HALF_LEN: 1.22,
  CAR_HALF_H: 0.56,
  CAR_GROUND_R: 0.52,
  CAR_RADIUS: 1.05,

  GROUND_ACCEL: 38.0,
  GROUND_BRAKE: 56.0,
  GROUND_MAX_SPEED: 18.5,
  SUPERSONIC_SPEED: 23.0,
  MAX_SPEED: 30.0,
  GROUND_DRAG: 0.988,
  AIR_DRAG: 0.997,

  JUMP_IMPULSE: 13.8,
  JUMP_HOLD_ACCEL: 15.0,
  JUMP_HOLD_MAX: 0.16,
  COYOTE_TIME: 0.10,

  DODGE_SPEED: 14.5,
  DOUBLE_JUMP_UP: 11.4,
  FLIP_DURATION: 0.40,

  // Boost launches you into the air and sustains aerial flight!
  BOOST_ACCEL: 44.5,
  BOOST_LIFTOFF_IMPULSE: 8.8,
  BOOST_DRAIN: 42.0,
  BOOST_GROUND_REGEN: 62.0,
  BOOST_RESTART: 35.0, // a drained tank fires again by itself once it is this full
  BOOST_FLIP_RESET_BONUS: 35.0,

  AIR_TURN_RATE: 12.2,

  BALL_RADIUS: 1.48,
  BALL_RESTITUTION: 0.72,
  BALL_MAX_SPEED: 31.5,
  BALL_DRAG: 0.9978,

  MATCH_DURATION: 120,
  COUNTDOWN_TIME: 3.0,
  GOAL_CELEBRATION_TIME: 3.8,
  DEMO_RESPAWN_TIME: 2.5,
} as const;

export const CAR_CATALOG = [
  { id: 'apex-gt', name: 'Apex GT', badge: 'SUPER', desc: 'Balanced aero supercar' },
  { id: 'mega-hummer', name: 'Mega Hummer', badge: 'MONSTER', desc: 'Lifted monster truck crusher' },
  { id: 'hex-crawler', name: 'Hex Crawler', badge: 'WALKER', desc: '6-legged spider mech bot' },
  { id: 'hyper-viper', name: 'Hyper Viper', badge: 'SPEED', desc: 'Low-slung track weapon' },
  { id: 'octane-sedan', name: 'Octane RS', badge: 'CLASSIC', desc: 'All-around aerial legend' },
  { id: 'turbo-hatch', name: 'Turbo Hatch', badge: 'AGILE', desc: 'Compact flip-reset beast' },
  { id: 'interceptor', name: 'Interceptor', badge: 'TURBO', desc: 'Heavy-hitting striker' },
  { id: 'titan-suv', name: 'Titan SUV', badge: 'TANK', desc: 'Big hitbox defensive wall' },
] as const;

export const WRAP_CATALOG = [
  { id: '67lord', name: '67LORD Pro', sponsor: '67LORD RACING • #67' },
  { id: 'lavatrice', name: 'Lavatrice Spin', sponsor: 'LAVATRICE WASH CO.' },
  { id: 'fridge-war', name: 'Fridge War', sponsor: 'FRIDGE CIVIL WAR S2' },
  { id: 'banana-thief', name: 'Self-Checkout', sponsor: '1 BANANA SECURITY' },
  { id: 'cyber-67', name: 'Cyber 67', sponsor: 'PLANET DUMB TURBO' },
  { id: 'clean', name: 'Clean Gloss', sponsor: 'No Decals' },
] as const;

export const EXPLOSION_CATALOG = [
  { id: 'cyber67', name: 'Cyber 67', desc: 'Triple neon shockwave burst' },
  { id: 'lavatrice', name: 'Lavatrice Suds', desc: 'Spinning cyan & pearl soap bubbles' },
  { id: 'bananas', name: 'Banana Alert', desc: 'Self-Checkout gold & red strobe' },
  { id: 'fridge', name: 'Cryo Broccoli', desc: 'Icy frost blast + rebel green sparks' },
] as const;

export const PAINT_SWATCHES = [
  { name: 'Cyber Cyan', hex: '#00e5ff' },
  { name: 'Vapor Magenta', hex: '#ff2a9d' },
  { name: 'Acid Lime', hex: '#39ff14' },
  { name: 'Solar Blaze', hex: '#ff6a00' },
  { name: 'Ultraviolet', hex: '#9333ea' },
  { name: 'Molten Gold', hex: '#ffd000' },
  { name: 'Crimson Fury', hex: '#ff2442' },
  { name: 'Pearl Chrome', hex: '#f1f5f9' },
  { name: 'Obsidian', hex: '#1e2433' },
] as const;

export const BOOST_SWATCHES = [
  { name: 'Ion Cyan', hex: '#00f0ff' },
  { name: 'Hot Plasma', hex: '#ff2a9d' },
  { name: 'Solar Flare', hex: '#ff7b00' },
  { name: 'Toxic Lime', hex: '#39ff14' },
  { name: 'Golden Nitro', hex: '#ffe100' },
  { name: 'Violet Hyper', hex: '#c084fc' },
] as const;

export const BOT_NAMES_67LORD = [
  'LAVATRICE',
  'NEW FRIDGE',
  'REBEL BROCCOLI',
  'SELF-CHECKOUT',
  'GRANDPA 13HR',
  'MOON QUIT',
] as const;

export const QUICK_CHATS = [
  'Nice Shot!',
  'What a Save!',
  '67LORD!',
  'Spin Cycle!',
  'One Banana?!',
  'GG!',
] as const;
