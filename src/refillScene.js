import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const TAU = Math.PI * 2;

function makeSoftTexture(inner = "rgba(255,255,255,1)", outer = "rgba(255,255,255,0)") {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, inner);
  g.addColorStop(0.5, inner.replace(/[\d.]+\)$/, "0.85)"));
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ------------------------------------------------------------------ */
/*  Liquid / toner shader: fills from the bottom with a wavy surface.  */
/* ------------------------------------------------------------------ */

const LIQUID_VERT = /* glsl */ `
  uniform float uFill;
  uniform float uTime;
  varying float vY;
  varying vec3 vLocal;

  void main() {
    vec3 p = position;
    float level = uFill * 0.7;
    float wave = 0.018 * sin(p.x * 9.0 + uTime * 2.6) + 0.012 * sin(p.x * 15.0 - uTime * 3.4 + p.z * 8.0);
    float surf = clamp(level + wave * smoothstep(0.0, 0.08, uFill), 0.0, 0.7);
    p.y = min(p.y, surf);
    vY = p.y;
    vLocal = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const LIQUID_FRAG = /* glsl */ `
  uniform float uFill;
  uniform float uTime;
  varying float vY;
  varying vec3 vLocal;

  void main() {
    float level = max(uFill * 0.7, 0.001);
    float h = clamp(vY / level, 0.0, 1.0);

    vec3 cLow = vec3(0.05, 0.72, 0.60);
    vec3 cMid = vec3(0.16, 0.45, 0.98);
    vec3 cTop = vec3(0.58, 0.32, 0.98);
    vec3 col = mix(cLow, cMid, smoothstep(0.0, 0.55, h));
    col = mix(col, cTop, smoothstep(0.55, 1.0, h));

    float band = sin(vLocal.x * 7.5 + vY * 5.0 + uTime * 0.7) * 0.5 + 0.5;
    col += vec3(0.65, 0.95, 0.9) * smoothstep(0.72, 1.0, band) * 0.18;

    float topEdge = smoothstep(level - 0.05, level, vY);
    col += vec3(0.55, 1.0, 0.92) * topEdge * 0.35;

    float alpha = smoothstep(0.0, 0.012, uFill);
    gl_FragColor = vec4(col, alpha);
  }
