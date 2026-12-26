// js/runner.js

const THREE = globalThis.THREE;

function buildRunner() {
  const group = new THREE.Group();

  // Head
  const headGeometry = new THREE.SphereGeometry(0.5, 32, 32);
  const headMaterial = new THREE.MeshBasicMaterial({ color: 0x888888 });
  const head = new THREE.Mesh(headGeometry, headMaterial);
  head.position.set(0, 1.5, 0);
  group.add(head);

  // Cap
  const capGeometry = new THREE.CylinderGeometry(0.6, 0.6, 0.1, 32);
  const capMaterial = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });
  const cap = new THREE.Mesh(capGeometry, capMaterial);
  cap.position.set(0, 1.7, 0);
  group.add(cap);

  // Jersey
  const jerseyGeometry = new THREE.BoxGeometry(1, 1, 0.1);
  const jerseyMaterial = new THREE.MeshBasicMaterial({ color: 0xFF0000 });
  const jersey = new THREE.Mesh(jerseyGeometry, jerseyMaterial);
  jersey.position.set(0, 1, 0);
  group.add(jersey);

  // Race Bib
  const bibGeometry = new THREE.PlaneGeometry(0.5, 0.3);
  const bibMaterial = new THREE.MeshBasicMaterial({ color: 0xFFFF00 });
  const bib = new THREE.Mesh(bibGeometry, bibMaterial);
  bib.position.set(0.5, 1.1, 0);
  group.add(bib);

  // Shorts
  const shortsGeometry = new THREE.BoxGeometry(0.8, 0.1, 0.4);
  const shortsMaterial = new THREE.MeshBasicMaterial({ color: 0x0000FF });
  const shorts = new THREE.Mesh(shortsGeometry, shortsMaterial);
  shorts.position.set(0, 0.5, 0);
  group.add(shorts);

  // Left Arm
  const leftArmGeometry = new THREE.BoxGeometry(0.1, 1, 0.1);
  const leftArmMaterial = new THREE.MeshBasicMaterial({ color: 0x888888 });
  const leftArm = new THREE.Mesh(leftArmGeometry, leftArmMaterial);
  leftArm.position.set(-0.5, 1, 0);
  group.add(leftArm);

  // Right Arm
  const rightArmGeometry = new THREE.BoxGeometry(0.1, 1, 0.1);
  const rightArmMaterial = new THREE.MeshBasicMaterial({ color: 0x888888 });
  const rightArm = new THREE.Mesh(rightArmGeometry, rightArmMaterial);
  rightArm.position.set(0.5, 1, 0);
  group.add(rightArm);

  // Left Leg
  const leftLegGeometry = new THREE.BoxGeometry(0.1, 1, 0.1);
  const leftLegMaterial = new THREE.MeshBasicMaterial({ color: 0x888888 });
  const leftLeg = new THREE.Mesh(leftLegGeometry, leftLegMaterial);
  leftLeg.position.set(-0.2, 0.5, 0);
  group.add(leftLeg);

  // Right Leg
  const rightLegGeometry = new THREE.BoxGeometry(0.1, 1, 0.1);
  const rightLegMaterial = new THREE.MeshBasicMaterial({ color: 0x888888 });
  const rightLeg = new THREE.Mesh(rightLegGeometry, rightLegMaterial);
  rightLeg.position.set(0.2, 0.5, 0);
  group.add(rightLeg);

  group.userData = {
    head,
    cap,
    jersey,
    bib,
    shorts,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg
  };

  return group;
}

function animateRunner(group, dt, speed, steering) {
  const userData = group.userData;

  // Swing arms proportional to speed
  userData.leftArm.rotation.z = Math.sin(Date.now() * 0.05 * speed) * 0.5;
  userData.rightArm.rotation.z = -Math.sin(Date.now() * 0.05 * speed) * 0.5;

  // Lean into turns
  group.rotation.y += steering * dt * 0.01;
}

export { buildRunner, animateRunner };