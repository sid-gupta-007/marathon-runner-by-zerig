export const DEFAULT_PHYSICS_CONFIG = {
  maxSpeed: 18,
  acceleration: 12,
  braking: 16,
  friction: 6,
  turnSpeed: 2.8,
  gravity: 9.81,
  jumpForce: 6.5,
  elevationSpeed: 6.0,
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
    grounded: true,
  };
}

export function parseInput(keys = {}) {
  const has = (arr, objKeys) =>
    Array.isArray(keys) ? arr.some((k) => keys.includes(k)) : objKeys.some((k) => !!keys[k]);
  return {
    forward: has(['KeyW', 'w', 'W', 'ArrowUp'], ['w', 'W', 'KeyW', 'ArrowUp']),
    backward: has(['KeyS', 's', 'S', 'ArrowDown'], ['s', 'S', 'KeyS', 'ArrowDown']),
    left: has(['KeyA', 'a', 'A', 'ArrowLeft'], ['a', 'A', 'KeyA', 'ArrowLeft']),
    right: has(['KeyD', 'd', 'D', 'ArrowRight'], ['d', 'D', 'KeyD', 'ArrowRight']),
    jump: has(['Space', ' '], ['space', 'Space', ' ']),
    ascend: has(['KeyE', 'e', 'E'], ['e', 'E', 'KeyE']),
    descend: has(['KeyQ', 'q', 'Q'], ['q', 'Q', 'KeyQ']),
  };
}

export function step(state, input = {}, groundFn = null, dt = 0.016, config = DEFAULT_PHYSICS_CONFIG) {
  const cfg = { ...DEFAULT_PHYSICS_CONFIG, ...(config || {}) };
  const st = { ...state };
  const safeDt = Math.min(Math.max(dt || 0.016, 0.001), 0.1);

  let turn = 0;
  if (input.left) turn += 1;
  if (input.right) turn -= 1;
  st.heading += turn * cfg.turnSpeed * safeDt;
  st.roll = -turn * 0.25;

  if (input.forward) {
    st.speed += cfg.acceleration * safeDt;
  } else if (input.backward) {
    st.speed -= cfg.braking * safeDt;
  } else {
    const drag = Math.sign(st.speed) * cfg.friction * safeDt;
    st.speed = Math.abs(st.speed) <= Math.abs(drag) ? 0 : st.speed - drag;
  }
  st.speed = Math.max(-cfg.maxSpeed * 0.5, Math.min(cfg.maxSpeed, st.speed));

  const dx = -Math.sin(st.heading) * st.speed * safeDt;
  const dz = -Math.cos(st.heading) * st.speed * safeDt;
  st.x += dx;
  st.z += dz;
  st.distance = (st.distance || 0) + Math.hypot(dx, dz);

  const groundY = typeof groundFn === 'function' ? (groundFn(st.x, st.z) ?? 0) : 0;

  if (input.ascend) {
    st.vy = cfg.elevationSpeed;
    st.grounded = false;
  } else if (input.descend) {
    st.vy = -cfg.elevationSpeed;
    st.grounded = false;
  } else if (input.jump && st.grounded) {
    st.vy = cfg.jumpForce;
    st.grounded = false;
  } else if (!st.grounded) {
    st.vy -= cfg.gravity * safeDt;
  }

  st.y += st.vy * safeDt;
  if (st.y <= groundY) {
    st.y = groundY;
    st.vy = 0;
    st.grounded = true;
  }

  return st;
}
