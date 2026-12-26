// js/crowd.js

const THREE = globalThis.THREE;

export class CrowdManager {
  constructor(scene) {
    this.scene = scene;
    this.npcRunners = [];
    this.pedestrians = [];
    this.initCrowd();
  }

  initCrowd() {
    // Initialize NPC marathon runners
    for (let i = 0; i < 25; i++) {
      const runner = this.createNPCRunner();
      this.scene.add(runner);
      this.npcRunners.push(runner);
    }

    // Initialize pedestrians
    for (let i = 0; i < 10; i++) {
      const pedestrian = this.createPedestrian();
      this.scene.add(pedestrian);
      this.pedestrians.push(pedestrian);
    }
  }

  createNPCRunner() {
    // Create a simple NPC runner model
    const geometry = new THREE.BoxGeometry(1, 2, 0.5);
    const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
    const runner = new THREE.Mesh(geometry, material);
    runner.position.set(Math.random() * 100 - 50, 0, Math.random() * 100 - 50);
    return runner;
  }

  createPedestrian() {
    // Create a simple pedestrian model
    const geometry = new THREE.BoxGeometry(0.5, 1, 0.5);
    const material = new THREE.MeshBasicMaterial({ color: 0xff0000 });
    const pedestrian = new THREE.Mesh(geometry, material);
    pedestrian.position.set(Math.random() * 100 - 50, 0, Math.random() * 100 - 50);
    return pedestrian;
  }

  update(dt) {
    // Update NPC runners
    this.npcRunners.forEach(runner => {
      runner.position.x += dt * 0.1;
      if (runner.position.x > 50) {
        runner.position.x = -50;
      }
    });

    // Update pedestrians
    this.pedestrians.forEach(pedestrian => {
      pedestrian.position.z += dt * 0.05;
      if (pedestrian.position.z > 50) {
        pedestrian.position.z = -50;
      }
    });
  }
}
