import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export function detectSoftwareGl(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function createMuseumRenderer(
  container: HTMLElement,
  isSoftwareGl: boolean
): THREE.WebGLRenderer {
  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
    alpha: false,
    preserveDrawingBuffer: true,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.setPixelRatio(
    isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
  );
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setSize(container.clientWidth || 800, container.clientHeight || 500);
  container.appendChild(renderer.domElement);
  return renderer;
}

export function attachStudioEnvironment(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene
): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTexture;
  pmrem.dispose();
  return envTexture;
}

export function scheduleSoftwareFrame(
  renderer: THREE.WebGLRenderer,
  cb: () => void,
  setTimer: (id: number) => void
) {
  try {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    if (gl && typeof gl.fenceSync === 'function') {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          setTimer(window.setTimeout(poll, 5));
        } else {
          if (sync) gl.deleteSync(sync);
          setTimer(window.setTimeout(cb, 80));
        }
      };
      setTimer(window.setTimeout(poll, 5));
      return;
    }
  } catch {
    // Fallback below if fenceSync is unavailable
  }
  setTimer(window.setTimeout(cb, 90));
}

export function createMarbleTexture(
  baseHex = '#F5F0E6',
  veinHex = '#C8B8D8',
  goldVeinHex = '#D2BA8A',
  repeat = 4
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle tile seams
  ctx.strokeStyle = 'rgba(130, 112, 102, 0.14)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 512; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Organic marble veins
  for (let v = 0; v < 16; v++) {
    ctx.beginPath();
    let x = (v * 73) % 512;
    let y = (v * 41) % 512;
    ctx.moveTo(x, y);
    ctx.strokeStyle = v % 3 === 0 ? goldVeinHex : veinHex;
    ctx.globalAlpha = v % 3 === 0 ? 0.14 : 0.18;
    ctx.lineWidth = 1 + (v % 3) * 0.7;
    for (let s = 0; s < 7; s++) {
      x += Math.sin(v + s * 1.1) * 44 + 28;
      y += Math.cos(v * 0.7 + s) * 38 + 20;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  return tex;
}

export function createContactShadowMaterial(opacity = 0.35): THREE.MeshBasicMaterial {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 62);
  grad.addColorStop(0, `rgba(28, 18, 36, ${opacity})`);
  grad.addColorStop(0.6, `rgba(28, 18, 36, ${opacity * 0.35})`);
  grad.addColorStop(1, 'rgba(28, 18, 36, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  return new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
  });
}

/**
 * Composite 6-part classical marble column (bottom-center pivot at y = 0).
 */
export function createMuseumColumn(
  height = 5.4,
  marbleMat: THREE.Material,
  goldMat: THREE.Material
): THREE.Group {
  const group = new THREE.Group();

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.28, 0.95), marbleMat);
  plinth.position.y = 0.14;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  group.add(plinth);

  const torusBase = new THREE.Mesh(
    new THREE.TorusGeometry(0.34, 0.06, 10, 20),
    goldMat
  );
  torusBase.rotation.x = Math.PI / 2;
  torusBase.position.y = 0.31;
  group.add(torusBase);

  const shaftH = height - 0.85;
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.34, shaftH, 16),
    marbleMat
  );
  shaft.position.y = 0.32 + shaftH / 2;
  shaft.castShadow = true;
  shaft.receiveShadow = true;
  group.add(shaft);

  const neckRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.29, 0.04, 10, 20),
    goldMat
  );
  neckRing.rotation.x = Math.PI / 2;
  neckRing.position.y = height - 0.52;
  group.add(neckRing);

  const echinus = new THREE.Mesh(
    new THREE.CylinderGeometry(0.44, 0.29, 0.24, 16),
    marbleMat
  );
  echinus.position.y = height - 0.36;
  group.add(echinus);

  const abacus = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.22, 0.96), marbleMat);
  abacus.position.y = height - 0.11;
  group.add(abacus);

  return group;
}

/**
 * Composite champagne-gold & crystal chandelier (top-center pivot at y = 0).
 */
