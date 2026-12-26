(() => {
  // js/city.js
  var THREE = globalThis.THREE;
  var DISTRICTS = [
    { name: "Downtown", lat: 40.7128, lng: -74.006, skyColor: 8900331, fogColor: 9684477, roadColor: 2565930 },
    { name: "Midtown Park", lat: 40.7484, lng: -73.9857, skyColor: 12248829, fogColor: 11006928, roadColor: 3359061 },
    { name: "Harborfront", lat: 40.7033, lng: -74.0123, skyColor: 8246268, fogColor: 13358561, roadColor: 1976635 },
    { name: "Old Town", lat: 40.7142, lng: -74.006, skyColor: 16639626, fogColor: 16701354, roadColor: 4472892 },
    { name: "Stadium District", lat: 40.75, lng: -73.99, skyColor: 12891645, fogColor: 14538494, roadColor: 2042167 }
  ];
  var BLOCK_SPACING = 36;
  var ROAD_HALF_WIDTH = 5;
  function getRoadInfo(x, z) {
    const modX = Math.abs((x % BLOCK_SPACING + BLOCK_SPACING) % BLOCK_SPACING);
    const modZ = Math.abs((z % BLOCK_SPACING + BLOCK_SPACING) % BLOCK_SPACING);
    const distX = Math.min(modX, BLOCK_SPACING - modX);
    const distZ = Math.min(modZ, BLOCK_SPACING - modZ);
    const distToRoad = Math.min(distX, distZ);
    return { onRoad: distToRoad <= ROAD_HALF_WIDTH, distToRoad };
  }
  function getGroundHeight(x, z) {
    const { onRoad } = getRoadInfo(x, z);
    if (onRoad)
      return 0;
    return 0.05;
  }
  function buildCity(scene, district = DISTRICTS[0]) {
    const group = new THREE.Group;
    group.name = "CityGroup";
    const skyColor = district?.skyColor || 8900331;
    const fogColor = district?.fogColor || 9684477;
    const roadColor = district?.roadColor || 2565930;
    scene.background = new THREE.Color(skyColor);
    scene.fog = new THREE.FogExp2(fogColor, 0.0045);
    const groundGeo = new THREE.PlaneGeometry(420, 420);
    groundGeo.rotateX(-Math.PI / 2);
    const groundMat = new THREE.MeshStandardMaterial({ color: 4937059, roughness: 0.9 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.position.y = -0.02;
    group.add(ground);
    const roadMat = new THREE.MeshStandardMaterial({ color: roadColor, roughness: 0.8 });
    const stripeMat = new THREE.MeshBasicMaterial({ color: 16436245 });
    for (let offset = -144;offset <= 144; offset += BLOCK_SPACING) {
      const roadZ = new THREE.Mesh(new THREE.PlaneGeometry(400, ROAD_HALF_WIDTH * 2), roadMat);
      roadZ.rotation.x = -Math.PI / 2;
      roadZ.position.set(0, 0.01, offset);
      group.add(roadZ);
      const roadX = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_HALF_WIDTH * 2, 400), roadMat);
      roadX.rotation.x = -Math.PI / 2;
      roadX.position.set(offset, 0.015, 0);
      group.add(roadX);
      for (let s = -180;s <= 180; s += 10) {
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
    const palette = [9741240, 13358561, 14870768, 16557477, 16628340, 9684477, 10859772];
    const windowMat = new THREE.MeshBasicMaterial({ color: 16707722 });
    const trunkMat = new THREE.MeshStandardMaterial({ color: 7877903 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 1483594 });
    const poleMat = new THREE.MeshStandardMaterial({ color: 1976635 });
    const lampMat = new THREE.MeshBasicMaterial({ color: 16710083 });
    for (let bx = -108;bx <= 108; bx += BLOCK_SPACING) {
      for (let bz = -108;bz <= 108; bz += BLOCK_SPACING) {
        const cx = bx + BLOCK_SPACING / 2;
        const cz = bz + BLOCK_SPACING / 2;
        if ((Math.abs(bx + bz) / BLOCK_SPACING | 0) % 4 === 0) {
          const park = new THREE.Mesh(new THREE.PlaneGeometry(22, 22), new THREE.MeshStandardMaterial({ color: 2278750, roughness: 0.9 }));
          park.rotation.x = -Math.PI / 2;
          park.position.set(cx, 0.03, cz);
          group.add(park);
          for (let t = 0;t < 4; t++) {
            const tx = cx + (t % 2 === 0 ? -6 : 6);
            const tz = cz + (t < 2 ? -6 : 6);
            const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 3, 8), trunkMat);
            trunk.position.set(tx, 1.5, tz);
            const crown = new THREE.Mesh(new THREE.ConeGeometry(2.2, 4.5, 8), leafMat);
            crown.position.set(tx, 4.8, tz);
            group.add(trunk, crown);
          }
        } else {
          const h = 8 + Math.abs(bx * 7 + bz * 13) % 24;
          const w = 14 + Math.abs(bx + bz) % 6;
          const d = 14 + Math.abs(bx * 3 + bz) % 6;
          const color = palette[Math.abs((bx + bz) / BLOCK_SPACING) % palette.length];
          const bldg = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color, roughness: 0.7 }));
          bldg.position.set(cx, h / 2, cz);
          group.add(bldg);
          const winBand = new THREE.Mesh(new THREE.BoxGeometry(w + 0.15, h * 0.6, d + 0.15), windowMat);
          winBand.position.set(cx, h * 0.55, cz);
          winBand.scale.set(0.99, 0.12, 0.99);
          group.add(winBand);
        }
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

  // js/traffic.js
  var THREE2 = globalThis.THREE;

  class TrafficManager {
    constructor(scene) {
      this.scene = scene;
      this.vehicles = [];
      this.vehicleTypes = ["car", "taxi", "bus"];
      this.spawnVehicles();
    }
    spawnVehicles() {
      const vehicleCount = 12;
      for (let i = 0;i < vehicleCount; i++) {
        const vehicleType = this.vehicleTypes[Math.floor(Math.random() * this.vehicleTypes.length)];
        const vehicle = this.createVehicle(vehicleType);
        this.scene.add(vehicle);
        this.vehicles.push(vehicle);
      }
    }
    createVehicle(type) {
      const vehicle = new THREE2.Object3D;
      const bodyGeometry = new THREE2.BoxGeometry(2, 1, 4);
      const bodyMaterial = new THREE2.MeshBasicMaterial({ color: 65280 });
      const body = new THREE2.Mesh(bodyGeometry, bodyMaterial);
      vehicle.add(body);
      const cabinGeometry = new THREE2.BoxGeometry(1, 1, 2);
      const cabinMaterial = new THREE2.MeshBasicMaterial({ color: 16711680 });
      const cabin = new THREE2.Mesh(cabinGeometry, cabinMaterial);
      cabin.position.set(0, 1, 0);
      vehicle.add(cabin);
      const wheelGeometry = new THREE2.CylinderGeometry(0.5, 0.5, 1);
      const wheelMaterial = new THREE2.MeshBasicMaterial({ color: 0 });
      const frontLeftWheel = new THREE2.Mesh(wheelGeometry, wheelMaterial);
      frontLeftWheel.position.set(-1, -0.5, 2);
      vehicle.add(frontLeftWheel);
      const frontRightWheel = new THREE2.Mesh(wheelGeometry, wheelMaterial);
      frontRightWheel.position.set(1, -0.5, 2);
      vehicle.add(frontRightWheel);
      const rearLeftWheel = new THREE2.Mesh(wheelGeometry, wheelMaterial);
      rearLeftWheel.position.set(-1, -0.5, -2);
      vehicle.add(rearLeftWheel);
      const rearRightWheel = new THREE2.Mesh(wheelGeometry, wheelMaterial);
      rearRightWheel.position.set(1, -0.5, -2);
      vehicle.add(rearRightWheel);
      const headlightGeometry = new THREE2.SphereGeometry(0.2, 16, 16);
      const headlightMaterial = new THREE2.MeshBasicMaterial({ color: 16777215 });
      const frontHeadlight = new THREE2.Mesh(headlightGeometry, headlightMaterial);
      frontHeadlight.position.set(1.5, 0.5, 2);
      vehicle.add(frontHeadlight);
      const rearHeadlight = new THREE2.Mesh(headlightGeometry, headlightMaterial);
      rearHeadlight.position.set(-1.5, 0.5, -2);
      vehicle.add(rearHeadlight);
      return vehicle;
    }
    update(dt) {
      this.vehicles.forEach((vehicle) => {
        vehicle.position.x += dt * 0.1;
        if (vehicle.position.x > 50) {
          vehicle.position.x = -50;
        }
      });
    }
  }

  // js/crowd.js
  var THREE3 = globalThis.THREE;

  class CrowdManager {
    constructor(scene) {
      this.scene = scene;
      this.npcRunners = [];
      this.pedestrians = [];
      this.initCrowd();
    }
    initCrowd() {
      for (let i = 0;i < 25; i++) {
        const runner = this.createNPCRunner();
        this.scene.add(runner);
        this.npcRunners.push(runner);
      }
      for (let i = 0;i < 10; i++) {
        const pedestrian = this.createPedestrian();
        this.scene.add(pedestrian);
        this.pedestrians.push(pedestrian);
      }
    }
    createNPCRunner() {
      const geometry = new THREE3.BoxGeometry(1, 2, 0.5);
      const material = new THREE3.MeshBasicMaterial({ color: 65280 });
      const runner = new THREE3.Mesh(geometry, material);
      runner.position.set(Math.random() * 100 - 50, 0, Math.random() * 100 - 50);
      return runner;
    }
    createPedestrian() {
      const geometry = new THREE3.BoxGeometry(0.5, 1, 0.5);
      const material = new THREE3.MeshBasicMaterial({ color: 16711680 });
      const pedestrian = new THREE3.Mesh(geometry, material);
      pedestrian.position.set(Math.random() * 100 - 50, 0, Math.random() * 100 - 50);
      return pedestrian;
    }
    update(dt) {
      this.npcRunners.forEach((runner) => {
        runner.position.x += dt * 0.1;
        if (runner.position.x > 50) {
          runner.position.x = -50;
        }
      });
      this.pedestrians.forEach((pedestrian) => {
        pedestrian.position.z += dt * 0.05;
        if (pedestrian.position.z > 50) {
          pedestrian.position.z = -50;
        }
      });
    }
  }

  // js/runner.js
  var THREE4 = globalThis.THREE;
  function buildRunner() {
    const group = new THREE4.Group;
    const headGeometry = new THREE4.SphereGeometry(0.5, 32, 32);
    const headMaterial = new THREE4.MeshBasicMaterial({ color: 8947848 });
    const head = new THREE4.Mesh(headGeometry, headMaterial);
    head.position.set(0, 1.5, 0);
    group.add(head);
    const capGeometry = new THREE4.CylinderGeometry(0.6, 0.6, 0.1, 32);
    const capMaterial = new THREE4.MeshBasicMaterial({ color: 16777215 });
    const cap = new THREE4.Mesh(capGeometry, capMaterial);
    cap.position.set(0, 1.7, 0);
    group.add(cap);
    const jerseyGeometry = new THREE4.BoxGeometry(1, 1, 0.1);
    const jerseyMaterial = new THREE4.MeshBasicMaterial({ color: 16711680 });
    const jersey = new THREE4.Mesh(jerseyGeometry, jerseyMaterial);
    jersey.position.set(0, 1, 0);
    group.add(jersey);
    const bibGeometry = new THREE4.PlaneGeometry(0.5, 0.3);
    const bibMaterial = new THREE4.MeshBasicMaterial({ color: 16776960 });
    const bib = new THREE4.Mesh(bibGeometry, bibMaterial);
    bib.position.set(0.5, 1.1, 0);
    group.add(bib);
    const shortsGeometry = new THREE4.BoxGeometry(0.8, 0.1, 0.4);
    const shortsMaterial = new THREE4.MeshBasicMaterial({ color: 255 });
    const shorts = new THREE4.Mesh(shortsGeometry, shortsMaterial);
    shorts.position.set(0, 0.5, 0);
    group.add(shorts);
    const leftArmGeometry = new THREE4.BoxGeometry(0.1, 1, 0.1);
    const leftArmMaterial = new THREE4.MeshBasicMaterial({ color: 8947848 });
    const leftArm = new THREE4.Mesh(leftArmGeometry, leftArmMaterial);
    leftArm.position.set(-0.5, 1, 0);
    group.add(leftArm);
    const rightArmGeometry = new THREE4.BoxGeometry(0.1, 1, 0.1);
    const rightArmMaterial = new THREE4.MeshBasicMaterial({ color: 8947848 });
    const rightArm = new THREE4.Mesh(rightArmGeometry, rightArmMaterial);
    rightArm.position.set(0.5, 1, 0);
    group.add(rightArm);
    const leftLegGeometry = new THREE4.BoxGeometry(0.1, 1, 0.1);
    const leftLegMaterial = new THREE4.MeshBasicMaterial({ color: 8947848 });
    const leftLeg = new THREE4.Mesh(leftLegGeometry, leftLegMaterial);
    leftLeg.position.set(-0.2, 0.5, 0);
    group.add(leftLeg);
    const rightLegGeometry = new THREE4.BoxGeometry(0.1, 1, 0.1);
    const rightLegMaterial = new THREE4.MeshBasicMaterial({ color: 8947848 });
    const rightLeg = new THREE4.Mesh(rightLegGeometry, rightLegMaterial);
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
    userData.leftArm.rotation.z = Math.sin(Date.now() * 0.05 * speed) * 0.5;
    userData.rightArm.rotation.z = -Math.sin(Date.now() * 0.05 * speed) * 0.5;
    group.rotation.y += steering * dt * 0.01;
  }

  // js/movement.js
  var DEFAULT_PHYSICS_CONFIG = {
    maxSpeed: 18,
    acceleration: 12,
    braking: 16,
    friction: 6,
    turnSpeed: 2.8,
    gravity: 9.81,
    jumpForce: 6.5,
    elevationSpeed: 6
  };
  function createMovementState() {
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
      grounded: true
    };
  }
  function parseInput(keys = {}) {
    const has = (arr, objKeys) => Array.isArray(keys) ? arr.some((k) => keys.includes(k)) : objKeys.some((k) => !!keys[k]);
    return {
      forward: has(["KeyW", "w", "W", "ArrowUp"], ["w", "W", "KeyW", "ArrowUp"]),
      backward: has(["KeyS", "s", "S", "ArrowDown"], ["s", "S", "KeyS", "ArrowDown"]),
      left: has(["KeyA", "a", "A", "ArrowLeft"], ["a", "A", "KeyA", "ArrowLeft"]),
      right: has(["KeyD", "d", "D", "ArrowRight"], ["d", "D", "KeyD", "ArrowRight"]),
      jump: has(["Space", " "], ["space", "Space", " "]),
      ascend: has(["KeyE", "e", "E"], ["e", "E", "KeyE"]),
      descend: has(["KeyQ", "q", "Q"], ["q", "Q", "KeyQ"])
    };
  }
  function step(state, input = {}, groundFn = null, dt = 0.016, config = DEFAULT_PHYSICS_CONFIG) {
    const cfg = { ...DEFAULT_PHYSICS_CONFIG, ...config || {} };
    const st = { ...state };
    const safeDt = Math.min(Math.max(dt || 0.016, 0.001), 0.1);
    let turn = 0;
    if (input.left)
      turn += 1;
    if (input.right)
      turn -= 1;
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
    const groundY = typeof groundFn === "function" ? groundFn(st.x, st.z) ?? 0 : 0;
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

  // js/hud.js
  class HUD {
    constructor(onGlobeClick) {
      this.onGlobeClick = onGlobeClick;
      this.hudElement = document.createElement("div");
      this.hudElement.id = "game-hud";
      this.hudElement.style.position = "absolute";
      this.hudElement.style.top = "10px";
      this.hudElement.style.left = "10px";
      this.hudElement.style.backgroundColor = "rgba(0, 0, 0, 0.5)";
      this.hudElement.style.color = "#fff";
      this.hudElement.style.padding = "10px";
      this.hudElement.style.borderRadius = "5px";
      this.hudElement.style.zIndex = "1000";
      this.hudElement.innerHTML = `
      <div>X: <span id='x-coord'>0</span></div>
      <div>Y: <span id='y-coord'>0</span></div>
      <div>Z: <span id='z-coord'>0</span></div>
      <div>Speed: <span id='speed'>0</span> km/h</div>
      <div>Distance: <span id='distance'>0</span> m</div>
      <div>District: <span id='district'>Unknown</span></div>
      <div>Controls Legend: WASD/Arrows Move · Space Jump · E/Q Glide · G Map</div>
      <button id='btn-toggle-globe'>\uD83C\uDF10 Globe Map (G)</button>
    `;
      document.body.appendChild(this.hudElement);
      const globeBtn = this.hudElement.querySelector("#btn-toggle-globe");
      if (globeBtn) {
        globeBtn.addEventListener("click", () => {
          if (this.onGlobeClick)
            this.onGlobeClick();
        });
      }
    }
    updateHUD({ x, y, z, speed, distance, district }) {
      document.getElementById("x-coord").textContent = x.toFixed(2);
      document.getElementById("y-coord").textContent = y.toFixed(2);
      document.getElementById("z-coord").textContent = z.toFixed(2);
      document.getElementById("speed").textContent = speed.toFixed(2);
      document.getElementById("distance").textContent = distance.toFixed(2);
      document.getElementById("district").textContent = district;
    }
  }

  // js/globe.js
  function convertWorldToGlobe(x, y, z) {
    const lat = Math.max(-90, Math.min(90, z * 0.05));
    const lng = Math.max(-180, Math.min(180, x * 0.05));
    return { lat, lng };
  }

  class GlobeMap {
    constructor(onSelectDistrict) {
      this.onSelectDistrict = onSelectDistrict;
      this.isOpen = false;
      this.map = null;
      this.runnerMarker = null;
      const globeModal = document.createElement("div");
      globeModal.id = "globe-modal";
      globeModal.style.position = "fixed";
      globeModal.style.inset = "0";
      globeModal.style.background = "rgba(0,0,0,0.85)";
      globeModal.style.zIndex = "1100";
      globeModal.style.display = "none";
      globeModal.style.flexDirection = "column";
      const headerBar = document.createElement("div");
      headerBar.style.display = "flex";
      headerBar.style.justifyContent = "space-between";
      headerBar.style.alignItems = "center";
      headerBar.style.padding = "10px";
      headerBar.style.backgroundColor = "#333";
      headerBar.style.color = "#fff";
      const closeButton = document.createElement("button");
      closeButton.textContent = "Close";
      closeButton.style.cursor = "pointer";
      closeButton.onclick = () => this.toggle(false);
      headerBar.appendChild(closeButton);
      globeModal.appendChild(headerBar);
      const leafletMapContainer = document.createElement("div");
      leafletMapContainer.id = "leaflet-map-container";
      leafletMapContainer.style.flex = "1";
      leafletMapContainer.style.width = "100%";
      leafletMapContainer.style.height = "100%";
      globeModal.appendChild(leafletMapContainer);
      document.body.appendChild(globeModal);
    }
    toggle(show) {
      this.isOpen = show !== undefined ? show : !this.isOpen;
      const globeModal = document.getElementById("globe-modal");
      globeModal.style.display = this.isOpen ? "flex" : "none";
      if (this.isOpen && !this.map) {
        this.map = L.map("leaflet-map-container").setView([0, 0], 2);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(this.map);
        this.runnerMarker = L.marker([0, 0]).addTo(this.map);
        DISTRICTS.forEach((district) => {
          const marker = L.marker([district.lat, district.lng]).addTo(this.map);
          marker.on("click", () => {
            this.onSelectDistrict(district);
            this.toggle(false);
          });
        });
        setTimeout(() => this.map && this.map.invalidateSize(), 50);
      }
    }
    updateMarker(lat, lng) {
      if (this.runnerMarker) {
        this.runnerMarker.setLatLng([lat, lng]);
      }
    }
  }

  // js/main.js
  var THREE5 = globalThis.THREE;
  var renderer = new THREE5.WebGLRenderer({ canvas: document.getElementById("three-canvas") });
  renderer.setSize(window.innerWidth, window.innerHeight);
  var scene = new THREE5.Scene;
  var camera = new THREE5.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 5;
  var hemisphereLight = new THREE5.HemisphereLight(4473924, 1118481, 0.5);
  scene.add(hemisphereLight);
  var directionalLight = new THREE5.DirectionalLight(16777215, 0.5);
  directionalLight.position.set(1, 1, 1).normalize();
  scene.add(directionalLight);
  var activeDistrict = DISTRICTS[0];
  var cityGroup = buildCity(scene, activeDistrict);
  var traffic = new TrafficManager(scene);
  var crowd = new CrowdManager(scene);
  var runner = buildRunner();
  scene.add(runner);
  var state = createMovementState();
  var globeMap = new GlobeMap((d) => {
    activeDistrict = d;
    scene.remove(cityGroup);
    cityGroup = buildCity(scene, d);
    state.x = 0;
    state.z = 0;
    state.y = getGroundHeight(0, 0);
  });
  var hud = new HUD(() => globeMap.toggle());
  var keys = {};
  window.addEventListener("keydown", (e) => {
    keys[e.key] = true;
    keys[e.code] = true;
    if (e.key === "g" || e.key === "G") {
      globeMap.toggle();
    }
  });
  window.addEventListener("keyup", (e) => {
    keys[e.key] = false;
    keys[e.code] = false;
  });
  var cameraYawOffset = 0;
  var cameraPitchOffset = 0;
  window.addEventListener("mousedown", () => {
    const onMouseMove = (e) => {
      cameraYawOffset += e.movementX * 0.01;
      cameraPitchOffset += e.movementY * 0.01;
    };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", () => {
      window.removeEventListener("mousemove", onMouseMove);
    }, { once: true });
  });
  window.addEventListener("resize", () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  });
  var lastTime = performance.now();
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
    camera.position.lerp(new THREE5.Vector3(camX, camY, camZ), Math.min(dt * 8, 1));
    camera.lookAt(state.x, state.y + 1.2, state.z);
    hud.updateHUD({
      x: state.x,
      y: state.y,
      z: state.z,
      speed: Math.abs(state.speed) * 3.6,
      distance: state.distance || 0,
      district: activeDistrict.name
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
})();
