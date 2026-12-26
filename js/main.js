const THREE = globalThis.THREE;

import { city } from './city.js';
import { traffic } from './traffic.js';
import { crowd } from './crowd.js';
import { runner } from './runner.js';
import { movement } from './movement.js';
import { hud } from './hud.js';
import { globe } from './globe.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

camera.position.set(0, 10, 20);
camera.lookAt(new THREE.Vector3(0, 0, 0));

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('three-canvas').appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0x404040, 5);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(1, 1, 1).normalize();
scene.add(directionalLight);

// Keyboard Input
const keyboard = {};
window.addEventListener('keydown', (e) => {
    keyboard[e.key] = true;
});
window.addEventListener('keyup', (e) => {
    keyboard[e.key] = false;
});

// Animation Loop
function animate() {
    requestAnimationFrame(animate);

    // Update based on keyboard input
    if (keyboard['W'] || keyboard['ArrowUp']) {
        // Move forward
    }
    if (keyboard['S'] || keyboard['ArrowDown']) {
        // Move backward
    }
    if (keyboard['A'] || keyboard['ArrowLeft']) {
        // Move left
    }
    if (keyboard['D'] || keyboard['ArrowRight']) {
        // Move right
    }
    if (keyboard['Space']) {
        // Jump
    }
    if (keyboard['E']) {
        // Action 1
    }
    if (keyboard['Q']) {
        // Action 2
    }
    if (keyboard['G']) {
        // Switch district
    }

    renderer.render(scene, camera);
}

animate();