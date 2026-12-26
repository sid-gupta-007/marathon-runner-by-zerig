const THREE = globalThis.THREE;

export const DISTRICTS = [
  { name: 'Downtown', lat: 40.7128, lng: -74.0060, skyColor: 0x87CEEB, fogColor: 0x93C5FD, roadColor: 0x27272A },
  { name: 'Midtown Park', lat: 40.7484, lng: -73.9857, skyColor: 0xBAE6FD, fogColor: 0xA7F3D0, roadColor: 0x334155 },
  { name: 'Harborfront', lat: 40.7033, lng: -74.0123, skyColor: 0x7DD3FC, fogColor: 0xCBD5E1, roadColor: 0x1E293B },
  { name: 'Old Town', lat: 40.7142, lng: -74.0060, skyColor: 0xFDE68A, fogColor: 0xFED7AA, roadColor: 0x44403C },
  { name: 'Stadium District', lat: 40.7500, lng: -73.9900, skyColor: 0xC4B5FD, fogColor: 0xDDD6FE, roadColor: 0x1F2937 },
];

const BLOCK_SPACING = 36;
const ROAD_HALF_WIDTH = 5;

export function getRoadInfo(x, z) {
  const modX = Math.abs(((x % BLOCK_SPACING) + BLOCK_SPACING) % BLOCK_SPACING);
  const modZ = Math.abs(((z % BLOCK_SPACING) + BLOCK_SPACING) % BLOCK_SPACING);
  const distX = Math.min(modX, BLOCK_SPACING - modX);
  const distZ = Math.min(modZ, BLOCK_SPACING - modZ);
  const distToRoad = Math.min(distX, distZ);
  return { onRoad: distToRoad <= ROAD_HALF_WIDTH, distToRoad };
}

export function getGroundHeight(x, z) {
  const { onRoad } = getRoadInfo(x, z);
  if (onRoad) return 0;
  return 0.05;
}

export function buildCity(scene, district = DISTRICTS[0]) {
  const group = new THREE.Group();
  group.name = 'CityGroup';

  const skyColor = district?.skyColor || 0x87CEEB;
  const fogColor = district?.fogColor || 0x93C5FD;
  const roadColor = district?.roadColor || 0x27272A;
  scene.background = new THREE.Color(skyColor);
  scene.fog = new THREE.FogExp2(fogColor, 0.0045);

  // Base city ground
  const groundGeo = new THREE.PlaneGeometry(420, 420);
  groundGeo.rotateX(-Math.PI / 2);
  const groundMat = new THREE.MeshStandardMaterial({ color: 0x4B5563, roughness: 0.9 });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.position.y = -0.02;
  group.add(ground);

  // Road grid (X and Z avenues)
  const roadMat = new THREE.MeshStandardMaterial({ color: roadColor, roughness: 0.8 });
  const stripeMat = new THREE.MeshBasicMaterial({ color: 0xFACC15 });
  for (let offset = -144; offset <= 144; offset += BLOCK_SPACING) {
    const roadZ = new THREE.Mesh(new THREE.PlaneGeometry(400, ROAD_HALF_WIDTH * 2), roadMat);
    roadZ.rotation.x = -Math.PI / 2;
    roadZ.position.set(0, 0.01, offset);
    group.add(roadZ);

    const roadX = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_HALF_WIDTH * 2, 400), roadMat);
    roadX.rotation.x = -Math.PI / 2;
    roadX.position.set(offset, 0.015, 0);
    group.add(roadX);

    // Dashed center lines
    for (let s = -180; s <= 180; s += 10) {
      const dashZ = new THREE.Mesh(new THREE.PlaneGeometry(4, 0.35), stripeMat);
      dashZ.rotation.x = -Math.PI / 2;
      dashZ.position.set(s, 0.025, offset);
      group.add(dashZ);

      const dashX = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 4), stripeMat);
      dashX.rotation.x = -Math.PI / 2;
      dashX.position.set(offset, 0.025, s);
      group.add(dashX);
    }
  }

  // City blocks: buildings, parks/trees, and streetlamps
  const palette = [0x94A3B8, 0xCBD5E1, 0xE2E8F0, 0xFCA5A5, 0xFDBA74, 0x93C5FD, 0xA5B4FC];
  const windowMat = new THREE.MeshBasicMaterial({ color: 0xFEF08A });
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x78350F });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x16A34A });
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x1E293B });
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xFEF9C3 });

  for (let bx = -108; bx <= 108; bx += BLOCK_SPACING) {
    for (let bz = -108; bz <= 108; bz += BLOCK_SPACING) {
      const cx = bx + BLOCK_SPACING / 2;
      const cz = bz + BLOCK_SPACING / 2;

      // Every 4th block is a green park with trees
      if (((Math.abs(bx + bz) / BLOCK_SPACING) | 0) % 4 === 0) {
        const park = new THREE.Mesh(
          new THREE.PlaneGeometry(22, 22),
          new THREE.MeshStandardMaterial({ color: 0x22C55E, roughness: 0.9 })
        );
        park.rotation.x = -Math.PI / 2;
        park.position.set(cx, 0.03, cz);
        group.add(park);

        for (let t = 0; t < 4; t++) {
          const tx = cx + (t % 2 === 0 ? -6 : 6);
          const tz = cz + (t < 2 ? -6 : 6);
          const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 3, 8), trunkMat);
          trunk.position.set(tx, 1.5, tz);
          const crown = new THREE.Mesh(new THREE.ConeGeometry(2.2, 4.5, 8), leafMat);
          crown.position.set(tx, 4.8, tz);
          group.add(trunk, crown);
        }
      } else {
        const h = 8 + (((Math.abs(bx * 7 + bz * 13)) % 24));
        const w = 14 + (((Math.abs(bx + bz)) % 6));
        const d = 14 + (((Math.abs(bx * 3 + bz)) % 6));
        const color = palette[Math.abs((bx + bz) / BLOCK_SPACING) % palette.length];
        const bldg = new THREE.Mesh(
          new THREE.BoxGeometry(w, h, d),
          new THREE.MeshStandardMaterial({ color, roughness: 0.7 })
        );
        bldg.position.set(cx, h / 2, cz);
        group.add(bldg);

        // Lit window band
        const winBand = new THREE.Mesh(new THREE.BoxGeometry(w + 0.15, h * 0.6, d + 0.15), windowMat);
        winBand.position.set(cx, h * 0.55, cz);
        winBand.scale.set(0.99, 0.12, 0.99);
        group.add(winBand);
      }

      // Corner streetlamp
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 5, 6), poleMat);
      pole.position.set(bx + 6, 2.5, bz + 6);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 8), lampMat);
      bulb.position.set(bx + 6, 5.1, bz + 6);
      group.add(pole, bulb);
    }
  }

  scene.add(group);
  return group;
}
