import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const TAU = Math.PI * 2;

function rr(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

/* ------------------------------------------------------------------ */
/*  Procedural textures                                                */
/* ------------------------------------------------------------------ */

function makeScreenTexture() {
  const c = document.createElement("canvas");
  c.width = 640;
  c.height = 400;
  const ctx = c.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, 640, 400);
  bg.addColorStop(0, "#F3ECFD");
  bg.addColorStop(0.55, "#E0D4FA");
  bg.addColorStop(1, "#C9B8F5");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 640, 400);

  // top bar
  ctx.fillStyle = "#12224A";
  rr(ctx, 24, 22, 592, 48, 15);
  ctx.fill();
  ["#FF6A4D", "#F7941D", "#35C3EE"].forEach((color, i) => {
    ctx.beginPath();
    ctx.arc(56 + i * 26, 46, 6.5, 0, TAU);
    ctx.fillStyle = color;
    ctx.fill();
  });
  ctx.fillStyle = "#FAFBFF";
  ctx.font = "700 21px sans-serif";
  ctx.fillText("R.N Technologies", 140, 53);
  ctx.fillStyle = "#35C3EE";
  rr(ctx, 530, 36, 64, 20, 10);
  ctx.fill();

  // side panels, kept away from the centre where the 3D face sits
  ctx.fillStyle = "rgba(42,26,65,.10)";
  rr(ctx, 34, 96, 128, 276, 20);
  ctx.fill();
  rr(ctx, 478, 96, 128, 276, 20);
  ctx.fill();

  ctx.fillStyle = "#2F6BFF";
  rr(ctx, 50, 114, 52, 12, 6);
  ctx.fill();
  ctx.fillStyle = "rgba(42,26,65,.35)";
  for (let i = 0; i < 4; i++) {
    rr(ctx, 50, 146 + i * 28, i === 3 ? 58 : 88, 9, 4.5);
    ctx.fill();
  }
  ctx.fillStyle = "#FF6A4D";
  for (let i = 0; i < 4; i++) {
    rr(ctx, 504, 120 + i * 36, 78, 22, 8);
    ctx.fill();
    ctx.fillStyle = i % 2 === 0 ? "#FF6A4D" : "#F7941D";
  }
  ctx.fillStyle = "#12224A";
  rr(ctx, 50, 316, 80, 36, 12);
  ctx.fill();
  ctx.fillStyle = "#35C3EE";
  rr(ctx, 494, 316, 80, 36, 12);
  ctx.fill();

  // polka dots
  ctx.fillStyle = "rgba(255,255,255,.35)";
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.arc(194 + (i % 4) * 54, 356 - Math.floor(i / 4) * 20, 4, 0, TAU);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function makeSheetTexture(variant = "top") {
  const c = document.createElement("canvas");
  c.width = 360;
  c.height = 340;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#FAFBFF";
  ctx.fillRect(0, 0, 360, 340);

  if (variant === "top") {
    ctx.fillStyle = "#35C3EE";
    rr(ctx, 28, 28, 158, 150, 22);
    ctx.fill();
    ctx.fillStyle = "#12224A";
    ctx.font = "800 36px sans-serif";
    ctx.fillText("PRINT", 46, 96);
    ctx.fillText("HAPPY", 46, 140);

    ctx.fillStyle = "#FF6A4D";
    rr(ctx, 204, 28, 128, 70, 18);
    ctx.fill();
    ctx.fillStyle = "#F7941D";
    rr(ctx, 204, 108, 128, 70, 18);
    ctx.fill();
    ctx.strokeStyle = "#12224A";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(228, 146);
    ctx.lineTo(252, 166);
    ctx.lineTo(302, 122);
    ctx.stroke();

    ctx.fillStyle = "rgba(42,26,65,.25)";
    rr(ctx, 28, 206, 304, 14, 7);
    ctx.fill();
    rr(ctx, 28, 236, 250, 14, 7);
    ctx.fill();
    rr(ctx, 28, 266, 284, 14, 7);
    ctx.fill();

    // stripes at the bottom
    ctx.fillStyle = "#2F6BFF";
    rr(ctx, 28, 300, 96, 18, 9);
    ctx.fill();
    ctx.fillStyle = "#FF6A4D";
    rr(ctx, 134, 300, 96, 18, 9);
    ctx.fill();
    ctx.fillStyle = "#F7941D";
    rr(ctx, 240, 300, 92, 18, 9);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function makeSheetStripeTexture() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#FAFBFF";
  ctx.fillRect(0, 0, 128, 512);
  ctx.fillStyle = "#2F6BFF";
  rr(ctx, 26, 48, 76, 16, 8);
  ctx.fill();
  ctx.fillStyle = "#35C3EE";
  rr(ctx, 26, 86, 76, 26, 10);
  ctx.fill();
  ctx.fillStyle = "#FF6A4D";
  rr(ctx, 26, 132, 50, 26, 10);
  ctx.fill();
  ctx.fillStyle = "#F7941D";
  rr(ctx, 26, 178, 76, 26, 10);
  ctx.fill();
  ctx.fillStyle = "rgba(42,26,65,.25)";
  rr(ctx, 26, 232, 76, 12, 6);
  ctx.fill();
  rr(ctx, 26, 260, 58, 12, 6);
  ctx.fill();
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function makeShadowTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(256, 256, 10, 256, 256, 250);
  g.addColorStop(0, "rgba(18,7,30,.62)");
  g.addColorStop(0.45, "rgba(18,7,30,.32)");
  g.addColorStop(1, "rgba(18,7,30,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/* ------------------------------------------------------------------ */
/*  Model helpers                                                      */
/* ------------------------------------------------------------------ */

function std(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.42,
    metalness: 0.08,
    ...opts,
  });
}

function box(w, h, d, radius, material, segments = 3) {
  const r = Math.min(radius, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001);
  return new THREE.Mesh(new RoundedBoxGeometry(w, h, d, segments, Math.max(r, 0.005)), material);
}

function makeEye(material, w = 0.17, h = 0.28, d = 0.04) {
  return new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, w / 2 - 0.004), material);
}

