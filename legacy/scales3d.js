/* Balanza de la justicia en 3D (Three.js r149, build UMD).
   Si WebGL o la librería no cargan, se queda la ilustración SVG de respaldo. */
(function () {
  var canvas = document.getElementById('scales3d');
  var arch = document.getElementById('arch');
  if (!canvas || !window.THREE) return;
  var T = window.THREE;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var renderer;
  try {
    renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
  } catch (e) { return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  var scene = new T.Scene();
  var camera = new T.PerspectiveCamera(30, 1, 0.1, 100);

  /* ---- colores (paleta burdeos: cristal rosa, metal champán) ---- */
  var PALETTE = {
    glass: 0xF0C4CB, atten: 0xA8404F, metal: 0xE2C9AE, metalEm: 0x4a2a1a, metalEmK: 0.3,
    dark: 0x1A0A0F, chain: 0xF4E9E4, paper: 0xF4E9E4, dust: 0xF3CDD3,
    envBg: 0x0e0407, env: [0xC25A6A, 0xEDE3D2, 0xffffff, 0x7A1828], k1: 0xC25A6A, k2: 0xEDE3D2
  };

  /* ---- entorno de reflejos: un "estudio" con paneles de luz en los colores de marca ---- */
  var pmrem = new T.PMREMGenerator(renderer);
  var env = new T.Scene();
  var envRT = null;
  function panel(hex, k, x, y, z, w, h) {
    var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(hex).multiplyScalar(k), side: T.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m);
  }
  function buildEnv(p) {
    while (env.children.length) {
      var c = env.children.pop(); c.geometry.dispose(); c.material.dispose();
    }
    env.background = new T.Color(p.envBg);
    panel(p.env[0], 4, -6, 2, 4, 5, 8);
    panel(p.env[1], 2.5, 6, 1, 3, 3, 8);
    panel(p.env[2], 5, 0, 8, 2, 10, 3);
    panel(p.env[3], 2, 0, -2, -7, 12, 6);
    panel(p.env[2], 2, 3, 3, 6, 3, 3);
    if (envRT) envRT.dispose();
    envRT = pmrem.fromScene(env, 0.03);
    scene.environment = envRT.texture;
  }

  /* ---- materiales ---- */
  var glass = new T.MeshPhysicalMaterial({
    metalness: 0, roughness: 0.06, transmission: 1, thickness: 0.8, ior: 1.5,
    attenuationColor: new T.Color(), attenuationDistance: 1.6,
    clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.6, side: T.DoubleSide
  });
  var lime = new T.MeshPhysicalMaterial({ metalness: 0.55, roughness: 0.28, envMapIntensity: 0.9, clearcoat: 0.6 });
  var dark = new T.MeshPhysicalMaterial({ metalness: 0.5, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.1 });
  var chainMat = new T.MeshStandardMaterial({ metalness: 1, roughness: 0.3 });
  var paper = new T.MeshStandardMaterial({ roughness: 0.6 });

  function mesh(geo, mat, x, y, z) { var m = new T.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); return m; }
  function rod(a, b, r, mat) {
    var dir = new T.Vector3().subVectors(b, a), len = dir.length();
    var m = new T.Mesh(new T.CylinderGeometry(r, r, len, 8), mat);
    m.position.copy(a).addScaledVector(dir, 0.5);
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir.normalize());
    return m;
  }

  /* ---- modelo ---- */
  var root = new T.Group();
  scene.add(root);

  // base
  root.add(mesh(new T.CylinderGeometry(1.45, 1.7, 0.28, 64), dark, 0, -2.3, 0));
  var baseRing = mesh(new T.TorusGeometry(1.46, 0.025, 12, 96), lime, 0, -2.16, 0);
  baseRing.rotation.x = Math.PI / 2; root.add(baseRing);
  root.add(mesh(new T.CylinderGeometry(0.9, 1.15, 0.3, 64), glass, 0, -2.0, 0));
  // pilar
  root.add(mesh(new T.CylinderGeometry(0.11, 0.15, 3.7, 32), glass, 0, -0.05, 0));
  root.add(mesh(new T.CylinderGeometry(0.045, 0.045, 3.7, 16), lime, 0, -0.05, 0));
  var ring = mesh(new T.TorusGeometry(0.2, 0.05, 16, 48), lime, 0, -0.3, 0); ring.rotation.x = Math.PI / 2; root.add(ring);
  root.add(mesh(new T.SphereGeometry(0.24, 32, 32), lime, 0, 2.02, 0));

  // brazo
  var beam = new T.Group(); beam.position.set(0, 1.72, 0); root.add(beam);
  var bar = mesh(new T.CylinderGeometry(0.06, 0.06, 3.8, 24), lime); bar.rotation.z = Math.PI / 2; beam.add(bar);
  beam.add(mesh(new T.SphereGeometry(0.13, 24, 24), lime, 0, 0, 0));

  // platillos
  var bowlPts = [];
  for (var i = 0; i <= 12; i++) { var t = i / 12; bowlPts.push(new T.Vector2(0.02 + 0.8 * Math.sin(t * Math.PI / 2), -0.3 * Math.cos(t * Math.PI / 2))); }
  var bowlGeo = new T.LatheGeometry(bowlPts, 64);
  var hangers = [];
  function makePan(x, load) {
    var anchor = new T.Group(); anchor.position.set(x, 0, 0); beam.add(anchor);
    anchor.add(mesh(new T.SphereGeometry(0.09, 16, 16), lime));
    var pan = new T.Group(); anchor.add(pan); hangers.push(pan);
    var drop = -1.45, top = new T.Vector3(0, 0, 0);
    for (var k = 0; k < 3; k++) {
      var a = k * Math.PI * 2 / 3 + Math.PI / 6;
      pan.add(rod(top, new T.Vector3(Math.cos(a) * 0.78, drop, Math.sin(a) * 0.78), 0.012, chainMat));
    }
    var bowl = mesh(bowlGeo, glass, 0, drop, 0); pan.add(bowl);
    var rim = mesh(new T.TorusGeometry(0.81, 0.025, 12, 80), lime, 0, drop, 0); rim.rotation.x = Math.PI / 2; pan.add(rim);
    load(pan, drop);
  }
  // izquierda: monedas (pagos accesibles)
  makePan(-1.85, function (pan, y) {
    for (var c = 0; c < 4; c++) {
      var coin = mesh(new T.CylinderGeometry(0.26, 0.26, 0.06, 40), lime, (c % 2) * 0.05 - 0.02, y - 0.1 + c * 0.075, 0);
      coin.rotation.y = c; pan.add(coin);
    }
  });
  // derecha: expediente (el caso)
  makePan(1.85, function (pan, y) {
    var doc = mesh(new T.BoxGeometry(0.7, 0.07, 0.5), paper, 0, y - 0.08, 0); doc.rotation.y = 0.4; pan.add(doc);
    var cover = mesh(new T.BoxGeometry(0.72, 0.04, 0.52), dark, 0, y - 0.03, 0); cover.rotation.y = 0.4; pan.add(cover);
    var seal = mesh(new T.CylinderGeometry(0.09, 0.09, 0.03, 24), lime, 0.12, y, 0.05); pan.add(seal);
  });

  /* ---- partículas ---- */
  var N = 140, pos = new Float32Array(N * 3);
  for (var p = 0; p < N; p++) {
    var rr = 2.2 + Math.random() * 1.6, th = Math.random() * Math.PI * 2;
    pos[p * 3] = Math.cos(th) * rr; pos[p * 3 + 1] = (Math.random() - 0.4) * 5; pos[p * 3 + 2] = Math.sin(th) * rr;
  }
  var pGeo = new T.BufferGeometry(); pGeo.setAttribute('position', new T.BufferAttribute(pos, 3));
  var dust = new T.Points(pGeo, new T.PointsMaterial({ size: 0.035, transparent: true, opacity: 0.75, depthWrite: false }));
  scene.add(dust);

  /* ---- luces de apoyo ---- */
  scene.add(new T.AmbientLight(0xffffff, 0.25));
  var kCyan = new T.PointLight(0xffffff, 18, 12); kCyan.position.set(-3, 2, 3); scene.add(kCyan);
  var kLime = new T.PointLight(0xffffff, 10, 12); kLime.position.set(3, -1, 2.5); scene.add(kLime);

  /* ---- aplicar paleta ---- */
  function applyPalette(p) {
    glass.color.setHex(p.glass); glass.attenuationColor.setHex(p.atten);
    lime.color.setHex(p.metal); lime.emissive.setHex(p.metalEm); lime.emissiveIntensity = p.metalEmK;
    dark.color.setHex(p.dark); chainMat.color.setHex(p.chain); paper.color.setHex(p.paper);
    dust.material.color.setHex(p.dust);
    kCyan.color.setHex(p.k1); kLime.color.setHex(p.k2);
    buildEnv(p);
  }
  applyPalette(PALETTE);

  /* ---- tamaño: encuadra el modelo en el arco ---- */
  var halfFov = T.MathUtils.degToRad(camera.fov / 2);
  function resize() {
    var w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    var needH = Math.max(5.0, 5.0 / camera.aspect);
    var z = needH / 2 / Math.tan(halfFov);
    camera.position.set(0, 0.35, z);
    camera.lookAt(0, -0.05, 0);
    camera.updateProjectionMatrix();
  }
  if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas); else addEventListener('resize', resize);
  resize();

  /* ---- interacción ---- */
  var mx = 0, my = 0, cx = 0, cy = 0;
  arch.addEventListener('pointermove', function (e) {
    var r = arch.getBoundingClientRect();
    mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    my = ((e.clientY - r.top) / r.height - 0.5) * 2;
  });
  arch.addEventListener('pointerleave', function () { mx = 0; my = 0; });

  var visible = true;
  if (window.IntersectionObserver) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(arch);

  var clock = new T.Clock();
  function frame() {
    var t = clock.getElapsedTime();
    cx += (mx - cx) * 0.05; cy += (my - cy) * 0.05;
    var tilt = reduce ? -0.08 : Math.sin(t * 0.9) * 0.11 + cx * 0.1;
    beam.rotation.z = tilt;
    hangers.forEach(function (h) { h.rotation.z = -tilt; });
    root.rotation.y = (reduce ? 0.5 : t * 0.22) + cx * 0.5;
    root.rotation.x = cy * 0.12;
    root.position.y = reduce ? 0 : Math.sin(t * 1.2) * 0.05;
    dust.rotation.y = t * 0.05;
    renderer.render(scene, camera);
  }
  function loop() {
    requestAnimationFrame(loop);
    if (visible && !document.hidden) frame();
  }

  try { frame(); } catch (e) { return; }
  arch.classList.add('is-3d');
  if (!reduce) loop();
})();
