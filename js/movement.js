export const DEFAULT_PHYSICS_CONFIG = { maxSpeed: 18, acceleration: 12, braking: 16, friction: 6, turnSpeed: 2.8, gravity: 9.81, jumpForce: 6.5, elevationSpeed: 6.0 };

export function createMovementState() {
  return { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, heading: 0, roll: 0, speed: 0, distance: 0, grounded: true };
}

export function parseInput(keys = {}) {
  const forward = Array.isArray(keys) ? keys.includes('KeyW') || keys.includes('w') : !!keys.w || !!keys.W || !!keys.KeyW || !!keys.ArrowUp;
  const backward = Array.isArray(keys) ? keys.includes('KeyS') || keys.includes('s') : !!keys.s || !!keys.S || !!keys.KeyS || !!keys.ArrowDown;
  const left = Array.isArray(keys) ? keys.includes('KeyA') || keys.includes('a') : !!keys.a || !!keys.A || !!keys.KeyA || !!keys.ArrowLeft;
  const right = Array.isArray(keys) ? keys.includes('KeyD') || keys.includes('d') : !!keys.d || !!keys.D || !!keys.KeyD || !!keys.ArrowRight;
  const jump = Array.isArray(keys) ? keys.includes('Space') || keys.includes(' ') : !!keys.space || !!keys.Space;
  const ascend = Array.isArray(keys) ? keys.includes('KeyE') || keys.includes('e') : !!keys.e || !!keys.E || !!keys.KeyE;
  const descend = Array.isArray(keys) ? keys.includes('KeyQ') || keys.includes('q') : !!keys.q || !!keys.Q || !!keys.KeyQ;
  return { forward, backward, left, right, jump, ascend, descend };
}

export function step(state, input, groundFn = null, dt = 0.016, config = DEFAULT_PHYSICS_CONFIG) {
  // Implement physics update logic here
}