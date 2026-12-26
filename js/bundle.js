(() => {
  // js/city.js
  var THREE = globalThis.THREE;
  function buildCity(scene, district) {}

  // js/traffic.js
  var THREE2 = globalThis.THREE;

  class TrafficManager {
    constructor(scene) {
      this.scene = scene;
      this.vehicles = [];
    }
    update(dt) {}
  }

  // js/crowd.js
  var THREE3 = globalThis.THREE;

  class CrowdManager {
    constructor(scene) {
      this.scene = scene;
      this.npcs = [];
      this.pedestrians = [];
    }
    update(dt) {}
  }

  // js/runner.js
  var THREE4 = globalThis.THREE;
  function buildRunner() {}

  // js/movement.js
  var THREE5 = globalThis.THREE;
  function createMovementState() {}

  // js/hud.js
  var THREE6 = globalThis.THREE;

  class HUD {
    constructor(onGlobeClick) {
      this.onGlobeClick = onGlobeClick;
    }
    updateHUD({ x, y, z, speed, distance, district }) {}
  }

  // js/globe.js
  var THREE7 = globalThis.THREE;
  class GlobeMap {
    constructor(onSelectDistrict) {}
  }

  // js/main.js
  var scene = new Scene;
  buildCity(scene, DISTRICTS[0]);
  var traffic = new TrafficManager(scene);
  var crowd = new CrowdManager(scene);
  buildRunner(scene);
  var movementState = createMovementState();
  var hud = new HUD(() => globeMap.toggle());
  var globeMap = new GlobeMap;
  document.addEventListener("keydown", (event) => {});
  document.addEventListener("mousemove", (event) => {});
  function update() {
    const dt = calculateDeltaTime();
    traffic.update(dt);
    crowd.update(dt);
    hud.updateHUD();
    globeMap.updateMarker();
    renderer.render(scene);
  }
  requestAnimationFrame(update);
  window.addEventListener("resize", () => {});
})();