function makeSmile(material, radius, tube) {
  const smile = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 12, 36, Math.PI), material);
  smile.rotation.z = Math.PI;
  return smile;
}

/* ------------------------------------------------------------------ */
/*  Main scene                                                         */
/* ------------------------------------------------------------------ */

export function initHeroScene(stage) {
  const canvas = stage.querySelector("canvas");
  if (!canvas) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch (error) {
    stage.classList.add("no-webgl");
    return;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DPR_CAP = 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, DPR_CAP));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const FOV = 30;
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 80);
  camera.position.set(0, 1.05, 12.4);
  camera.lookAt(0, -0.15, 0);

  /* ---------- lights ---------- */
  const hemi = new THREE.HemisphereLight(0xe4f7ff, 0x1a2c63, 1.35);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xffffff, 2.35);
  key.position.set(-4.5, 7, 8);
  scene.add(key);

  const rim = new THREE.DirectionalLight(0x54e3ff, 1.7);
  rim.position.set(6, 4, -5);
  scene.add(rim);

  const warm = new THREE.PointLight(0xffc94a, 28, 16, 2);
  warm.position.set(-4.5, 2.4, 4.5);
  scene.add(warm);

  const pink = new THREE.PointLight(0xff4f87, 20, 14, 2);
  pink.position.set(4.5, -0.4, 4.5);
  scene.add(pink);

  /* ---------- materials ---------- */
  const M = {
    shell: std(0xe8efff, { roughness: 0.32, metalness: 0.22 }),
    navy: std(0x142c59, { roughness: 0.42, metalness: 0.18 }),
    navyDark: std(0x0c1b33, { roughness: 0.5, metalness: 0.12 }),
    blue: std(0x2b50f2, { roughness: 0.36, metalness: 0.12 }),
    blueLight: std(0x4568ff, { roughness: 0.48, metalness: 0.05 }),
    cyan: std(0x54d9f5, { roughness: 0.36, metalness: 0.1 }),
    yellow: std(0xffd447, { roughness: 0.4, metalness: 0.06 }),
    pink: std(0xff4f87, { roughness: 0.38, metalness: 0.08 }),
    key: std(0x26447d, { roughness: 0.55, metalness: 0.1 }),
    rubber: std(0x091833, { roughness: 0.72, metalness: 0.05 }),
    ink: new THREE.MeshBasicMaterial({ color: 0x0c1b33 }),
    whiteBasic: new THREE.MeshBasicMaterial({ color: 0xffffff }),
    cheek: new THREE.MeshBasicMaterial({ color: 0xff6b9d, transparent: true, opacity: 0.72 }),
    halo: new THREE.MeshBasicMaterial({ color: 0x54d9f5, transparent: true, opacity: 0.55 }),
    haloSoft: new THREE.MeshBasicMaterial({ color: 0xffd447, transparent: true, opacity: 0.34 }),
  };

  /* ---------- groups ---------- */
  const world = new THREE.Group();
  scene.add(world);
  const rig = new THREE.Group();
  world.add(rig);

  /* ---------- stage slab ---------- */
  const slab = box(5.8, 0.28, 3.35, 0.14, M.blue, 6);
  slab.position.y = -1.78;
  rig.add(slab);

  const slabTop = box(5.42, 0.045, 2.97, 0.14, M.blueLight, 5);
  slabTop.position.y = -1.625;
  rig.add(slabTop);

  // little corner tiles on the platform
  const tileMat = [M.yellow, M.cyan, M.pink, M.shell];
  [
    [-2.28, 1.0],
    [2.28, 1.0],
    [-2.28, -1.0],
    [2.28, -1.0],
  ].forEach(([x, z], i) => {
    const tile = box(0.26, 0.035, 0.26, 0.05, tileMat[i], 2);
    tile.position.set(x, -1.592, z);
    rig.add(tile);
  });

  // soft shadow underneath
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(8.6, 5.6),
    new THREE.MeshBasicMaterial({
      map: makeShadowTexture(),
      transparent: true,
      depthWrite: false,
    })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.set(0.2, -2.08, 0.3);
  world.add(shadowPlane);

  /* ---------- halos ---------- */
  const halo = new THREE.Mesh(new THREE.TorusGeometry(2.72, 0.028, 10, 120), M.halo);
  halo.position.set(0, 0.15, -2.1);
  halo.rotation.set(0.08, 0.18, 0);
  rig.add(halo);

  const haloTwo = new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.012, 8, 120), M.haloSoft);
  haloTwo.position.set(0, 0.1, -2.25);
  haloTwo.rotation.set(-0.1, -0.12, 0);
  rig.add(haloTwo);

  /* ================================================================ */
  /*  LAPTOP                                                          */
  /* ================================================================ */
  const laptop = new THREE.Group();
  const laptopBaseY = -1.47;
  laptop.position.set(-1.28, laptopBaseY, 0.22);
  laptop.rotation.y = 0.3;
  laptop.scale.setScalar(0.92);
  rig.add(laptop);

  const lapBase = box(2.65, 0.18, 1.72, 0.09, M.shell, 5);
  laptop.add(lapBase);

  const lapDeck = box(2.36, 0.05, 1.26, 0.035, M.navy, 4);
  lapDeck.position.set(0, 0.1, -0.17);
  laptop.add(lapDeck);

  const keyGeo = new RoundedBoxGeometry(0.152, 0.036, 0.122, 2, 0.026);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 11; col++) {
      const k = new THREE.Mesh(keyGeo, M.key);
      k.position.set(-0.78 + col * 0.156, 0.139, -0.59 + row * 0.16 - (row === 3 ? 0.02 : 0));
      if (row === 3 && col >= 4 && col <= 7) continue;
      laptop.add(k);
    }
  }
  const spacebar = box(0.62, 0.038, 0.122, 0.026, M.key, 2);
  spacebar.position.set(0.0, 0.139, -0.11);
  laptop.add(spacebar);

  const trackpad = box(0.68, 0.02, 0.34, 0.03, M.navyDark, 3);
  trackpad.position.set(0, 0.132, 0.56);
  laptop.add(trackpad);

  const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 2.38, 20), M.navy);
  hinge.rotation.z = Math.PI / 2;
  hinge.position.set(0, 0.075, -0.81);
  laptop.add(hinge);

  // lid / screen
  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, 0.075, -0.82);
  lidGroup.rotation.x = -0.24;
  laptop.add(lidGroup);

  const lid = box(2.65, 1.68, 0.13, 0.075, M.shell, 5);
  lid.position.set(0, 0.84, 0);
  lidGroup.add(lid);

  const screenMat = new THREE.MeshStandardMaterial({
    map: makeScreenTexture(),
    roughness: 0.28,
    metalness: 0.0,
    emissive: 0x8feaf2,
    emissiveIntensity: 0.28,
  });
  screenMat.emissiveMap = screenMat.map;
  const screen = box(2.38, 1.42, 0.03, 0.03, screenMat, 3);
  screen.position.set(0, 0.85, 0.07);
  lidGroup.add(screen);

  const cameraDot = new THREE.Mesh(new THREE.CircleGeometry(0.022, 16), M.cyan);
  cameraDot.position.set(0, 1.61, 0.071);
  lidGroup.add(cameraDot);

  const lapEyes = [];
  [-0.4, 0.4].forEach((x) => {
    const eye = makeEye(M.ink, 0.17, 0.29, 0.035);
    eye.position.set(x, 0.925, 0.093);
    lidGroup.add(eye);
    lapEyes.push(eye);

    const spark = new THREE.Mesh(new THREE.CircleGeometry(0.032, 14), M.whiteBasic);
    spark.position.set(x + 0.045, 1.015, 0.115);
    lidGroup.add(spark);
  });

  const lapSmile = makeSmile(M.ink, 0.23, 0.037);
  lapSmile.position.set(0, 0.7, 0.097);
  lidGroup.add(lapSmile);

  [-0.72, 0.72].forEach((x) => {
    const cheek = new THREE.Mesh(new THREE.CircleGeometry(0.095, 22), M.cheek);
    cheek.position.set(x, 0.69, 0.089);
    lidGroup.add(cheek);
  });

  const lapBadge = box(0.24, 0.06, 0.04, 0.02, M.cyan, 2);
  lapBadge.position.set(0.98, 0.09, 0.872);
  laptop.add(lapBadge);

  /* ================================================================ */
  /*  PRINTER                                                         */
  /* ================================================================ */
  const printer = new THREE.Group();
  const printerBaseY = -1.44;
  const printerBaseRotY = -0.38;
  printer.position.set(1.62, printerBaseY, -0.5);
  printer.rotation.y = printerBaseRotY;
  printer.scale.setScalar(0.9);
  rig.add(printer);

  const printerBody = box(2.25, 1.12, 1.68, 0.17, M.shell, 6);
  printerBody.position.set(0, 0.64, 0);
  printer.add(printerBody);

  const printerTop = box(2.08, 0.18, 1.5, 0.09, M.navy, 5);
  printerTop.position.set(0, 1.27, 0);
  printer.add(printerTop);

  // side accent
  const sideStripe = box(0.075, 0.58, 0.62, 0.035, M.yellow, 3);
  sideStripe.position.set(-1.13, 0.65, 0.34);
  printer.add(sideStripe);

  // control buttons on top
  [M.cyan, M.yellow, M.pink].forEach((material, i) => {
    const btn = box(0.1, 0.035, 0.1, 0.025, material, 2);
    btn.position.set(-0.26 + i * 0.2, 1.372, 0.46);
    printer.add(btn);
  });

  // face
  const printEyes = [];
  [-0.37, 0.37].forEach((x) => {
    const eye = makeEye(M.ink, 0.15, 0.25, 0.04);
    eye.position.set(x, 0.92, 0.865);
    printer.add(eye);
    printEyes.push(eye);

    const spark = new THREE.Mesh(new THREE.CircleGeometry(0.026, 12), M.whiteBasic);
    spark.position.set(x + 0.04, 0.995, 0.888);
    printer.add(spark);
  });

  const printSmile = makeSmile(M.ink, 0.14, 0.033);
  printSmile.position.set(0, 0.77, 0.875);
  printer.add(printSmile);

  // output slot
  const slot = box(1.46, 0.15, 0.12, 0.065, M.navyDark, 3);
  slot.position.set(0, 0.47, 0.855);
  printer.add(slot);

  // sheet coming out of the front, with printed stripes
  const outSheet = new THREE.Group();
  outSheet.position.set(0, 0.475, 0.87);
  outSheet.rotation.x = 0.17;
  printer.add(outSheet);

  const outSheetBase = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.03, 0.86), M.shell);
  outSheetBase.position.set(0, 0, 0.42);
  outSheet.add(outSheetBase);

  const stripeMat = new THREE.MeshBasicMaterial({
    map: makeSheetStripeTexture(),
    transparent: false,
  });
  const outSheetTop = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.8), stripeMat);
  outSheetTop.rotation.x = -Math.PI / 2;
  outSheetTop.position.set(0, 0.018, 0.42);
  outSheet.add(outSheetTop);

  // paper standing in the rear feed tray
  const rearPaper = new THREE.Group();
  rearPaper.position.set(0, 1.92, -0.62);
  rearPaper.rotation.x = -0.21;
  printer.add(rearPaper);

  const rearPaperBack = new THREE.Mesh(new THREE.BoxGeometry(1.16, 1.02, 0.035), M.shell);
  rearPaper.add(rearPaperBack);

  const paperMat = new THREE.MeshBasicMaterial({ map: makeSheetTexture("top") });
  const rearPaperFront = new THREE.Mesh(new THREE.PlaneGeometry(1.14, 1.0), paperMat);
  rearPaperFront.position.z = 0.02;
  rearPaper.add(rearPaperFront);

  /* ================================================================ */
  /*  TONER CARTRIDGE                                                 */
  /* ================================================================ */
  const cartridge = new THREE.Group();
  const cartBaseY = -1.49;
  cartridge.position.set(-0.62, cartBaseY, 1.12);
  cartridge.rotation.set(0, 0.34, -0.1);
  cartridge.scale.setScalar(0.8);
  rig.add(cartridge);

  const capGeo = new THREE.CylinderGeometry(0.33, 0.33, 0.17, 24);
  const capLeft = new THREE.Mesh(capGeo, M.pink);
  capLeft.rotation.z = Math.PI / 2;
  capLeft.position.set(-0.84, 0.48, 0);
  cartridge.add(capLeft);

  const capRight = new THREE.Mesh(capGeo, M.cyan);
  capRight.rotation.z = Math.PI / 2;
  capRight.position.set(0.84, 0.48, 0);
  cartridge.add(capRight);

  [capLeft, capRight].forEach((cap, i) => {
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 18), M.navyDark);
    hub.rotation.z = Math.PI / 2;
    hub.position.set(i === 0 ? -0.94 : 0.94, 0.48, 0);
    cartridge.add(hub);
  });

  const cartBody = box(1.66, 0.68, 0.82, 0.17, M.yellow, 6);
  cartBody.position.set(0, 0.47, 0);
  cartridge.add(cartBody);

  const cartHopper = box(1.14, 0.27, 0.62, 0.1, M.navy, 4);
  cartHopper.position.set(0, 0.88, 0);
  cartridge.add(cartHopper);

  const cartLabel = box(0.76, 0.3, 0.04, 0.045, M.shell, 3);
  cartLabel.position.set(0, 0.52, 0.418);
  cartridge.add(cartLabel);

  const labelStripe = box(0.42, 0.07, 0.045, 0.03, M.navy, 2);
  labelStripe.position.set(0, 0.54, 0.432);
  cartridge.add(labelStripe);

  const labelDot = box(0.11, 0.07, 0.045, 0.03, M.blue, 2);
  labelDot.position.set(0.29, 0.54, 0.432);
  cartridge.add(labelDot);

  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 1.38, 24), M.rubber);
  drum.rotation.z = Math.PI / 2;
  drum.position.set(0, 0.1, 0.12);
  cartridge.add(drum);

  /* ================================================================ */
  /*  FLOATING SHAPES                                                 */
  /* ================================================================ */
  const floaters = [];
  function addFloater(mesh, basePos, cfg = {}) {
    mesh.position.set(...basePos);
    rig.add(mesh);
    floaters.push({
      mesh,
      baseY: basePos[1],
      amp: cfg.amp ?? 0.12,
      speed: cfg.speed ?? 0.9,
      phase: cfg.phase ?? Math.random() * TAU,
      spinX: cfg.spinX ?? 0.2,
      spinY: cfg.spinY ?? 0.25,
      spinZ: cfg.spinZ ?? 0.1,
      rx: mesh.rotation.x,
      ry: mesh.rotation.y,
      rz: mesh.rotation.z,
    });
  }

  // plus sign
  const plus = new THREE.Group();
  const plusA = box(0.56, 0.2, 0.2, 0.09, M.cyan, 4);
  const plusB = box(0.2, 0.56, 0.2, 0.09, M.cyan, 4);
  plus.add(plusA, plusB);
  plus.rotation.set(0.2, 0.4, 0.3);
  addFloater(plus, [-2.5, 0.95, 0.55], { amp: 0.16, speed: 1.05, spinY: 0.3 });

  // yellow ring
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.11, 18, 40), M.yellow);
  ring.rotation.set(1.05, 0.35, 0.2);
  addFloater(ring, [2.22, 0.95, 0.55], { amp: 0.14, speed: 0.85, spinX: 0.3, spinY: 0.2, phase: 1.2 });

  // magenta ball
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.17, 28, 20), M.pink);
  addFloater(ball, [2.52, -0.35, 1.2], { amp: 0.09, speed: 1.2, phase: 0.6, spinY: 0.4 });

  // little white ball
  const ballWhite = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 18), M.shell);
  addFloater(ballWhite, [-2.38, -0.5, 1.5], { amp: 0.08, speed: 1.3, phase: 2.1, spinY: 0.3 });

  // pink octahedron
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), std(0xff4f87, { roughness: 0.28, flatShading: true }));
  addFloater(gem, [-1.82, 1.62, -0.55], { amp: 0.12, speed: 0.8, phase: 0.3, spinX: 0.5, spinY: 0.6, spinZ: 0.2 });

  // cyan small ring
  const smallRing = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.06, 14, 32), M.cyan);
  addFloater(smallRing, [0.25, 1.86, -0.4], { amp: 0.11, speed: 0.9, phase: 1.7, spinX: 0.5, spinY: 0.35 });

  // ink drops rising from the cartridge
  const dropMat = std(0x56dcfa, { roughness: 0.22, metalness: 0.05, emissive: 0x1a8fa0, emissiveIntensity: 0.25 });
  [
    [-0.38, 0.0, 1.58, 0.085],
    [-0.14, 0.25, 1.62, 0.06],
    [0.1, 0.04, 1.6, 0.045],
  ].forEach(([x, y, z, r], i) => {
    const drop = new THREE.Mesh(new THREE.SphereGeometry(r, 22, 16), dropMat);
    addFloater(drop, [x, y, z], { amp: 0.1 + i * 0.02, speed: 1.15 + i * 0.12, phase: i * 1.3, spinY: 0.2 });
  });

  // yellow pill floating behind
  const pill = box(0.46, 0.18, 0.18, 0.09, M.yellow, 4);
  addFloater(pill, [1.35, 1.62, -0.7], { amp: 0.13, speed: 0.75, phase: 2.4, spinX: 0.3, spinY: 0.35, spinZ: 0.2 });

  /* ================================================================ */
  /*  INTERACTION + RENDER LOOP                                       */
  /* ================================================================ */
  const hero = stage.closest(".hero") || stage.parentElement;
  const pointer = { x: 0, y: 0 };
  const rigNow = { x: 0.05, y: -0.2 };
  const baseRotY = -0.18;
  const baseRotX = 0.05;
  let inView = true;
  let active = true;
  let size = { w: 1, h: 1 };
  let rafId = 0;
  let clockStart = performance.now();

  function readPointer(event) {
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointer.x = Math.max(-1, Math.min(1, nx));
    pointer.y = Math.max(-1, Math.min(1, ny));
  }

  function resetPointer() {
    pointer.x = 0;
    pointer.y = 0;
  }

  function resize() {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    size = { w, h };
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, DPR_CAP));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const halfFov = (FOV * Math.PI) / 360;
    const targetWidth = 6.55;
    const distForWidth = targetWidth / (2 * Math.tan(halfFov) * camera.aspect);
    const dist = Math.max(12.15, distForWidth);
    camera.position.set(0, 1.1, dist);
    camera.lookAt(0, -0.16, 0);
    camera.updateProjectionMatrix();
    render();
  }

  function render() {
    renderer.render(scene, camera);
  }

  function setBlink(eyes, t, phase) {
    const cycle = 4.2;
    const p = (t + phase) % cycle;
    let scale = 1;
    if (p > cycle - 0.16) {
      const k = (p - (cycle - 0.16)) / 0.16;
      scale = 1 - Math.sin(k * Math.PI) * 0.9;
    }
    eyes.forEach((eye) => {
      eye.scale.y = Math.max(0.1, scale);
    });
  }

  function tick(now) {
    rafId = requestAnimationFrame(tick);
    if (!active) return;

    const t = (now - clockStart) / 1000;
    const scrollProgress = Math.max(0, Math.min(1.25, window.scrollY / Math.max(hero ? hero.offsetHeight : 800, 1)));

    const goalY = baseRotY + pointer.x * 0.34 + scrollProgress * 0.55;
    const goalX = baseRotX + pointer.y * 0.12 + scrollProgress * 0.11;
    rigNow.y += (goalY - rigNow.y) * 0.055;
    rigNow.x += (goalX - rigNow.x) * 0.055;
    rig.rotation.y = rigNow.y;
    rig.rotation.x = rigNow.x;

    world.position.y = Math.sin(t * 0.55) * 0.045;

    laptop.position.y = laptopBaseY + Math.sin(t * 0.95) * 0.05;
    laptop.rotation.z = Math.sin(t * 0.6) * 0.012;

    printer.position.y = printerBaseY + Math.sin(t * 0.85 + 1.3) * 0.045;
    printer.rotation.y = printerBaseRotY + Math.sin(t * 0.5 + 0.4) * 0.06;

    cartridge.position.y = cartBaseY + Math.sin(t * 1.2 + 0.8) * 0.06;
    cartridge.rotation.z = -0.1 + Math.sin(t * 0.8 + 0.5) * 0.055;
    cartridge.rotation.y = 0.34 + Math.sin(t * 0.65) * 0.08;

    halo.rotation.z = t * 0.055;
    haloTwo.rotation.z = -t * 0.035;
    halo.position.y = 0.15 + Math.sin(t * 0.6 + 0.8) * 0.05;

    outSheet.position.z = 0.87 + Math.sin(t * 1.15) * 0.025;
    rearPaper.rotation.x = -0.21 + Math.sin(t * 0.9 + 0.5) * 0.025;

    setBlink(lapEyes, t, 0.4);
    setBlink(printEyes, t, 2.1);

    for (const f of floaters) {
      f.mesh.position.y = f.baseY + Math.sin(t * f.speed + f.phase) * f.amp;
      f.mesh.rotation.x = f.rx + t * f.spinX;
      f.mesh.rotation.y = f.ry + t * f.spinY;
      f.mesh.rotation.z = f.rz + t * f.spinZ;
    }

    render();
  }

  function start() {
    resize();
    stage.classList.add("is-ready");
    if (reducedMotion) {
      rig.rotation.set(baseRotX, baseRotY, 0);
      render();
      return;
    }
    clockStart = performance.now();
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(tick);
  }

  hero?.addEventListener("pointermove", readPointer, { passive: true });
  hero?.addEventListener("pointerleave", resetPointer, { passive: true });

  const ro = new ResizeObserver(() => resize());
  ro.observe(stage);

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          inView = entry.isIntersecting;
        });
        active = inView && !document.hidden;
      },
      { rootMargin: "120px 0px 120px 0px", threshold: 0.01 }
    );
    io.observe(stage);
  }

  // Pause the loop while the tab is hidden; resume it when the tab returns.
  document.addEventListener("visibilitychange", () => {
    active = inView && !document.hidden;
  });

  // First render as soon as possible so the stage never looks empty.
  requestAnimationFrame(start);
}