export function createChandelier(
  goldMat: THREE.Material,
  glowMat: THREE.Material
): THREE.Group {
  const group = new THREE.Group();

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.3, 10), goldMat);
  stem.position.y = -0.65;
  group.add(stem);

  const ringOuter = new THREE.Mesh(
    new THREE.TorusGeometry(1.15, 0.04, 10, 28),
    goldMat
  );
  ringOuter.rotation.x = Math.PI / 2;
  ringOuter.position.y = -1.3;
  group.add(ringOuter);

  const ringInner = new THREE.Mesh(
    new THREE.TorusGeometry(0.62, 0.03, 8, 22),
    goldMat
  );
  ringInner.rotation.x = Math.PI / 2;
  ringInner.position.y = -1.05;
  group.add(ringInner);

  const candleGeo = new THREE.CylinderGeometry(0.035, 0.045, 0.22, 8);
  const flameGeo = new THREE.SphereGeometry(0.06, 8, 8);

  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const x = Math.cos(angle) * 1.15;
    const z = Math.sin(angle) * 1.15;

    const candle = new THREE.Mesh(candleGeo, goldMat);
    candle.position.set(x, -1.19, z);
    group.add(candle);

    const flame = new THREE.Mesh(flameGeo, glowMat);
    flame.position.set(x, -1.04, z);
    group.add(flame);
  }

  return group;
}

/**
 * Composite 3D Sunflower (bottom-center pivot at y = 0).
 */
export function createSunflowerGroup(scale = 1): THREE.Group {
  const group = new THREE.Group();

  const stemMat = new THREE.MeshStandardMaterial({
    color: 0x4b6e3a,
    roughness: 0.78,
    metalness: 0.05,
  });
  const centerMat = new THREE.MeshStandardMaterial({
    color: 0x3b2316,
    roughness: 0.9,
    metalness: 0.02,
  });
  const petalMat = new THREE.MeshStandardMaterial({
    color: 0xf4b932,
    emissive: 0x332000,
    emissiveIntensity: 0.18,
    roughness: 0.48,
    metalness: 0.05,
  });

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.038, 1.15, 8), stemMat);
  stem.position.y = 0.575;
  group.add(stem);

  const leafGeo = new THREE.SphereGeometry(0.14, 8, 6);
  const leaf1 = new THREE.Mesh(leafGeo, stemMat);
  leaf1.scale.set(1.5, 0.25, 0.75);
  leaf1.position.set(0.14, 0.48, 0);
  leaf1.rotation.z = 0.45;
  group.add(leaf1);

  const leaf2 = new THREE.Mesh(leafGeo, stemMat);
  leaf2.scale.set(1.4, 0.25, 0.75);
  leaf2.position.set(-0.14, 0.72, 0.05);
  leaf2.rotation.z = -0.45;
  group.add(leaf2);

  const head = new THREE.Group();
  head.position.set(0, 1.16, 0.02);
  head.rotation.x = -0.25;

  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.07, 16), centerMat);
  disc.rotation.x = Math.PI / 2;
  head.add(disc);

  const petalGeo = new THREE.SphereGeometry(0.085, 8, 6);
  for (let i = 0; i < 14; i++) {
    const angle = (i / 14) * Math.PI * 2;
    const p = new THREE.Mesh(petalGeo, petalMat);
    p.scale.set(0.55, 1.65, 0.22);
    p.position.set(Math.cos(angle) * 0.24, Math.sin(angle) * 0.24, -0.01);
    p.rotation.z = angle - Math.PI / 2;
    head.add(p);
  }

  group.add(head);
  group.scale.setScalar(scale);
  return group;
}

/**
 * Composite Lavender Urn Planter (bottom-center pivot at y = 0).
 */
export function createLavenderPlanterGroup(
  urnMat: THREE.Material,
  goldMat: THREE.Material
): THREE.Group {
  const group = new THREE.Group();

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.16, 14), urnMat);
  base.position.y = 0.08;
  group.add(base);

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.24, 0.56, 16), urnMat);
  body.position.y = 0.44;
  group.add(body);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.04, 8, 20), goldMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.72;
  group.add(rim);

  const stemMat = new THREE.MeshStandardMaterial({ color: 0x5c7356, roughness: 0.8 });
  const floretMat = new THREE.MeshStandardMaterial({
    color: 0xa989d1,
    emissive: 0x452d66,
    emissiveIntensity: 0.22,
    roughness: 0.55,
  });

  const stalkGeo = new THREE.CylinderGeometry(0.012, 0.016, 0.55, 6);
  const budGeo = new THREE.ConeGeometry(0.045, 0.22, 7);

  for (let i = 0; i < 11; i++) {
    const angle = (i / 11) * Math.PI * 2;
    const radius = i % 2 === 0 ? 0.18 : 0.09;
    const tilt = i % 2 === 0 ? 0.24 : 0.1;

    const sprig = new THREE.Group();
    sprig.position.set(Math.cos(angle) * radius, 0.72, Math.sin(angle) * radius);
    sprig.rotation.z = -Math.cos(angle) * tilt;
    sprig.rotation.x = Math.sin(angle) * tilt;

    const stalk = new THREE.Mesh(stalkGeo, stemMat);
    stalk.position.y = 0.26;
    sprig.add(stalk);

    const bud = new THREE.Mesh(budGeo, floretMat);
    bud.position.y = 0.52;
    sprig.add(bud);

    group.add(sprig);
  }

  return group;
}

