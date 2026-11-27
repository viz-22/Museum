import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomId } from '../../types/museum';
import {
  attachStudioEnvironment,
  createChandelier,
  createContactShadowMaterial,
  createFramedGalleryPainting,
  createLavenderPlanterGroup,
  createMarbleTexture,
  createMuseumColumn,
  createMuseumRenderer,
  createSunflowerGroup,
  createVelvetBenchGroup,
  detectSoftwareGl,
  scheduleSoftwareFrame,
} from './threeUtils';

interface Lobby3DSceneProps {
  secretUnlocked: boolean;
  simplifiedMode: boolean;
  reducedMotion: boolean;
  onSelectRoom: (room: RoomId) => void;
  onHoverRoom?: (room: RoomId | null) => void;
}

const PORTAL_DEFS: { id: RoomId; angle: number; color: number }[] = [
  { id: 'room-01', angle: -1.15, color: 0xf0d69b },
  { id: 'room-02', angle: -0.69, color: 0xe7c6d0 },
  { id: 'room-03', angle: -0.23, color: 0xd9c7eb },
  { id: 'room-04', angle: 0.23, color: 0xcfe2eb },
  { id: 'room-05', angle: 0.69, color: 0xe6cfa8 },
  { id: 'room-06', angle: 1.15, color: 0xb69ad6 },
];