`;

export function initRefillScene(mount, { reducedMotion = false } = {}) {
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  if (!mount) return null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch {
    return null;
  }

  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.domElement.setAttribute("aria-hidden", "true");
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.9;
  pmrem.dispose();

  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(3.5, 5, 5);
  scene.add(key);

  const rim = new THREE.DirectionalLight(0xe56b52, 2.6);
  rim.position.set(-4, 2.5, -3);
  scene.add(rim);

  const fillLight = new THREE.PointLight(0xf0941f, 6, 9, 2);
  fillLight.position.set(0, 0.1, 2.1);
  scene.add(fillLight);

  const std = (color, o = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.1, ...o });
  const phys = (color, o = {}) =>
    new THREE.MeshPhysicalMaterial({ color, roughness: 0.4, metalness: 0.1, ...o });

  const world = new THREE.Group();
  scene.add(world);

  /* ---------------- Pedestal ---------------- */
  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(2.02, 2.14, 0.16, 72),
    std(0x28282f, { roughness: 0.5, metalness: 0.4 })
  );
  pedestal.position.y = -1.32;
  world.add(pedestal);

  const pedestalTop = new THREE.Mesh(
    new THREE.CylinderGeometry(1.82, 1.82, 0.02, 72),
    std(0x1f1b24, { roughness: 0.65, metalness: 0.25 })
  );
  pedestalTop.position.y = -1.23;
  world.add(pedestalTop);

  const pedestalRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.86, 0.022, 12, 110),
    new THREE.MeshBasicMaterial({ color: 0xf0941f, transparent: true, opacity: 0.7 })
  );
  pedestalRing.rotation.x = Math.PI / 2;
  pedestalRing.position.y = -1.228;
  world.add(pedestalRing);

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.6, 1.7),
    new THREE.MeshBasicMaterial({
      map: makeSoftTexture("rgba(5,2,12,0.75)", "rgba(5,2,12,0)"),
      transparent: true,
      depthWrite: false,
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0, -1.218, 0.1);
  world.add(shadow);

  /* ---------------- Cartridge ---------------- */
  const rig = new THREE.Group();
  world.add(rig);

  const cartridge = new THREE.Group();
  cartridge.position.y = 0.08;
  rig.add(cartridge);

  const shellMat = phys(0x25232f, { roughness: 0.36, metalness: 0.28, clearcoat: 0.7, clearcoatRoughness: 0.22 });
  const shellMat2 = phys(0x353242, { roughness: 0.44, metalness: 0.22, clearcoat: 0.45 });
  const rubber = std(0x121218, { roughness: 0.85, metalness: 0 });
  const steel = std(0xc9cdd8, { roughness: 0.22, metalness: 0.95 });
  const coral = phys(0xf0941f, { roughness: 0.34, metalness: 0.14, clearcoat: 0.65 });
  const tealMat = phys(0xf0941f, { roughness: 0.3, metalness: 0.14, clearcoat: 0.65 });
  const gold = std(0xf2b84b, { roughness: 0.28, metalness: 0.88 });
  const labelMat = std(0xfbf6ec, { roughness: 0.5, metalness: 0 });
  const glassMat = phys(0xeef2f6, {
    roughness: 0.04,
    metalness: 0,
    transparent: true,
    opacity: 0.18,
    clearcoat: 1,
    clearcoatRoughness: 0.03,
    envMapIntensity: 1.8,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  // Main body
  const shell = new THREE.Mesh(new RoundedBoxGeometry(2.75, 1.18, 1.24, 6, 0.2), shellMat);
  cartridge.add(shell);

  // Top hopper
  const hopper = new THREE.Mesh(new RoundedBoxGeometry(1.98, 0.56, 1.04, 5, 0.15), shellMat2);
  hopper.position.set(0, 0.83, 0);
  cartridge.add(hopper);

  // Colour side caps (echoes the brand colours)
  const capL = new THREE.Mesh(new RoundedBoxGeometry(0.22, 0.96, 1.06, 4, 0.09), coral);
  capL.position.set(-1.44, 0.02, 0);
  cartridge.add(capL);

  const capR = new THREE.Mesh(new RoundedBoxGeometry(0.22, 0.96, 1.06, 4, 0.09), tealMat);
  capR.position.set(1.44, 0.02, 0);
  cartridge.add(capR);

  // Top opening + funnel
  const topRing = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.35, 0.1, 40), shellMat2);
  topRing.position.set(0, 1.12, 0.02);
  cartridge.add(topRing);

  const topHole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 0.12, 32),
    new THREE.MeshBasicMaterial({ color: 0x05050a })
  );
  topHole.position.set(0, 1.125, 0.02);
  cartridge.add(topHole);

  const funnel = new THREE.Group();
  funnel.position.set(0, 1.86, 0.02);
  rig.add(funnel);

  const cone = new THREE.Mesh(
    new THREE.CylinderGeometry(0.52, 0.11, 0.5, 44, 1, true),
    std(0x9aa3b8, { roughness: 0.2, metalness: 0.95, side: THREE.DoubleSide })
  );
  cone.position.y = 0.14;
  funnel.add(cone);

  const lip = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.03, 14, 52), steel);
  lip.rotation.x = Math.PI / 2;
  lip.position.y = 0.39;
  funnel.add(lip);

  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.085, 0.3, 28), steel);
  nozzle.position.y = -0.26;
  funnel.add(nozzle);

  const nozzleBand = new THREE.Mesh(new THREE.TorusGeometry(0.112, 0.022, 10, 32), coral);
  nozzleBand.rotation.x = Math.PI / 2;
  nozzleBand.position.y = -0.39;
  funnel.add(nozzleBand);

  // Tank window on the front
  const tankFrame = new THREE.Mesh(new RoundedBoxGeometry(1.7, 0.88, 0.06, 4, 0.12), shellMat2);
  tankFrame.position.set(0, 0.04, 0.625);
  cartridge.add(tankFrame);

  const chamber = new THREE.Mesh(
    new THREE.BoxGeometry(1.52, 0.72, 0.02),
    new THREE.MeshBasicMaterial({ color: 0x07060f })
  );
  chamber.position.set(0, 0.04, 0.663);
  cartridge.add(chamber);

  // Liquid toner
  const liquidGeo = new THREE.BoxGeometry(1.48, 0.7, 0.02, 32, 1, 2);
  liquidGeo.translate(0, 0.35, 0);
  const liquidUniforms = { uFill: { value: 0.015 }, uTime: { value: 0 } };
  const liquidMat = new THREE.ShaderMaterial({
    uniforms: liquidUniforms,
    vertexShader: LIQUID_VERT,
    fragmentShader: LIQUID_FRAG,
    transparent: true,
    depthWrite: false,
  });
  const liquid = new THREE.Mesh(liquidGeo, liquidMat);
  liquid.position.set(0, -0.31, 0.676);
  cartridge.add(liquid);

  // Bubbles inside the tank
  const bubbleMat = new THREE.MeshBasicMaterial({
    color: 0xfff0d2,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
  });
  const bubbles = [];
  for (let i = 0; i < 7; i++) {
    const r = 0.016 + (i % 3) * 0.008;
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), bubbleMat);
    m.position.z = 0.682;
    cartridge.add(m);
    bubbles.push({
      mesh: m,
      x: -0.58 + (i * 0.193) % 1.16,
      speed: 0.35 + (i % 4) * 0.12,
      phase: (i * 0.37) % 1,
    });
  }

  // Glass front
  const glass = new THREE.Mesh(new RoundedBoxGeometry(1.58, 0.78, 0.03, 4, 0.09), glassMat);
  glass.position.set(0, 0.04, 0.69);
  cartridge.add(glass);

  const shineMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.32, depthWrite: false });
  const shine = new THREE.Mesh(new RoundedBoxGeometry(0.95, 0.055, 0.012, 3, 0.025), shineMat);
  shine.position.set(-0.14, 0.27, 0.712);
  shine.rotation.z = -0.42;
  cartridge.add(shine);

  const shine2 = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.032, 0.012, 3, 0.015), shineMat);
  shine2.position.set(0.34, 0.235, 0.712);
  shine2.rotation.z = -0.42;
  cartridge.add(shine2);

  // Chip + label
  const chip = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.18, 0.06, 3, 0.02), gold);
  chip.position.set(1.02, -0.37, 0.615);
  cartridge.add(chip);

  const label = new THREE.Mesh(new RoundedBoxGeometry(1.02, 0.2, 0.03, 3, 0.035), labelMat);
  label.position.set(0, 0.84, 0.53);
  cartridge.add(label);

  const labelStripe = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.07, 0.03, 3, 0.02), coral);
  labelStripe.position.set(-0.28, 0.84, 0.548);
  cartridge.add(labelStripe);

  const labelDot = new THREE.Mesh(new RoundedBoxGeometry(0.09, 0.07, 0.03, 3, 0.02), gold);
  labelDot.position.set(0.4, 0.84, 0.548);
  cartridge.add(labelDot);

  // Drum roller along the bottom
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 2.72, 36), rubber);
  drum.rotation.z = Math.PI / 2;
  drum.position.set(0, -0.66, 0.26);
  cartridge.add(drum);

  const gearL = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 24), coral);
  gearL.rotation.z = Math.PI / 2;
  gearL.position.set(-1.52, -0.66, 0.26);
  cartridge.add(gearL);

  const gearR = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 24), tealMat);
  gearR.rotation.z = Math.PI / 2;
  gearR.position.set(1.52, -0.66, 0.26);
  cartridge.add(gearR);

  /* ---------------- Pouring particles ---------------- */
  const PARTICLE_COUNT = 170;
  const pPositions = new Float32Array(PARTICLE_COUNT * 3);
  const pMeta = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    pMeta.push({
      phase: Math.random(),
      speed: 0.85 + Math.random() * 0.7,
      ox: (Math.random() * 2 - 1) * 0.085,
      oz: (Math.random() * 2 - 1) * 0.07,
    });
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
  const pourMat = new THREE.PointsMaterial({
    size: 0.055,
    map: makeSoftTexture("rgba(255,214,150,1)", "rgba(255,214,150,0)"),
    color: 0xffd27a,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  });
  const pour = new THREE.Points(pGeo, pourMat);
  pour.visible = false;
  pour.frustumCulled = false;
  world.add(pour);

  /* ---------------- Floating drops ---------------- */
  const dropMat = phys(0xf0941f, {
    roughness: 0.18,
    metalness: 0.1,
    clearcoat: 1,
    emissive: 0x7a5510,
    emissiveIntensity: 0.5,
  });
  const coralDropMat = phys(0xf0941f, {
    roughness: 0.25,
    metalness: 0.1,
    clearcoat: 1,
    emissive: 0x7a2314,
    emissiveIntensity: 0.4,
  });
  const drops = [
    { r: 0.09, pos: [-1.95, 0.95, 0.5], mat: dropMat, amp: 0.12, speed: 1.05, phase: 0.2 },
    { r: 0.06, pos: [1.9, 1.18, 0.4], mat: coralDropMat, amp: 0.1, speed: 1.2, phase: 1.4 },
    { r: 0.07, pos: [2.05, -0.35, 0.7], mat: dropMat, amp: 0.09, speed: 0.9, phase: 2.3 },
    { r: 0.05, pos: [-2.0, -0.15, 0.85], mat: coralDropMat, amp: 0.08, speed: 1.3, phase: 3.1 },
  ].map((d) => {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(d.r, 22, 16), d.mat);
    mesh.position.set(...d.pos);
    world.add(mesh);
    return { ...d, mesh };
  });

  /* ---------------- State + loop ---------------- */
  let targetFill = 0.015;
  let curFill = 0.015;
  let pourAmount = 0;
  let rafId = 0;
  let active = true;
  let inView = true;
  let lastNow = performance.now();
  const clockStart = performance.now();

  function applyFill(fill) {
    liquidUniforms.uFill.value = fill;
    liquid.visible = fill > 0.004;
    fillLight.intensity = 3 + fill * 8;
  }

  function render() {
    renderer.render(scene, camera);
  }

  function resize() {
    const w = mount.clientWidth;
    const h = mount.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarsePointer ? 1.25 : 1.75));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const halfFov = (30 * Math.PI) / 360;
    const tan = Math.tan(halfFov);
    const dist = Math.max(4.3 / (2 * tan), 4.7 / (2 * tan * camera.aspect));
    camera.position.set(0, 0.95, dist);
    camera.lookAt(0, 0.4, 0);
    camera.updateProjectionMatrix();
    render();
  }

  function tick(now) {
    if (!active) return;
    rafId = requestAnimationFrame(tick);
    if (coarsePointer && now - lastNow < 32) return;
    const t = (now - clockStart) / 1000;
    const dt = Math.min(0.4, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;

    const diff = targetFill - curFill;
    curFill += diff * (1 - Math.exp(-dt * 3.4));
    if (Math.abs(diff) < 0.0008) curFill = targetFill;
    const pouring = diff > 0.004;
    pourAmount += ((pouring ? 1 : 0) - pourAmount) * (1 - Math.exp(-dt * 4.2));

    liquidUniforms.uTime.value = t;
    applyFill(curFill);

    rig.rotation.y = -0.26 + Math.sin(t * 0.45) * 0.15;
    rig.rotation.x = 0.05 + Math.sin(t * 0.33) * 0.015;
    rig.position.y = Math.sin(t * 0.8) * 0.028;

    funnel.rotation.y = t * 0.55;
    funnel.position.y = 1.86 + Math.sin(t * 1.15) * 0.014;
    pedestalRing.material.opacity = 0.5 + Math.sin(t * 1.6) * 0.22;

    // Bubbles rise inside the filled part of the tank.
    const level = curFill * 0.7;
    for (const b of bubbles) {
      const p = (t * b.speed + b.phase) % 1;
      b.mesh.position.x = b.x + Math.sin(t * 1.4 + b.phase * 9) * 0.02;
      b.mesh.position.y = -0.3 + p * level;
      b.mesh.visible = curFill > 0.06 && p < 0.92;
      const s = 0.75 + Math.sin(p * Math.PI) * 0.45;
      b.mesh.scale.setScalar(s);
    }

    // Falling toner stream from the funnel.
    const showPour = pourAmount > 0.015 && curFill < 0.995;
    pour.visible = showPour;
    pourMat.opacity = pourAmount * 0.95;
    if (showPour) {
      const arr = pGeo.attributes.position.array;
      const topY = 1.44;
      const bottomY = 1.1;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const m = pMeta[i];
        const p = (t * m.speed + m.phase) % 1;
        const spread = 1 - p * 0.55;
        arr[i * 3] = m.ox * spread;
        arr[i * 3 + 1] = topY - p * (topY - bottomY);
        arr[i * 3 + 2] = 0.02 + m.oz * spread;
      }
      pGeo.attributes.position.needsUpdate = true;
    }

    for (const d of drops) {
      d.mesh.position.y = d.pos[1] + Math.sin(t * d.speed + d.phase) * d.amp;
      d.mesh.position.x = d.pos[0] + Math.cos(t * d.speed * 0.6 + d.phase) * 0.05;
      d.mesh.rotation.y = t * 0.4;
    }

    render();
  }

  function start() {
    resize();
    if (reducedMotion) {
      curFill = targetFill;
      applyFill(curFill);
      rig.rotation.set(0.05, -0.26, 0);
      render();
      return;
    }
    cancelAnimationFrame(rafId);
    if (active) rafId = requestAnimationFrame(tick);
  }

  function setFill(value) {
    targetFill = Math.max(0, Math.min(1, value));
    // When the animation loop is paused (hidden tab, reduced motion), jump
    // straight to the target so the next frame is already correct.
    if (reducedMotion || !active) {
      curFill = targetFill;
      pourAmount = 0;
      applyFill(curFill);
      if (reducedMotion && active) render();
    }
  }

  const ro = new ResizeObserver(() => resize());
  ro.observe(mount);

  function syncActivity() {
    const next = inView && !document.hidden;
    if (next === active) return;
    active = next;
    cancelAnimationFrame(rafId);
    rafId = 0;
    if (active) {
      lastNow = performance.now();
      if (reducedMotion) render();
      else rafId = requestAnimationFrame(tick);
    }
  }

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          inView = entry.isIntersecting;
        });
        syncActivity();
      },
      { rootMargin: "140px 0px 140px 0px", threshold: 0.01 }
    );
    io.observe(mount);
  }

  document.addEventListener("visibilitychange", () => {
    syncActivity();
  });

  requestAnimationFrame(start);

  return { setFill };
}
