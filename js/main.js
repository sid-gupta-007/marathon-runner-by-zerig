const THREE = globalThis.THREE;

import { DISTRICTS, getGroundHeight, buildCity } from './city.js';
import { TrafficManager } from './traffic.js';
import { CrowdManager } from './crowd.js';
import { buildRunner, animateRunner } from './runner.js';
import { DEFAULT_PHYSICS_CONFIG, createMovementState, parseInput, step } from './movement.js';
import { HUD } from './hud.js';
import { GlobeMap, convertWorldToGlobe } from './globe.js';

const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('three-canvas') });
renderer.setSize(window.innerWidth, window.innerHeight);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const hemisphereLight = new THREE.HemisphereLight(0x444444, 0x111111, 0.5);
scene.add(hemisphereLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
directionalLight.position.set(1, 1, 1).normalize();
scene.add(directionalLight);

let activeDistrict = DISTRICTS[0];
let cityGroup = buildCity(scene, activeDistrict);

const traffic = new TrafficManager(scene);
const crowd = new CrowdManager(scene);

const runner = buildRunner();
scene.add(runner);

let state = createMovementState();
let globeMap = new GlobeMap((d) => {
  activeDistrict = d;
  scene.remove(cityGroup);
  cityGroup = buildCity(scene, d);
  state.x = 0;
  state.z = 0;
  state.y = getGroundHeight(0, 0);
});

const hud = new HUD(() => globeMap.toggle());

const keys = {};

window.addEventListener('keydown', (e) => {
  keys[e.key] = true;
  keys[e.code] = true;
  if (e.key === 'g' || e.key === 'G') {
    globeMap.toggle();
  }
});

window.addEventListener('keyup', (e) => {
  keys[e.key] = false;
  keys[e.code] = false;
});

let cameraYawOffset = 0;
let cameraPitchOffset = 0;

window.addEventListener('mousedown', () => {
  const onMouseMove = (e) => {
    cameraYawOffset += e.movementX * 0.01;
    cameraPitchOffset += e.movementY * 0.01;
  };

  window.addEventListener('mousemove', onMouseMove);

  window.addEventListener('mouseup', () => {
    window.removeEventListener('mousemove', onMouseMove);
  }, { once: true });
});

window.addEventListener('resize', () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});

let lastTime = performance.now();

function animate() {
  const now = performance.now();
  const dt = (now - lastTime) / 1000;
  lastTime = now;

  const input = parseInput(keys);
  state = step(state, input, getGroundHeight, dt, DEFAULT_PHYSICS_CONFIG);

  runner.position.set(state.x, state.y, state.z);
  runner.rotation.y = state.heading;

  const steering = (input.left ? 1 : 0) - (input.right ? 1 : 0);
  animateRunner(runner, dt, Math.abs(state.speed), steering);

  traffic.update(dt);
  crowd.update(dt);

  const camDist = 8.5;
  const totalYaw = state.heading + cameraYawOffset;
  const camX = state.x + Math.sin(totalYaw) * camDist;
  const camZ = state.z + Math.cos(totalYaw) * camDist;
  const camY = state.y + 3.2 + Math.max(-1.5, Math.min(4, cameraPitchOffset * 3));
  camera.position.lerp(new THREE.Vector3(camX, camY, camZ), Math.min(dt * 8, 1));
  camera.lookAt(state.x, state.y + 1.2, state.z);

  hud.updateHUD({
    x: state.x,
    y: state.y,
    z: state.z,
    speed: Math.abs(state.speed) * 3.6,
    distance: state.distance || 0,
    district: activeDistrict.name,
  });
  const coords = convertWorldToGlobe(state.x, state.y, state.z);
  globeMap.updateMarker(coords.lat, coords.lng);

  hud.updateHUD({
    x: state.x,
    y: state.y,
    z: state.z,
    speed: Math.abs(state.speed) * 3.6,
    distance: state.distance || 0,
    district: activeDistrict.name
  });

  const g = convertWorldToGlobe(state.x, state.y, state.z);
  globeMap.updateMarker(g.lat, g.lng);

  renderer.render(scene, camera);

  requestAnimationFrame(animate);
}

animate();