/**
 * Composite 10+ part Luxury Range Rover-inspired SUV (bottom-center pivot at y = 0).
 */
export function createLuxurySuvGroup(isSoftwareGl: boolean): THREE.Group {
  const car = new THREE.Group();

  const bodyPaint = new THREE.MeshPhysicalMaterial({
    color: 0xd8d0dc, // Satin pearl lavender-silver
    metalness: 0.55,
    roughness: 0.24,
    clearcoat: 1.0,
    clearcoatRoughness: 0.12,
  });
  const roofBlack = new THREE.MeshPhysicalMaterial({
    color: 0x1e1924,
    metalness: 0.35,
    roughness: 0.18,
    clearcoat: 0.9,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x201a28,
    metalness: 0.1,
    roughness: 0.08,
    transparent: true,
    opacity: isSoftwareGl ? 0.75 : 0.85,
  });
  const goldTrim = new THREE.MeshStandardMaterial({
    color: 0xc6a36a,
    metalness: 0.88,
    roughness: 0.22,
  });
  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x1a181c,
    roughness: 0.86,
    metalness: 0.05,
  });
  const alloyMat = new THREE.MeshStandardMaterial({
    color: 0xd9d4de,
    metalness: 0.92,
    roughness: 0.18,
  });
  const ledHeadMat = new THREE.MeshBasicMaterial({ color: 0xfff3d6 });
  const ledTailMat = new THREE.MeshBasicMaterial({ color: 0xe26a7a });

  // Lower chassis skirt
  const skirt = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.22, 4.34), roofBlack);
  skirt.position.set(0, 0.36, 0);
  car.add(skirt);

  // Main sculpted lower body hull
  const bodyHull = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.56, 4.46), bodyPaint);
  bodyHull.position.set(0, 0.74, 0);
  bodyHull.castShadow = true;
  car.add(bodyHull);

  // Clamshell hood with slight forward taper
  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.14, 1.46), bodyPaint);
  hood.position.set(0, 1.04, 1.45);
  hood.rotation.x = 0.04;
  car.add(hood);

  // Sculpted sloped-pillar greenhouse (ExtrudeGeometry side silhouette)
  const cabinShape = new THREE.Shape();
  cabinShape.moveTo(-1.55, 0);
  cabinShape.lineTo(1.05, 0);
  cabinShape.lineTo(0.45, 0.58);
  cabinShape.lineTo(-1.32, 0.58);
  cabinShape.closePath();

  const cabinGeo = new THREE.ExtrudeGeometry(cabinShape, {
    depth: 1.72,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 2,
  });
  cabinGeo.center();
  // Rotate so side profile aligns along Z axis
  cabinGeo.rotateY(Math.PI / 2);

  const cabin = new THREE.Mesh(cabinGeo, glassMat);
  cabin.position.set(0, 1.32, -0.36);
  car.add(cabin);

  // Floating black contrast roof
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.08, 1.98), roofBlack);
  roof.position.set(0, 1.63, -0.58);
  roof.castShadow = true;
  car.add(roof);

  // Signature horizontal luxury grille + satin gold surround
  const grilleFrame = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.28, 0.08), roofBlack);
  grilleFrame.position.set(0, 0.84, 2.24);
  car.add(grilleFrame);

  for (let slat = -1; slat <= 1; slat++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.035, 0.1), goldTrim);
    bar.position.set(0, 0.84 + slat * 0.08, 2.25);
    car.add(bar);
  }

  // Front & rear signature LED lightbars + wheel arch flares
  const archGeo = new THREE.TorusGeometry(0.46, 0.06, 8, 18, Math.PI);
  for (const side of [-1, 1]) {
    const headlight = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 0.09, 0.09),
      ledHeadMat
    );
    headlight.position.set(side * 0.74, 0.88, 2.24);
    car.add(headlight);

    const taillight = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.18, 0.09),
      ledTailMat
    );
    taillight.position.set(side * 0.78, 0.9, -2.24);
    car.add(taillight);

    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.11, 0.22), roofBlack);
    mirror.position.set(side * 1.03, 1.13, 0.56);
    car.add(mirror);

    // Wheel arch flares
    for (const wz of [1.38, -1.38]) {
      const arch = new THREE.Mesh(archGeo, roofBlack);
      arch.rotation.y = Math.PI / 2;
      arch.position.set(side * 0.96, 0.42, wz);
      car.add(arch);
    }
  }

  // 4 multi-part wheels (tire + alloy rim + gold center cap)
  const wheelCoords: [number, number][] = [
    [-0.95, 1.38],
    [0.95, 1.38],
    [-0.95, -1.38],
    [0.95, -1.38],
  ];
  const tireGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.26, 20);
  const rimGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.28, 16);
  const hubGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.3, 12);

  for (const [wx, wz] of wheelCoords) {
    const wheel = new THREE.Group();
    wheel.position.set(wx, 0.38, wz);

    const tire = new THREE.Mesh(tireGeo, tireMat);
    tire.rotation.z = Math.PI / 2;
    tire.castShadow = true;
    wheel.add(tire);

    const rim = new THREE.Mesh(rimGeo, alloyMat);
    rim.rotation.z = Math.PI / 2;
    wheel.add(rim);

    const hub = new THREE.Mesh(hubGeo, goldTrim);
    hub.rotation.z = Math.PI / 2;
    wheel.add(hub);

    car.add(wheel);
  }

  return car;
}

