(() => {
  // js/city.js
  var THREE = globalThis.THREE;
  var DISTRICTS = [
    { name: "Downtown", lat: 40.7128, lng: -74.006, skyColor: 8900331, fogColor: 10526880, roadColor: 3355443 },
    { name: "Midtown Park", lat: 40.7484, lng: -73.9857, skyColor: 8900331, fogColor: 10526880, roadColor: 3355443 },
    { name: "Harborfront", lat: 40.7033, lng: -74.0123, skyColor: 8900331, fogColor: 10526880, roadColor: 3355443 },
    { name: "Old Town", lat: 40.7142, lng: -74.006, skyColor: 8900331, fogColor: 10526880, roadColor: 3355443 },
    { name: "Stadium District", lat: 40.75, lng: -73.99, skyColor: 8900331, fogColor: 10526880, roadColor: 3355443 }
  ];
  function getGroundHeight(x, z) {}
  function buildCity(scene, district) {}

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
  var DEFAULT_PHYSICS_CONFIG = { maxSpeed: 18, acceleration: 12, braking: 16, friction: 6, turnSpeed: 2.8, gravity: 9.81, jumpForce: 6.5, elevationSpeed: 6 };
  function createMovementState() {
    return { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, heading: 0, roll: 0, speed: 0, distance: 0, grounded: true };
  }
  function parseInput(keys = {}) {
    const forward = Array.isArray(keys) ? keys.includes("KeyW") || keys.includes("w") : !!keys.w || !!keys.W || !!keys.KeyW || !!keys.ArrowUp;
    const backward = Array.isArray(keys) ? keys.includes("KeyS") || keys.includes("s") : !!keys.s || !!keys.S || !!keys.KeyS || !!keys.ArrowDown;
    const left = Array.isArray(keys) ? keys.includes("KeyA") || keys.includes("a") : !!keys.a || !!keys.A || !!keys.KeyA || !!keys.ArrowLeft;
    const right = Array.isArray(keys) ? keys.includes("KeyD") || keys.includes("d") : !!keys.d || !!keys.D || !!keys.KeyD || !!keys.ArrowRight;
    const jump = Array.isArray(keys) ? keys.includes("Space") || keys.includes(" ") : !!keys.space || !!keys.Space;
    const ascend = Array.isArray(keys) ? keys.includes("KeyE") || keys.includes("e") : !!keys.e || !!keys.E || !!keys.KeyE;
    const descend = Array.isArray(keys) ? keys.includes("KeyQ") || keys.includes("q") : !!keys.q || !!keys.Q || !!keys.KeyQ;
    return { forward, backward, left, right, jump, ascend, descend };
  }
  function step(state, input, groundFn = null, dt = 0.016, config = DEFAULT_PHYSICS_CONFIG) {}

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
      <div>Controls Legend:</div>
      <button onclick='if (this.onGlobeClick) this.onGlobeClick();'>\uD83C\uDF10 Globe Map (G)</button>
    `;
      document.body.appendChild(this.hudElement);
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
      globeModal.style.zIndex = "1000";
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
      this.isOpen = show;
      const globeModal = document.getElementById("globe-modal");
      globeModal.style.display = show ? "flex" : "none";
      if (show && !this.map) {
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
  var traffic = new TrafficManager;
  var crowd = new CrowdManager;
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
    animateRunner(runner);
    traffic.update(dt);
    crowd.update(dt);
    camera.lookAt(state.x, state.y + 1.2, state.z);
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
