const THREE = globalThis.THREE;

import { DISTRICTS, getGroundHeight, buildCity } from './city.js';
import { TrafficManager } from './traffic.js';
import { CrowdManager } from './crowd.js';
import { buildRunner, animateRunner } from './runner.js';
const { DEFAULT_PHYSICS_CONFIG, createMovementState, parseInput, step } = require('./movement.js');
import { HUD } from './hud.js';
import { GlobeMap, convertWorldToGlobe } from './globe.js';

const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('three-canvas'), antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 10, 20);

const hemisphereLight = new THREE.HemisphereLight(0x444444, 0x111111, 0.75);
scene.add(hemisphereLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.75);
directionalLight.position.set(1, 1, 1).normalize();
scene.add(directionalLight);

let cityGroup = buildCity(scene, DISTRICTS[0]);
const traffic = new TrafficManager(scene);
const crowd = new CrowdManager(scene);
const runner = buildRunner();
scene.add(runner);
let state = createMovementState();

const globeMap = new GlobeMap((d) => {
  scene.remove(cityGroup);
  cityGroup = buildCity(scene, d);
  state.x = 0;
  state.z = 0;
  state.y = getGroundHeight(0, 0);
});

const hud = new HUD(() => globeMap.toggle());

let keys = {};
let cameraYawOffset = 0;
let cameraPitchOffset = 0;

window.addEventListener('keydown', (e) => {
  keys[e.key] = true;
  if (e.key === 'G') {
    globeMap.toggle();
  }
});

window.addEventListener('keyup', (e) => {
  keys[e.key] = false;
});

window.addEventListener('mousemove', (e) => {
  if (keys['Shift']) {
    cameraYawOffset += e.movementX * 0.01;
    cameraPitchOffset -= e.movementY * 0.01;
  }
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

  parseInput(keys, state);
  step(state, dt);
  animateRunner(runner, state);
  traffic.update(dt);
  crowd.update(dt);

  camera.position.x = state.x;
  camera.position.y = state.y + 10;
  camera.position.z = state.z + 20;
  camera.rotation.y = cameraYawOffset;
  camera.rotation.x = cameraPitchOffset;

  hud.updateHUD(state);
  globeMap.updateMarker(state);

  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate();