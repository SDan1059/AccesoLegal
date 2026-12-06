/* Balanza de la justicia en 3D con Three.js.
   createScalesScene(canvas, contenedor) arma la escena y devuelve { dispose },
   o null si el navegador no puede con WebGL. */
import * as THREE from 'three';

/* Paleta burdeos: cristal rosa, metal champán */
const PALETTE = {
  glass: 0xf0c4cb, atten: 0xa8404f, metal: 0xe2c9ae, metalEm: 0x4a2a1a, metalEmK: 0.3,
  dark: 0x1a0a0f, chain: 0xf4e9e4, paper: 0xf4e9e4, dust: 0xf3cdd3,
  envBg: 0x0e0407, env: [0xc25a6a, 0xede3d2, 0xffffff, 0x7a1828], k1: 0xc25a6a, k2: 0xede3d2,
};

export function createScalesScene(canvas, container, { reduce = false } = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    return null;
  }
  const p = PALETTE;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);

  /* ---- entorno de reflejos: un "estudio" con paneles de luz en los colores de marca ---- */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = new THREE.Scene();
  env.background = new THREE.Color(p.envBg);
  const panel = (hex, k, x, y, z, w, h) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), side: THREE.DoubleSide }),
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    env.add(m);
  };
  panel(p.env[0], 4, -6, 2, 4, 5, 8);
  panel(p.env[1], 2.5, 6, 1, 3, 3, 8);
  panel(p.env[2], 5, 0, 8, 2, 10, 3);
  panel(p.env[3], 2, 0, -2, -7, 12, 6);
  panel(p.env[2], 2, 3, 3, 6, 3, 3);
  const envRT = pmrem.fromScene(env, 0.03);
  scene.environment = envRT.texture;

  /* ---- materiales ---- */
  const glass = new THREE.MeshPhysicalMaterial({
    color: p.glass, metalness: 0, roughness: 0.06, transmission: 1, thickness: 0.8, ior: 1.5,
    attenuationColor: new THREE.Color(p.atten), attenuationDistance: 1.6,
    clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.6, side: THREE.DoubleSide,
  });
  const metal = new THREE.MeshPhysicalMaterial({
    color: p.metal, metalness: 0.55, roughness: 0.28, envMapIntensity: 0.9, clearcoat: 0.6,
    emissive: p.metalEm, emissiveIntensity: p.metalEmK,
  });
  const dark = new THREE.MeshPhysicalMaterial({ color: p.dark, metalness: 0.5, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.1 });
  const chainMat = new THREE.MeshStandardMaterial({ color: p.chain, metalness: 1, roughness: 0.3 });
  const paper = new THREE.MeshStandardMaterial({ color: p.paper, roughness: 0.6 });

  const mesh = (geo, mat, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    return m;
  };
  const rod = (a, b, r, mat) => {
    const dir = new THREE.Vector3().subVectors(b, a);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, dir.length(), 8), mat);
    m.position.copy(a).addScaledVector(dir, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    return m;
  };

  /* ---- modelo ---- */
  const root = new THREE.Group();
  scene.add(root);

  // base
  root.add(mesh(new THREE.CylinderGeometry(1.45, 1.7, 0.28, 64), dark, 0, -2.3, 0));
  const baseRing = mesh(new THREE.TorusGeometry(1.46, 0.025, 12, 96), metal, 0, -2.16, 0);
  baseRing.rotation.x = Math.PI / 2;
  root.add(baseRing);
  root.add(mesh(new THREE.CylinderGeometry(0.9, 1.15, 0.3, 64), glass, 0, -2.0, 0));
  // pilar
  root.add(mesh(new THREE.CylinderGeometry(0.11, 0.15, 3.7, 32), glass, 0, -0.05, 0));
  root.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 3.7, 16), metal, 0, -0.05, 0));
  const ring = mesh(new THREE.TorusGeometry(0.2, 0.05, 16, 48), metal, 0, -0.3, 0);
  ring.rotation.x = Math.PI / 2;
  root.add(ring);
  root.add(mesh(new THREE.SphereGeometry(0.24, 32, 32), metal, 0, 2.02, 0));

  // brazo
  const beam = new THREE.Group();
  beam.position.set(0, 1.72, 0);
  root.add(beam);
  const bar = mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.8, 24), metal);
  bar.rotation.z = Math.PI / 2;
  beam.add(bar);
  beam.add(mesh(new THREE.SphereGeometry(0.13, 24, 24), metal));

  // platillos
  const bowlPts = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    bowlPts.push(new THREE.Vector2(0.02 + 0.8 * Math.sin((t * Math.PI) / 2), -0.3 * Math.cos((t * Math.PI) / 2)));
  }
  const bowlGeo = new THREE.LatheGeometry(bowlPts, 64);
  const hangers = [];
  const makePan = (x, load) => {
    const anchor = new THREE.Group();
    anchor.position.set(x, 0, 0);
    beam.add(anchor);
    anchor.add(mesh(new THREE.SphereGeometry(0.09, 16, 16), metal));
    const pan = new THREE.Group();
    anchor.add(pan);
    hangers.push(pan);
    const drop = -1.45;
    const top = new THREE.Vector3(0, 0, 0);
    for (let k = 0; k < 3; k++) {
      const a = (k * Math.PI * 2) / 3 + Math.PI / 6;
      pan.add(rod(top, new THREE.Vector3(Math.cos(a) * 0.78, drop, Math.sin(a) * 0.78), 0.012, chainMat));
    }
    pan.add(mesh(bowlGeo, glass, 0, drop, 0));
    const rim = mesh(new THREE.TorusGeometry(0.81, 0.025, 12, 80), metal, 0, drop, 0);
    rim.rotation.x = Math.PI / 2;
    pan.add(rim);
    load(pan, drop);
  };
  // izquierda: monedas (pagos accesibles)
  makePan(-1.85, (pan, y) => {
    for (let c = 0; c < 4; c++) {
      const coin = mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.06, 40), metal, (c % 2) * 0.05 - 0.02, y - 0.1 + c * 0.075, 0);
      coin.rotation.y = c;
      pan.add(coin);
    }
  });
  // derecha: expediente (el caso)
  makePan(1.85, (pan, y) => {
    const doc = mesh(new THREE.BoxGeometry(0.7, 0.07, 0.5), paper, 0, y - 0.08, 0);
    doc.rotation.y = 0.4;
    pan.add(doc);
    const cover = mesh(new THREE.BoxGeometry(0.72, 0.04, 0.52), dark, 0, y - 0.03, 0);
    cover.rotation.y = 0.4;
    pan.add(cover);
    pan.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.03, 24), metal, 0.12, y, 0.05));
  });

  /* ---- partículas ---- */
  const N = 140;
  const pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const rr = 2.2 + Math.random() * 1.6;
    const th = Math.random() * Math.PI * 2;
    pos[i * 3] = Math.cos(th) * rr;
    pos[i * 3 + 1] = (Math.random() - 0.4) * 5;
    pos[i * 3 + 2] = Math.sin(th) * rr;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: p.dust, size: 0.035, transparent: true, opacity: 0.75, depthWrite: false }));
  scene.add(dust);

  /* ---- luces de apoyo (unidades físicas: equivalen a las de la versión anterior) ---- */
  scene.add(new THREE.AmbientLight(0xffffff, 0.25 * Math.PI));
  const key1 = new THREE.PointLight(p.k1, 25, 12, 0);
  key1.position.set(-3, 2, 3);
  scene.add(key1);
  const key2 = new THREE.PointLight(p.k2, 14, 12, 0);
  key2.position.set(3, -1, 2.5);
  scene.add(key2);

  /* ---- tamaño: encuadra el modelo en el contenedor ---- */
  const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const needH = Math.max(5.0, 5.0 / camera.aspect);
    camera.position.set(0, 0.35, needH / 2 / Math.tan(halfFov));
    camera.lookAt(0, -0.05, 0);
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  /* ---- interacción ---- */
  let mx = 0, my = 0, cx = 0, cy = 0;
  const onMove = (e) => {
    const r = container.getBoundingClientRect();
    mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    my = ((e.clientY - r.top) / r.height - 0.5) * 2;
  };
  const onLeave = () => {
    mx = 0;
    my = 0;
  };
  container.addEventListener('pointermove', onMove);
  container.addEventListener('pointerleave', onLeave);

  let visible = true;
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
  });
  io.observe(container);

  const t0 = performance.now();
  const frame = () => {
    const t = (performance.now() - t0) / 1000;
    cx += (mx - cx) * 0.05;
    cy += (my - cy) * 0.05;
    const tilt = reduce ? -0.08 : Math.sin(t * 0.9) * 0.11 + cx * 0.1;
    beam.rotation.z = tilt;
    hangers.forEach((h) => { h.rotation.z = -tilt; });
    root.rotation.y = (reduce ? 0.5 : t * 0.22) + cx * 0.5;
    root.rotation.x = cy * 0.12;
    root.position.y = reduce ? 0 : Math.sin(t * 1.2) * 0.05;
    dust.rotation.y = t * 0.05;
    renderer.render(scene, camera);
  };

  let raf = 0;
  const loop = () => {
    raf = requestAnimationFrame(loop);
    if (visible && !document.hidden) frame();
  };

  const dispose = () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    container.removeEventListener('pointermove', onMove);
    container.removeEventListener('pointerleave', onLeave);
    const geos = new Set();
    const mats = new Set();
    [scene, env].forEach((s) => s.traverse((o) => {
      if (o.geometry) geos.add(o.geometry);
      if (o.material) mats.add(o.material);
    }));
    geos.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
    envRT.dispose();
    pmrem.dispose();
    renderer.dispose();
  };

  try {
    frame();
  } catch {
    dispose();
    return null;
  }
  if (reduce) {
    // en reposo: un cuadro y se actualiza solo al cambiar el tamaño
    ro.disconnect();
    const ro2 = new ResizeObserver(() => { resize(); frame(); });
    ro2.observe(canvas);
    return { dispose: () => { ro2.disconnect(); dispose(); } };
  }
  loop();
  return { dispose };
}
