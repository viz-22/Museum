import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  attachStudioEnvironment,
  createLavenderPlanterGroup,
  createMuseumRenderer,
  detectSoftwareGl,
  scheduleSoftwareFrame,
} from './threeUtils';

interface Irreplaceable3DSceneProps {
  simplifiedMode: boolean;
  reducedMotion: boolean;
}

export const Irreplaceable3DScene: React.FC<Irreplaceable3DSceneProps> = ({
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
    scene.background = new THREE.Color(0x24192e);
    scene.fog = new THREE.FogExp2(0x24192e, 0.045);

    const camera = new THREE.PerspectiveCamera(
      42,
      (container.clientWidth || 700) / (container.clientHeight || 420),
      0.1,
      50
    );
    camera.position.set(0, 2.0, 6.0);
    camera.lookAt(0, 1.5, 0);

    const envMap = attachStudioEnvironment(renderer, scene);

    const hemi = new THREE.HemisphereLight(0xb69ad6, 0x1a1222, 0.8);
    scene.add(hemi);

    const goldSpot = new THREE.SpotLight(0xffe0a8, 4.5, 18, Math.PI / 5, 0.6, 1.2);
    goldSpot.position.set(0, 6.5, 1.5);
    scene.add(goldSpot);

    const rimLight = new THREE.PointLight(0xb69ad6, 2.5, 14, 1.4);
    rimLight.position.set(-3, 2.2, -2);
    scene.add(rimLight);

    // Reflective dark plum floor
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(14, 40),
      new THREE.MeshStandardMaterial({
        color: 0x1d1425,
        roughness: 0.18,
        metalness: 0.5,
      })
    );
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xc6a36a,
      metalness: 0.92,
      roughness: 0.16,
    });
    const plumMarbleMat = new THREE.MeshStandardMaterial({
      color: 0x3b2c49,
      roughness: 0.25,
      metalness: 0.2,
    });

    // Pedestal
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 1.0, 0.9, 28),
      plumMarbleMat
    );
    pedestal.position.y = 0.45;
    scene.add(pedestal);

    const collar = new THREE.Mesh(
      new THREE.TorusGeometry(0.86, 0.035, 10, 32),
      goldMat
    );
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 0.9;
    scene.add(collar);

    // Champagne-gold kinetic sculpture + suspended lavender crystal heart
    const sculpture = new THREE.Group();
    sculpture.position.y = 1.95;

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.04, 14, 48), goldMat);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.035, 14, 48), goldMat);
    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.03, 14, 48), goldMat);

    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.26, 1),
      new THREE.MeshPhysicalMaterial({
        color: 0xcbb1e8,
        emissive: 0x5c3d82,
        emissiveIntensity: 0.45,
        roughness: 0.12,
        metalness: 0.2,
        clearcoat: 1.0,
      })
    );

    sculpture.add(ring1, ring2, ring3, core);
    scene.add(sculpture);

    // Flanking lavender planters
    for (const side of [-1, 1]) {
      const urn = createLavenderPlanterGroup(plumMarbleMat, goldMat);
      urn.position.set(side * 2.1, 0, -0.6);
      urn.scale.setScalar(0.95);
      scene.add(urn);
    }

    // Floating golden particles
    const count = simplifiedMode ? 30 : 75;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 1] = 0.4 + Math.random() * 4;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        color: 0xffe4a8,
        size: 0.055,
        transparent: true,
        opacity: 0.72,
      })
    );
    scene.add(particles);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 700;
      const h = container.clientHeight || 420;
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
        ring1.rotation.y = t * 0.35;
        ring1.rotation.x = Math.sin(t * 0.5) * 0.4;
        ring2.rotation.x = t * 0.45;
        ring2.rotation.z = Math.cos(t * 0.4) * 0.5;
        ring3.rotation.y = -t * 0.55;
        core.rotation.y = t * 0.4;
        core.position.y = Math.sin(t * 1.4) * 0.06;
        particles.rotation.y = t * 0.03;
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
      data-testid="irreplaceable-3d-canvas"
      className="h-full w-full"
    />
  );
};
