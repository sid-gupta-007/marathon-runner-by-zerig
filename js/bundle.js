(() => {
  // js/traffic.js
  var THREE = globalThis.THREE;

  // js/main.js
  var THREE2 = globalThis.THREE;
  var scene = new THREE2.Scene;
  var camera = new THREE2.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  var renderer = new THREE2.WebGLRenderer({ canvas: document.getElementById("three-canvas") });
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);
  var hemisphereLight = new THREE2.HemisphereLight(16777215, 4473924);
  scene.add(hemisphereLight);
  var directionalLight = new THREE2.DirectionalLight(16777215);
  directionalLight.position.set(1, 1, 1).normalize();
  scene.add(directionalLight);
  var crowdManager = new CrowdManager(scene);
  var runner = buildRunner();
  var movementState = createMovementState();
  var hud = new HUD(() => {});
  var globeMap = new GlobeMap((district) => {});
  function animate(time) {
    requestAnimationFrame(animate);
    const dt = time - lastTime;
    lastTime = time;
    const input = parseInput(keys);
    step(movementState, input, groundFn, dt, DEFAULT_PHYSICS_CONFIG);
    animateRunner(runner, dt, speed, steering);
    renderer.render(scene, camera);
  }
  var lastTime = performance.now();
  animate(lastTime);
})();
