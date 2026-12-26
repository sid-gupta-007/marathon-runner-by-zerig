// js/traffic.js

const THREE = globalThis.THREE;

export class TrafficManager {
  constructor(scene) {
    this.scene = scene;
    this.vehicles = [];
    this.vehicleTypes = ['car', 'taxi', 'bus'];
    this.spawnVehicles();
  }

  spawnVehicles() {
    const vehicleCount = 12;
    for (let i = 0; i < vehicleCount; i++) {
      const vehicleType = this.vehicleTypes[Math.floor(Math.random() * this.vehicleTypes.length)];
      const vehicle = this.createVehicle(vehicleType);
      this.scene.add(vehicle);
      this.vehicles.push(vehicle);
    }
  }

  createVehicle(type) {
    const vehicle = new THREE.Object3D();

    // Body
    const bodyGeometry = new THREE.BoxGeometry(2, 1, 4);
    const bodyMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    vehicle.add(body);

    // Cabin
    const cabinGeometry = new THREE.BoxGeometry(1, 1, 2);
    const cabinMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });
    const cabin = new THREE.Mesh(cabinGeometry, cabinMaterial);
    cabin.position.set(0, 1, 0);
    vehicle.add(cabin);

    // Wheels
    const wheelGeometry = new THREE.CylinderGeometry(0.5, 0.5, 1);
    const wheelMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const frontLeftWheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
    frontLeftWheel.position.set(-1, -0.5, 2);
    vehicle.add(frontLeftWheel);

    const frontRightWheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
    frontRightWheel.position.set(1, -0.5, 2);
    vehicle.add(frontRightWheel);

    const rearLeftWheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
    rearLeftWheel.position.set(-1, -0.5, -2);
    vehicle.add(rearLeftWheel);

    const rearRightWheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
    rearRightWheel.position.set(1, -0.5, -2);
    vehicle.add(rearRightWheel);

    // Headlights
    const headlightGeometry = new THREE.SphereGeometry(0.2, 16, 16);
    const headlightMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const frontHeadlight = new THREE.Mesh(headlightGeometry, headlightMaterial);
    frontHeadlight.position.set(1.5, 0.5, 2);
    vehicle.add(frontHeadlight);

    const rearHeadlight = new THREE.Mesh(headlightGeometry, headlightMaterial);
    rearHeadlight.position.set(-1.5, 0.5, -2);
    vehicle.add(rearHeadlight);

    return vehicle;
  }

  update(dt) {
    this.vehicles.forEach(vehicle => {
      vehicle.position.x += dt * 0.1;
      if (vehicle.position.x > 50) {
        vehicle.position.x = -50;
      }
    });
  }
}
