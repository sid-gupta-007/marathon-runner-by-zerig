const THREE = globalThis.THREE;

import { buildCity } from './city.js';
import { TrafficManager } from './traffic.js';
import { CrowdManager } from './crowd.js';
import { buildRunner } from './runner.js';
import { createMovementState } from './movement.js';
import { HUD } from './hud.js';
import { GlobeMap } from './globe.js';

const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('three-canvas') });
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const hemisphereLight = new THREE.HemisphereLight(0x444444, 0x111111, 0.6);
scene.add(hemisphereLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
directionalLight.position.set(1, 1, 1).normalize();
scene.add(directionalLight);

buildCity(scene);
new TrafficManager(scene);
new CrowdManager(scene);
buildRunner(scene);
createMovementState(scene);
new HUD(() => globeMap.toggle());
new GlobeMap(scene);

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.25;
controls.enableZoom = true;
controls.autoRotate = false;
controls.autoRotateSpeed = 0.25;
controls.minDistance = 1;
controls.maxDistance = 100;
controls.maxPolarAngle = Math.PI / 2 - 0.05;

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});