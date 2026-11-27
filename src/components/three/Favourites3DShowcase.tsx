import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  attachStudioEnvironment,
  createContactShadowMaterial,
  createLavenderPlanterGroup,
  createLuxurySuvGroup,
  createMuseumRenderer,
  createSunflowerGroup,
  detectSoftwareGl,
  scheduleSoftwareFrame,
} from './threeUtils';

interface RangeRover3DProps {
  simplifiedMode: boolean;
  reducedMotion: boolean;
}

export const RangeRover3DCanvas: React.FC<RangeRover3DProps> = ({
  simplifiedMode,
  reducedMotion,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const reducedRef = useRef(reducedMotion);

  useEffect(() => {
    reducedRef.current = reducedMotion;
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
    scene.background = new THREE.Color(0x1b1422);
    scene.fog = new THREE.FogExp2(0x1b1422, 0.045);

    const camera = new THREE.PerspectiveCamera(
      40,
      (container.clientWidth || 700) / (container.clientHeight || 400),
      0.1,
      60
    );
    camera.position.set(4.5, 2.2, 5.4);

    const envMap = attachStudioEnvironment(renderer, scene);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 4.0;
    controls.maxDistance = 9.0;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.target.set(0, 0.8, 0);

    // Luxury showroom lighting
    const hemi = new THREE.HemisphereLight(0xb69ad6, 0x201526, 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.3);
    keyLight.position.set(5, 8, 5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const lavenderRim = new THREE.PointLight(0xb69ad6, 3.8, 16, 1.3);
    lavenderRim.position.set(-4, 2.8, -3);
    scene.add(lavenderRim);

    const goldRim = new THREE.PointLight(0xc6a36a, 2.4, 14, 1.4);
    goldRim.position.set(4, 2.4, -3.5);
    scene.add(goldRim);

    // Showroom floor + illuminated turntable plinth
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x16101c,
      roughness: 0.22,
      metalness: 0.45,
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const plinthGroup = new THREE.Group();
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(3.15, 3.3, 0.14, 48),
      new THREE.MeshStandardMaterial({
        color: 0x281e32,
        roughness: 0.25,
        metalness: 0.55,
      })
    );
    plinth.position.y = 0.07;
    plinth.receiveShadow = true;
    plinthGroup.add(plinth);

    const ringGlow = new THREE.Mesh(
      new THREE.TorusGeometry(3.16, 0.03, 10, 48),
      new THREE.MeshBasicMaterial({ color: 0xb69ad6 })
    );
    ringGlow.rotation.x = Math.PI / 2;
    ringGlow.position.y = 0.14;
    plinthGroup.add(ringGlow);

    const contactShadow = new THREE.Mesh(
      new THREE.CircleGeometry(2.45, 32),
      createContactShadowMaterial(0.55)
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.15;
    plinthGroup.add(contactShadow);

    const suv = createLuxurySuvGroup(isSoftwareGl);
    suv.position.y = 0.14;
    plinthGroup.add(suv);
    scene.add(plinthGroup);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let userInteracting = false;
    controls.addEventListener('start', () => {
      userInteracting = true;
    });
    controls.addEventListener('end', () => {
      userInteracting = false;
    });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 700;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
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

      if (!reducedRef.current && !userInteracting) {
        plinthGroup.rotation.y += dt * 0.24;
      }
      controls.update();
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
      window.removeEventListener('resize', onResize);
      controls.dispose();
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
      data-testid="rangerover-3d-canvas"
      className="h-full w-full"
    />
  );
};

interface BotanicalGarden3DProps {
  mode: 'lavender' | 'sunflowers';
  simplifiedMode: boolean;
  reducedMotion: boolean;
  onSelectBloom: (index: number) => void;
}

export const Botanical3DGardenCanvas: React.FC<BotanicalGarden3DProps> = ({
  mode,
  simplifiedMode,
  reducedMotion,
  onSelectBloom,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const reducedRef = useRef(reducedMotion);
  const onSelectRef = useRef(onSelectBloom);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);
  useEffect(() => {
    onSelectRef.current = onSelectBloom;
  }, [onSelectBloom]);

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
    const bgHex = mode === 'lavender' ? 0x2b2038 : 0xf6efe0;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.04);

    const camera = new THREE.PerspectiveCamera(
      45,
      (container.clientWidth || 700) / (container.clientHeight || 360),
      0.1,
      50
    );
    camera.position.set(0, 2.3, 6.2);
    camera.lookAt(0, 0.9, 0);

    const envMap = attachStudioEnvironment(renderer, scene);

    const hemi = new THREE.HemisphereLight(
      mode === 'lavender' ? 0xd9c2f2 : 0xfff3d4,
      0x3a4a2f,
      1.15
    );
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xffe8b8, 2.0);
    sun.position.set(4, 7, 5);
    scene.add(sun);

    // Garden ground
    const groundMat = new THREE.MeshStandardMaterial({
      color: mode === 'lavender' ? 0x2c362c : 0x5c6e46,
      roughness: 0.9,
    });
    const ground = new THREE.Mesh(new THREE.CircleGeometry(14, 32), groundMat);
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    const interactiveMeshes: THREE.Mesh[] = [];
    const swayGroups: THREE.Group[] = [];
    const butterflies: THREE.Group[] = [];

    if (mode === 'sunflowers') {
      const coords: [number, number, number][] = [
        [-2.2, -0.6, 1.05],
        [-1.1, 0.5, 1.2],
        [0, -0.2, 1.35],
        [1.15, 0.45, 1.15],
        [2.25, -0.5, 1.0],
      ];
      coords.forEach(([x, z, scale], idx) => {
        const sf = createSunflowerGroup(scale);
        sf.position.set(x, 0, z);
        scene.add(sf);
        swayGroups.push(sf);

        // Invisible clickable proxy sphere on flower head
        const hitBox = new THREE.Mesh(
          new THREE.SphereGeometry(0.45, 8, 8),
          new THREE.MeshBasicMaterial({ visible: false })
        );
        hitBox.position.set(0, 1.16, 0);
        hitBox.userData = { index: idx };
        sf.add(hitBox);
        interactiveMeshes.push(hitBox);
      });

      // Butterflies
      const wingMat = new THREE.MeshStandardMaterial({
        color: 0xd6a6ae,
        emissive: 0x5a3040,
        emissiveIntensity: 0.3,
        side: THREE.DoubleSide,
      });
      for (let b = 0; b < 3; b++) {
        const bf = new THREE.Group();
        const wingL = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.12), wingMat);
        wingL.position.x = -0.09;
        const wingR = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.12), wingMat);
        wingR.position.x = 0.09;
        bf.add(wingL, wingR);
        bf.position.set((b - 1) * 1.4, 1.8 + b * 0.25, 0.4);
        bf.userData = { wingL, wingR, phase: b * 2.1 };
        scene.add(bf);
        butterflies.push(bf);
      }
    } else {
      const urnMat = new THREE.MeshStandardMaterial({ color: 0xede6da, roughness: 0.5 });
      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xc6a36a,
        metalness: 0.85,
        roughness: 0.25,
      });
      const coords: [number, number][] = [
        [-2.1, 0.1],
        [-0.75, -0.6],
        [0.75, -0.6],
        [2.1, 0.1],
      ];
      coords.forEach(([x, z], idx) => {
        const planter = createLavenderPlanterGroup(urnMat, goldMat);
        planter.position.set(x, 0, z);
        planter.scale.setScalar(1.25);
        scene.add(planter);
        swayGroups.push(planter);

        const hitBox = new THREE.Mesh(
          new THREE.SphereGeometry(0.55, 8, 8),
          new THREE.MeshBasicMaterial({ visible: false })
        );
        hitBox.position.set(0, 1.0, 0);
        hitBox.userData = { index: idx };
        planter.add(hitBox);
        interactiveMeshes.push(hitBox);
      });
    }

    // Floating petals
    const petalCount = simplifiedMode ? 24 : 50;
    const petalPos = new Float32Array(petalCount * 3);
    for (let i = 0; i < petalCount; i++) {
      petalPos[i * 3] = (Math.random() - 0.5) * 8;
      petalPos[i * 3 + 1] = 0.4 + Math.random() * 3.2;
      petalPos[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    const petalGeo = new THREE.BufferGeometry();
    petalGeo.setAttribute('position', new THREE.BufferAttribute(petalPos, 3));
    const petalMat = new THREE.PointsMaterial({
      color: mode === 'lavender' ? 0xcfb4ef : 0xffdf7a,
      size: 0.08,
      transparent: true,
      opacity: 0.78,
    });
    const petals = new THREE.Points(petalGeo, petalMat);
    scene.add(petals);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const onClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length > 0) {
        onSelectRef.current(hits[0].object.userData.index as number);
      }
    };
    renderer.domElement.addEventListener('click', onClick);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 700;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let frameId = 0;
    let disposed = false;

    const tick = () => {
      if (disposed) return;
      const t = performance.now() * 0.001;

      if (!reducedRef.current) {
        swayGroups.forEach((g, idx) => {
          g.rotation.z = Math.sin(t * 1.4 + idx) * 0.04;
        });
        butterflies.forEach((bf) => {
          const { wingL, wingR, phase } = bf.userData;
          const flap = Math.sin(t * 9 + phase) * 0.65;
          wingL.rotation.y = flap;
          wingR.rotation.y = -flap;
          bf.position.y = 1.85 + Math.sin(t * 1.8 + phase) * 0.22;
          bf.position.x += Math.cos(t * 0.8 + phase) * 0.004;
        });
        petals.rotation.y = t * 0.05;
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
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('click', onClick);
      envMap.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mode, simplifiedMode]);

  return (
    <div
      ref={mountRef}
      data-testid={`botanical-3d-${mode}`}
      className="h-full w-full cursor-pointer"
    />
  );
};