/**
 * Composite 6-part Museum Velvet Gallery Bench (bottom-center pivot at y = 0).
 */
export function createVelvetBenchGroup(
  goldMat: THREE.Material,
  woodMat: THREE.Material
): THREE.Group {
  const bench = new THREE.Group();

  const velvetMat = new THREE.MeshStandardMaterial({
    color: 0x7b5f9e,
    roughness: 0.78,
    metalness: 0.04,
  });

  // Base frame apron
  const apron = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.1, 0.76), woodMat);
  apron.position.y = 0.34;
  bench.add(apron);

  // Upholstered tufted cushion
  const cushion = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.16, 0.8), velvetMat);
  cushion.position.y = 0.46;
  cushion.castShadow = true;
  bench.add(cushion);

  // Gold piping trim around cushion
  const trim = new THREE.Mesh(new THREE.BoxGeometry(2.22, 0.03, 0.82), goldMat);
  trim.position.y = 0.395;
  bench.add(trim);

  // 4 turned legs with brass ferrules
  const legGeo = new THREE.CylinderGeometry(0.04, 0.028, 0.34, 10);
  const footGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.06, 10);
  const offsets: [number, number][] = [
    [-0.95, -0.3],
    [0.95, -0.3],
    [-0.95, 0.3],
    [0.95, 0.3],
  ];
  for (const [lx, lz] of offsets) {
    const leg = new THREE.Mesh(legGeo, woodMat);
    leg.position.set(lx, 0.17, lz);
    bench.add(leg);

    const foot = new THREE.Mesh(footGeo, goldMat);
    foot.position.set(lx, 0.03, lz);
    bench.add(foot);
  }

  return bench;
}

/**
 * Gold-framed gallery wall painting with procedural painterly canvas + brass picture sconce.
 */
export function createFramedGalleryPainting(
  palette: [string, string, string],
  goldMat: THREE.Material,
  seed: number
): { group: THREE.Group; texture: THREE.CanvasTexture } {
  const group = new THREE.Group();

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 256, 320);
  grad.addColorStop(0, palette[0]);
  grad.addColorStop(0.55, palette[1]);
  grad.addColorStop(1, palette[2]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 320);

  // Painterly impressionist strokes (sunflower / lavender botanicals)
  for (let i = 0; i < 18; i++) {
    ctx.beginPath();
    const cx = 42 + ((i * 53 + seed * 19) % 172);
    const cy = 54 + ((i * 37 + seed * 29) % 212);
    ctx.arc(cx, cy, 12 + (i % 4) * 7, 0, Math.PI * 2);
    ctx.fillStyle = i % 3 === 0 ? 'rgba(244, 198, 72, 0.38)' : 'rgba(255, 248, 238, 0.25)';
    ctx.fill();
  }

  ctx.strokeStyle = 'rgba(198, 163, 106, 0.5)';
  ctx.lineWidth = 4;
  ctx.strokeRect(14, 14, 228, 292);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.42, 1.78, 0.08), goldMat);
  group.add(frame);

  const artPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.2, 1.56),
    new THREE.MeshStandardMaterial({ map: texture, roughness: 0.55 })
  );
  artPlane.position.z = 0.045;
  group.add(artPlane);

  // Brass picture sconce light bar above frame
  const sconceArm = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.26), goldMat);
  sconceArm.position.set(0, 0.98, 0.14);
  group.add(sconceArm);

  const sconceHood = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.07, 0.12), goldMat);
  sconceHood.position.set(0, 0.98, 0.26);
  group.add(sconceHood);

  const bulbStrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.03, 0.06),
    new THREE.MeshBasicMaterial({ color: 0xffe6b0 })
  );
  bulbStrip.position.set(0, 0.94, 0.26);
  group.add(bulbStrip);

  return { group, texture };
}

