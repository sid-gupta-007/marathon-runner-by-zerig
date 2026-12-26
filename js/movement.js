// Pure X/Y/Z marathon runner physics

export const DEFAULT_PHYSICS_CONFIG = {
  gravity: 9.8,
  jumpForce: 15,
  glideForce: 2,
  maxSpeed: 20,
  acceleration: 0.5,
  deceleration: 0.3,
  terminalVelocity: 25
};

export function createMovementState() {
  return {
    x: 0,
    y: 0,
    z: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    heading: 0,
    roll: 0,
    speed: 0,
    distance: 0,
    grounded: true
  };
}

export function parseInput(keys) {
  const input = {
    forward: keys.includes('W') || keys.includes('ArrowUp'),
    backward: keys.includes('S') || keys.includes('ArrowDown'),
    left: keys.includes('A') || keys.includes('ArrowLeft'),
    right: keys.includes('D') || keys.includes('ArrowRight'),
    jump: keys.includes('Space'),
    glide: keys.includes('E') || keys.includes('Q')
  };
  return input;
}

export function step(state, input, groundFn, dt, config = DEFAULT_PHYSICS_CONFIG) {
  const { forward, backward, left, right, jump, glide } = input;
  const { gravity, jumpForce, glideForce, maxSpeed, acceleration, deceleration, terminalVelocity } = config;

  // Horizontal movement
  let ax = 0;
  if (forward) ax += acceleration;
  if (backward) ax -= acceleration;
  if (left) ax -= acceleration;
  if (right) ax += acceleration;

  state.vx += ax * dt;
  state.vx = Math.max(-maxSpeed, Math.min(maxSpeed, state.vx));

  // Vertical movement
  if (state.grounded) {
    state.vy = 0;
    if (jump) {
      state.vy = jumpForce;
      state.grounded = false;
    }
  } else {
    state.vy -= gravity * dt;
    if (glide) {
      state.vy -= glideForce * dt;
    }
    state.vy = Math.max(-terminalVelocity, state.vy);
  }

  // Update position
  state.x += state.vx * dt;
  state.y += state.vy * dt;
  state.z += state.vz * dt;

  // Check if grounded
  state.grounded = groundFn(state.x, state.y, state.z);

  // Update speed and distance
  state.speed = Math.sqrt(state.vx * state.vx + state.vy * state.vy + state.vz * state.vz);
  state.distance += state.speed * dt;
}