export const Lobby3DScene: React.FC<Lobby3DSceneProps> = ({
  secretUnlocked,
  simplifiedMode,
  reducedMotion,
  onSelectRoom,
  onHoverRoom,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const secretRef = useRef(secretUnlocked);
  const reducedRef = useRef(reducedMotion);
  const onSelectRef = useRef(onSelectRoom);
  const onHoverRef = useRef(onHoverRoom);

  useEffect(() => {
    secretRef.current = secretUnlocked;
  }, [secretUnlocked]);
  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);
  useEffect(() => {
    onSelectRef.current = onSelectRoom;
  }, [onSelectRoom]);
  useEffect(() => {
    onHoverRef.current = onHoverRoom;
  }, [onHoverRoom]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl() || simplifiedMode;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = createMuseumRenderer(container, isSoftwareGl);
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xdfd4c6);
    scene.fog = new THREE.FogExp2(0xdfd4c6, 0.018);

    const aspect = (container.clientWidth || 800) / (container.clientHeight || 500);
    const camera = new THREE.PerspectiveCamera(
      aspect < 1 ? 60 : 48,
      aspect,
      0.1,
      90
    );
    camera.position.set(0, 2.5, aspect < 1 ? 11.4 : 9.6);

    const envMap = attachStudioEnvironment(renderer, scene);

    // Warm sunlit gallery lighting + soft lavender skylight bounce
    const hemi = new THREE.HemisphereLight(0xfff9ee, 0x6f558f, 1.15);
    scene.add(hemi);

    const sunLight = new THREE.DirectionalLight(0xfff0d4, 2.2);
    sunLight.position.set(5, 13, 8);
    sunLight.castShadow = !isSoftwareGl;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.camera.left = -12;
    sunLight.shadow.camera.right = 12;
    sunLight.shadow.camera.top = 12;
    sunLight.shadow.camera.bottom = -12;
    scene.add(sunLight);

    const warmChandelierFill = new THREE.PointLight(0xffdf9e, 2.8, 22, 1.3);
    warmChandelierFill.position.set(0, 5.2, 0);
    scene.add(warmChandelierFill);

    const lavenderFill = new THREE.PointLight(0xb69ad6, 2.2, 26, 1.3);
    lavenderFill.position.set(-5.5, 4.2, 2.5);
    scene.add(lavenderFill);

    // Polished veined marble floor + inlaid medallion rings
    const marbleTex = createMarbleTexture('#EFE7DA', '#A48CC4', '#C6A36A', 6);
    marbleTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: marbleTex,
      roughness: 0.22,
      metalness: 0.08,
    });
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0xf7f2e8,
      roughness: 0.45,
      metalness: 0.04,
    });
    const wallPlasterMat = new THREE.MeshStandardMaterial({
      color: 0xece3d5,
      roughness: 0.65,
      metalness: 0.02,
      side: THREE.BackSide,
    });
    const wainscotMat = new THREE.MeshStandardMaterial({
      color: 0xd9cde3,
      roughness: 0.52,
      metalness: 0.05,
      side: THREE.BackSide,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xc6a36a,
      metalness: 0.88,
      roughness: 0.22,
    });
    const walnutMat = new THREE.MeshStandardMaterial({
      color: 0x49372d,
      roughness: 0.48,
      metalness: 0.1,
    });

    const floor = new THREE.Mesh(new THREE.CircleGeometry(18, 48), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Radial marble floor inlay rings + lavender runner carpet
    const inlayMat = new THREE.MeshStandardMaterial({
      color: 0xc6a36a,
      metalness: 0.72,
      roughness: 0.3,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    for (const r of [2.6, 5.2, 7.6]) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.07, 56), inlayMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.015;
      scene.add(ring);
    }

    const runnerMat = new THREE.MeshStandardMaterial({
      color: 0x6f558f,
      roughness: 0.88,
      metalness: 0.02,
    });
    const runner = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.025, 6.2), runnerMat);
    runner.position.set(0, 0.014, 5.2);
    runner.receiveShadow = true;
    scene.add(runner);

    // Grand Parisian Rotunda Enclosure Wall + Wainscoting + Cornice + Coffered Skylight
    const rotundaCenterZ = 1.4;
    const wallRadius = 11.4;
    const rotundaWall = new THREE.Mesh(
      new THREE.CylinderGeometry(wallRadius, wallRadius, 8.6, 56, 1, true),
      wallPlasterMat
    );
    rotundaWall.position.set(0, 4.3, rotundaCenterZ);
    scene.add(rotundaWall);

    const wainscot = new THREE.Mesh(
      new THREE.CylinderGeometry(wallRadius - 0.06, wallRadius - 0.06, 1.55, 56, 1, true),
      wainscotMat
    );
    wainscot.position.set(0, 0.775, rotundaCenterZ);
    scene.add(wainscot);

    const dadoRing = new THREE.Mesh(
      new THREE.TorusGeometry(wallRadius - 0.1, 0.07, 10, 56),
      goldMat
    );
    dadoRing.rotation.x = Math.PI / 2;
    dadoRing.position.set(0, 1.56, rotundaCenterZ);
    scene.add(dadoRing);

    const corniceRing = new THREE.Mesh(
      new THREE.TorusGeometry(wallRadius - 0.14, 0.14, 12, 56),
      goldMat
    );
    corniceRing.rotation.x = Math.PI / 2;
    corniceRing.position.set(0, 7.6, rotundaCenterZ);
    scene.add(corniceRing);

    // Coffered Skylight Oculus Ceiling Dome overhead
    const ceilingRing = new THREE.Mesh(
      new THREE.RingGeometry(4.4, wallRadius, 48),
      new THREE.MeshStandardMaterial({
        color: 0xf3ece0,
        roughness: 0.6,
        side: THREE.DoubleSide,
      })
    );
    ceilingRing.rotation.x = Math.PI / 2;
    ceilingRing.position.set(0, 7.8, rotundaCenterZ);
    scene.add(ceilingRing);

    const oculusRim = new THREE.Mesh(
      new THREE.TorusGeometry(4.4, 0.12, 12, 48),
      goldMat
    );
    oculusRim.rotation.x = Math.PI / 2;
    oculusRim.position.set(0, 7.78, rotundaCenterZ);
    scene.add(oculusRim);

    const skylightGlass = new THREE.Mesh(
      new THREE.CircleGeometry(4.4, 36),
      new THREE.MeshBasicMaterial({ color: 0xfff4df, side: THREE.DoubleSide })
    );
    skylightGlass.rotation.x = Math.PI / 2;
    skylightGlass.position.set(0, 7.95, rotundaCenterZ);
    scene.add(skylightGlass);

    // Radial skylight ribs
    for (let rIdx = 0; rIdx < 6; rIdx++) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.08, 0.09), goldMat);
      rib.position.set(0, 7.86, rotundaCenterZ);
      rib.rotation.y = (rIdx / 6) * Math.PI;
      scene.add(rib);
    }

    // Central sunflower installation on tiered marble plinth
    const centerPlinth = new THREE.Group();
    const plinthStep = new THREE.Mesh(
      new THREE.CylinderGeometry(1.55, 1.72, 0.14, 28),
      stoneMat
    );
    plinthStep.position.y = 0.07;
    plinthStep.receiveShadow = true;
    centerPlinth.add(plinthStep);

    const plinthBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.32, 0.28, 28),
      stoneMat
    );
    plinthBase.position.y = 0.28;
    plinthBase.receiveShadow = true;
    centerPlinth.add(plinthBase);

    const plinthCollar = new THREE.Mesh(
      new THREE.TorusGeometry(1.14, 0.048, 10, 28),
      goldMat
    );
    plinthCollar.rotation.x = Math.PI / 2;
    plinthCollar.position.y = 0.43;
    centerPlinth.add(plinthCollar);

    const contactMat = createContactShadowMaterial(0.32);
    const centerShadow = new THREE.Mesh(new THREE.CircleGeometry(1.9, 28), contactMat);
    centerShadow.rotation.x = -Math.PI / 2;
    centerShadow.position.y = 0.018;
    centerPlinth.add(centerShadow);

    const centerSunflowers: THREE.Group[] = [];
    const sfOffsets: [number, number, number, number][] = [
      [0, 0, 1.34, 0],
      [-0.38, 0.24, 1.04, 0.4],
      [0.38, 0.22, 1.07, -0.45],
      [-0.28, -0.32, 0.98, 0.9],
      [0.32, -0.28, 1.0, -0.8],
    ];
    for (const [sx, sz, scale, rotY] of sfOffsets) {
      const sf = createSunflowerGroup(scale);
      sf.position.set(sx, 0.42, sz);
      sf.rotation.y = rotY;
      centerPlinth.add(sf);
      centerSunflowers.push(sf);
    }
    scene.add(centerPlinth);

    // Overhead Chandelier suspended beneath skylight oculus
    const chandelier = createChandelier(
      goldMat,
      new THREE.MeshBasicMaterial({ color: 0xffe4ad })
    );
    chandelier.position.set(0, 7.1, 0.4);
    scene.add(chandelier);

    // Museum Velvet Gallery Benches flanking the center plinth
    const benchConfigs: { pos: [number, number, number]; rotY: number }[] = [
      { pos: [-3.4, 0, 2.4], rotY: 0.45 },
      { pos: [3.4, 0, 2.4], rotY: -0.45 },
    ];
    for (const cfg of benchConfigs) {
      const bench = createVelvetBenchGroup(goldMat, walnutMat);
      bench.position.set(...cfg.pos);
      bench.rotation.y = cfg.rotY;
      scene.add(bench);

      const benchShadow = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.1), contactMat);
      benchShadow.rotation.x = -Math.PI / 2;
      benchShadow.rotation.z = cfg.rotY;
      benchShadow.position.set(cfg.pos[0], 0.016, cfg.pos[2]);
      scene.add(benchShadow);
    }

    // Classical Rotunda Columns + 6 Exhibition Portals + Wall Paintings between portals
    const interactables: THREE.Mesh[] = [];
    const artTextures: THREE.CanvasTexture[] = [];
    const radius = 8.4;

    const paintingPalettes: [string, string, string][] = [
      ['#EFE5FA', '#B69AD6', '#F2B830'],
      ['#F8E8D8', '#D6A6AE', '#8065A5'],
      ['#F9F2DA', '#E5B94E', '#B69AD6'],
      ['#E6EEF4', '#9BB7D4', '#C6A36A'],
      ['#F5E9D6', '#C6A36A', '#6F558F'],
    ];

    PORTAL_DEFS.forEach((p, idx) => {
      const px = Math.sin(p.angle) * radius;
      const pz = -Math.cos(p.angle) * radius + rotundaCenterZ;

      // Flanking column
      const col = createMuseumColumn(5.6, stoneMat, goldMat);
      const colAngle = p.angle - 0.23;
      col.position.set(
        Math.sin(colAngle) * (radius - 0.2),
        0,
        -Math.cos(colAngle) * (radius - 0.2) + rotundaCenterZ
      );
      scene.add(col);

      // Portal arch assembly
      const portalGroup = new THREE.Group();
      portalGroup.position.set(px, 0, pz);
      portalGroup.lookAt(0, 0, rotundaCenterZ);

      const frameOuter = new THREE.Mesh(
        new THREE.BoxGeometry(2.14, 3.66, 0.24),
        stoneMat
      );
      frameOuter.position.y = 1.83;
      portalGroup.add(frameOuter);

      const goldBorder = new THREE.Mesh(
        new THREE.BoxGeometry(1.78, 3.28, 0.27),
        goldMat
      );
      goldBorder.position.y = 1.74;
      portalGroup.add(goldBorder);

      // Classical arch pediment header above portal
      const pediment = new THREE.Mesh(
        new THREE.BoxGeometry(2.38, 0.18, 0.34),
        goldMat
      );
      pediment.position.y = 3.74;
      portalGroup.add(pediment);

      const glowPanelMat = new THREE.MeshStandardMaterial({
        color: p.color,
        emissive: p.color,
        emissiveIntensity: 0.38,
        roughness: 0.3,
      });
      const portalDoor = new THREE.Mesh(
        new THREE.BoxGeometry(1.52, 3.02, 0.3),
        glowPanelMat
      );
      portalDoor.position.y = 1.66;
      portalDoor.userData = { roomId: p.id, baseColor: p.color };
      portalGroup.add(portalDoor);
      interactables.push(portalDoor);

      // Lavender planter urn near alternating portals
      if (idx % 2 === 0) {
        const urn = createLavenderPlanterGroup(stoneMat, goldMat);
        urn.position.set(1.38, 0, 0.42);
        urn.scale.setScalar(0.76);
        portalGroup.add(urn);
      }

      scene.add(portalGroup);

      // Framed wall painting with brass picture light on the outer rotunda wall bay
      if (idx < paintingPalettes.length) {
        const artAngle = p.angle + 0.23;
        const wallDist = wallRadius - 0.25;
        const { group: painting, texture } = createFramedGalleryPainting(
          paintingPalettes[idx],
          goldMat,
          idx + 1
        );
        painting.position.set(
          Math.sin(artAngle) * wallDist,
          3.15,
          -Math.cos(artAngle) * wallDist + rotundaCenterZ
        );
        painting.lookAt(0, 3.15, rotundaCenterZ);
        scene.add(painting);
        artTextures.push(texture);
      }
    });

    // Final right-side closing column
    const endCol = createMuseumColumn(5.6, stoneMat, goldMat);
    endCol.position.set(
      Math.sin(1.38) * (radius - 0.2),
      0,
      -Math.cos(1.38) * (radius - 0.2) + rotundaCenterZ
    );
    scene.add(endCol);

    // Extra side flanking gallery paintings along side bays for cozy immersive depth
    for (const sideAngle of [-1.72, 1.72]) {
      const wallDist = wallRadius - 0.25;
      const { group: sideArt, texture } = createFramedGalleryPainting(
        ['#EFE5FA', '#C6A36A', '#F8F5EF'],
        goldMat,
        sideAngle > 0 ? 11 : 7
      );
      sideArt.position.set(
        Math.sin(sideAngle) * wallDist,
        3.15,
        -Math.cos(sideAngle) * wallDist + rotundaCenterZ
      );
      sideArt.lookAt(0, 3.15, rotundaCenterZ);
      scene.add(sideArt);
      artTextures.push(texture);
    }

    // Subtle floating golden dust motes in skylight shafts
    const dustCount = isSoftwareGl ? 36 : 70;
    const dustGeo = new THREE.BufferGeometry();
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.sin(i * 1.9) * 0.5 + (Math.random() - 0.5)) * 9;
      dustPositions[i * 3 + 1] = 0.8 + Math.random() * 5.2;
      dustPositions[i * 3 + 2] = -4 + Math.random() * 10;
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xf4d284,
      size: 0.06,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    // Hidden 7th Golden Door (centered behind central sunflower installation)
    const secretGroup = new THREE.Group();
    secretGroup.position.set(0, 0, -7.8);
    const secretFrame = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 3.8, 0.28),
      goldMat
    );
    secretFrame.position.y = 1.9;
    secretGroup.add(secretFrame);

    const secretPortalMat = new THREE.MeshStandardMaterial({
      color: 0xffe09c,
      emissive: 0xc6a36a,
      emissiveIntensity: 0.85,
      roughness: 0.2,
      metalness: 0.4,
    });
    const secretDoor = new THREE.Mesh(
      new THREE.BoxGeometry(1.72, 3.35, 0.34),
      secretPortalMat
    );
    secretDoor.position.y = 1.75;
    secretDoor.userData = { roomId: 'secret-07' as RoomId, isSecret: true };
    secretGroup.add(secretDoor);

    const secretLight = new THREE.PointLight(0xffd782, 0, 12, 1.4);
    secretLight.position.set(0, 2.2, 1.4);
    secretGroup.add(secretLight);

    secretGroup.visible = secretRef.current;
    scene.add(secretGroup);
    interactables.push(secretDoor);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerX = 0;
    let pointerY = 0;
    let walkX = 0;
    let walkZ = aspect < 1 ? 10.6 : 9.4;
    const keys: Record<string, boolean> = {};
    let hoveredMesh: THREE.Mesh | null = null;
    let lastRaycast = 0;

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      keys[e.code] = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys[e.code] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      pointerX = pointer.x;
      pointerY = pointer.y;
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
      const now = performance.now();
      if (now - lastRaycast < 65) return;
      lastRaycast = now;

      raycaster.setFromCamera(pointer, camera);
      const visibleInteractables = secretRef.current
        ? interactables
        : interactables.filter((m) => !m.userData.isSecret);
      const hits = raycaster.intersectObjects(visibleInteractables, false);

      if (hoveredMesh && (!hits.length || hits[0].object !== hoveredMesh)) {
        const mat = hoveredMesh.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = hoveredMesh.userData.isSecret ? 0.85 : 0.38;
        renderer.domElement.style.cursor = 'default';
        hoveredMesh = null;
        onHoverRef.current?.(null);
      }

      if (hits.length > 0) {
        const mesh = hits[0].object as THREE.Mesh;
        hoveredMesh = mesh;
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = 0.95;
        renderer.domElement.style.cursor = 'pointer';
        onHoverRef.current?.(mesh.userData.roomId as RoomId);
      }
    };

    const onClick = (e: MouseEvent) => {
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const visibleInteractables = secretRef.current
        ? interactables
        : interactables.filter((m) => !m.userData.isSecret);
      const hits = raycaster.intersectObjects(visibleInteractables, false);
      if (hits.length > 0) {
        const roomId = hits[0].object.userData.roomId as RoomId;
        if (roomId) onSelectRef.current(roomId);
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('click', onClick);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.fov = w / h < 1 ? 60 : 48;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    };
    window.addEventListener('resize', onResize);

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const elapsed = now * 0.001;

      const unlocked = secretRef.current;
      secretGroup.visible = unlocked;
      secretLight.intensity = unlocked ? 3.5 + Math.sin(elapsed * 2) * 0.6 : 0;

      // Gentle keyboard museum strolling (WASD / Arrow keys)
      const moveSpeed = 3.2 * dt;
      if (keys['KeyW'] || keys['ArrowUp']) walkZ = Math.max(2.6, walkZ - moveSpeed);
      if (keys['KeyS'] || keys['ArrowDown']) walkZ = Math.min(10.8, walkZ + moveSpeed);
      if (keys['KeyA'] || keys['ArrowLeft']) walkX = Math.max(-4.2, walkX - moveSpeed);
      if (keys['KeyD'] || keys['ArrowRight']) walkX = Math.min(4.2, walkX + moveSpeed);

      const reduced = reducedRef.current;
      const targetX = walkX + (reduced ? 0 : pointerX * 0.75);
      const targetY = 2.45 - (reduced ? 0 : pointerY * 0.22);

      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 4, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 4, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, walkZ, 4, dt);
      camera.lookAt(walkX * 0.35, 1.95, -2.6);

      if (!reduced) {
        centerSunflowers.forEach((sf, i) => {
          sf.rotation.z = Math.sin(elapsed * 0.9 + i * 0.7) * 0.04;
        });
        chandelier.rotation.y = elapsed * 0.06;
        dustPoints.rotation.y = elapsed * 0.02;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        scheduleSoftwareFrame(renderer, tick, (id) => {
          frameId = id;
        });
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('click', onClick);
      marbleTex.dispose();
      artTextures.forEach((t) => t.dispose());
      dustGeo.dispose();
      dustMat.dispose();
      envMap.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [simplifiedMode]);

  return (
    <div
      ref={mountRef}
      data-testid="lobby-3d-canvas"
      className="h-full w-full"
    />
  );
};
