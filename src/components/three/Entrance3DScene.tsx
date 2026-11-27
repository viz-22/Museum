import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  attachStudioEnvironment,
  createChandelier,
  createContactShadowMaterial,
  createLavenderPlanterGroup,
  createMarbleTexture,
  createMuseumColumn,
  createMuseumRenderer,
  createSunflowerGroup,
  detectSoftwareGl,
  scheduleSoftwareFrame,
} from './threeUtils';

interface Entrance3DSceneProps {
  doorsOpening: boolean;
  simplifiedMode: boolean;
  reducedMotion: boolean;
}

export const Entrance3DScene: React.FC<Entrance3DSceneProps> = ({
  doorsOpening,
  simplifiedMode,
  reducedMotion,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const doorsOpeningRef = useRef(doorsOpening);
  const reducedMotionRef = useRef(reducedMotion);

  useEffect(() => {
    doorsOpeningRef.current = doorsOpening;
  }, [doorsOpening]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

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
    scene.background = new THREE.Color(0x463659);
    scene.fog = new THREE.FogExp2(0x463659, 0.016);

    const aspect = (container.clientWidth || 800) / (container.clientHeight || 500);
    const camera = new THREE.PerspectiveCamera(
      aspect < 1 ? 58 : 46,
      aspect,
      0.1,
      90
    );
    camera.position.set(0, 2.45, aspect < 1 ? 13.5 : 11.4);

    const envMap = attachStudioEnvironment(renderer, scene);

    // Warm/cool contrast lighting rig
    const hemi = new THREE.HemisphereLight(0xf2e8ff, 0x5c473e, 1.45);
    scene.add(hemi);

    const sunKey = new THREE.DirectionalLight(0xffebc8, 2.6);
    sunKey.position.set(7, 11, 10);
    sunKey.castShadow = !isSoftwareGl;
    sunKey.shadow.mapSize.set(1024, 1024);
    sunKey.shadow.bias = -0.0005;
    sunKey.shadow.camera.left = -12;
    sunKey.shadow.camera.right = 12;
    sunKey.shadow.camera.top = 12;
    sunKey.shadow.camera.bottom = -12;
    scene.add(sunKey);

    const facadeWarmFill = new THREE.PointLight(0xffdfb0, 4.2, 24, 1.2);
    facadeWarmFill.position.set(0, 4.5, 5.5);
    scene.add(facadeWarmFill);

    const interiorGlow = new THREE.PointLight(0xffcf88, 3.8, 18, 1.4);
    interiorGlow.position.set(0, 3.2, -3.5);
    scene.add(interiorGlow);

    const lavenderRim = new THREE.PointLight(0xc9b0ea, 2.5, 22, 1.3);
    lavenderRim.position.set(-5, 4.2, 4);
    scene.add(lavenderRim);

    // Materials
    const marbleTex = createMarbleTexture('#F5F0E6', '#C6B4D8', '#C6A36A', 5);
    marbleTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const marbleMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: marbleTex,
      roughness: 0.25,
      metalness: 0.06,
    });
    const ivoryStoneMat = new THREE.MeshStandardMaterial({
      color: 0xf4efe6,
      roughness: 0.45,
      metalness: 0.04,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xc6a36a,
      metalness: 0.88,
      roughness: 0.22,
    });
    const walnutMat = new THREE.MeshStandardMaterial({
      color: 0x49372d,
      roughness: 0.48,
      metalness: 0.12,
    });
    const chandelierGlowMat = new THREE.MeshBasicMaterial({ color: 0xffe4ad });

    // Grand floor & classical entrance steps
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(42, 42), marbleMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    for (let s = 0; s < 3; s++) {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(10.6 - s * 0.5, 0.16, 4.4 - s * 0.5),
        ivoryStoneMat
      );
      step.position.set(0, 0.08 + s * 0.16, 0.8 - s * 0.25);
      step.receiveShadow = true;
      scene.add(step);
    }

    // Facade walls flanking the grand doorway
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(8, 7, 1.2), ivoryStoneMat);
    leftWall.position.set(-5.6, 3.5, -1.2);
    scene.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(8, 7, 1.2), ivoryStoneMat);
    rightWall.position.set(5.6, 3.5, -1.2);
    scene.add(rightWall);

    const lintel = new THREE.Mesh(new THREE.BoxGeometry(22, 4.0, 1.4), ivoryStoneMat);
    lintel.position.set(0, 6.8, -1.2);
    scene.add(lintel);

    const cornice = new THREE.Mesh(new THREE.BoxGeometry(22.4, 0.16, 1.65), goldMat);
    cornice.position.set(0, 4.92, -1.12);
    scene.add(cornice);

    // Tall classical columns
    const colPositions = [-4.2, -2.3, 2.3, 4.2];
    for (const cx of colPositions) {
      const col = createMuseumColumn(5.0, ivoryStoneMat, goldMat);
      col.position.set(cx, 0.48, -0.2);
      scene.add(col);
    }

    // Layered golden interior gallery behind the doors
    const sanctuaryBackdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 7),
      new THREE.MeshBasicMaterial({ color: 0xf7e3be })
    );
    sanctuaryBackdrop.position.set(0, 3.0, -7.2);
    scene.add(sanctuaryBackdrop);

    const innerRunner = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.03, 5.2),
      new THREE.MeshStandardMaterial({ color: 0x7a5c9e, roughness: 0.85 })
    );
    innerRunner.position.set(0, 0.49, -3.8);
    scene.add(innerRunner);

    for (const side of [-1, 1]) {
      const innerCol = createMuseumColumn(4.8, ivoryStoneMat, goldMat);
      innerCol.position.set(side * 2.15, 0.48, -4.4);
      scene.add(innerCol);
    }

    const innerPlinth = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.72, 0.65, 20),
      ivoryStoneMat
    );
    innerPlinth.position.set(0, 0.8, -5.2);
    scene.add(innerPlinth);

    const innerSunflower = createSunflowerGroup(1.1);
    innerSunflower.position.set(0, 1.12, -5.2);
    scene.add(innerSunflower);

    // Animated double walnut & gold museum doors (pivoted at outer jambs)
    const leftDoorPivot = new THREE.Group();
    leftDoorPivot.position.set(-1.6, 0.48, -1.2);
    const leftDoorPanel = new THREE.Mesh(
      new THREE.BoxGeometry(1.56, 4.3, 0.14),
      walnutMat
    );
    leftDoorPanel.position.set(0.78, 2.15, 0);
    leftDoorPivot.add(leftDoorPanel);
    const leftTrim = new THREE.Mesh(
      new THREE.BoxGeometry(1.22, 3.6, 0.17),
      goldMat
    );
    leftTrim.position.set(0.78, 2.15, 0);
    leftDoorPivot.add(leftTrim);
    scene.add(leftDoorPivot);

    const rightDoorPivot = new THREE.Group();
    rightDoorPivot.position.set(1.6, 0.48, -1.2);
    const rightDoorPanel = new THREE.Mesh(
      new THREE.BoxGeometry(1.56, 4.3, 0.14),
      walnutMat
    );
    rightDoorPanel.position.set(-0.78, 2.15, 0);
    rightDoorPivot.add(rightDoorPanel);
    const rightTrim = new THREE.Mesh(
      new THREE.BoxGeometry(1.22, 3.6, 0.17),
      goldMat
    );
    rightTrim.position.set(-0.78, 2.15, 0);
    rightDoorPivot.add(rightTrim);
    scene.add(rightDoorPivot);

    // Overhead Chandelier
    const chandelier = createChandelier(goldMat, chandelierGlowMat);
    chandelier.position.set(0, 6.4, 2.6);
    scene.add(chandelier);

    // Lavender & Sunflower installations flanking the staircase
    const contactMat = createContactShadowMaterial(0.32);
    const planters: THREE.Group[] = [];
    const sunflowers: THREE.Group[] = [];

    for (const side of [-1, 1]) {
      const urn = createLavenderPlanterGroup(ivoryStoneMat, goldMat);
      urn.position.set(side * 3.15, 0.48, 1.4);
      scene.add(urn);
      planters.push(urn);

      const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.6, 16), contactMat);
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.set(side * 3.15, 0.495, 1.4);
      scene.add(shadow);

      const sf = createSunflowerGroup(0.95);
      sf.position.set(side * 2.55, 0.48, 2.1);
      sf.rotation.y = side * -0.4;
      scene.add(sf);
      sunflowers.push(sf);
    }

    // Floating golden dust particles
    const particleCount = simplifiedMode ? 35 : 90;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = 0.6 + Math.random() * 5.2;
      positions[i * 3 + 2] = -2 + Math.random() * 11;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xffe4a8,
      size: 0.06,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let doorProgress = 0;
    let pointerX = 0;
    let pointerY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerX = nx;
      pointerY = ny;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const nextAspect = w / h;
      camera.fov = nextAspect < 1 ? 58 : 46;
      camera.aspect = nextAspect;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    };
    window.addEventListener('resize', onResize);

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const elapsed = now * 0.001;

      const opening = doorsOpeningRef.current;
      const reduced = reducedMotionRef.current;

      // Smooth door opening & camera glide
      const targetDoor = opening ? 1 : 0;
      doorProgress = THREE.MathUtils.damp(doorProgress, targetDoor, 2.2, dt);

      leftDoorPivot.rotation.y = -doorProgress * (Math.PI * 0.46);
      rightDoorPivot.rotation.y = doorProgress * (Math.PI * 0.46);
      interiorGlow.intensity = 3.2 + doorProgress * 6.5;

      const baseZ = opening ? 4.2 : 11.2 - Math.sin(Math.min(elapsed * 0.14, 1.2)) * 1.1;
      const targetCamX = reduced ? 0 : pointerX * 0.42;
      const targetCamY = reduced ? 2.35 : 2.35 - pointerY * 0.18;

      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 3.5, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 3.5, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, baseZ, 1.8, dt);
      camera.lookAt(0, 2.25, -1.5);

      if (!reduced) {
        chandelier.rotation.y = Math.sin(elapsed * 0.3) * 0.05;
        sunflowers.forEach((sf, idx) => {
          sf.rotation.z = Math.sin(elapsed * 1.1 + idx) * 0.035;
        });
        particles.rotation.y = elapsed * 0.02;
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
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      marbleTex.dispose();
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
      data-testid="entrance-3d-canvas"
      className="absolute inset-0 h-full w-full"
    />
  );
};
