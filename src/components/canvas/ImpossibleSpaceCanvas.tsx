import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { ChamberId } from '../../types/portfolio';

interface ImpossibleSpaceCanvasProps {
  currentChamber: ChamberId;
  foldProgress: number;
  scrollRatio: number;
  introActive?: boolean;
  blueprintMode?: boolean;
  reducedMotion?: boolean;
}

const CHAMBER_Z: Record<ChamberId, number> = {
  hero: 22,
  about: 11,
  fold: 0,
  projects: -16,
  'github-sync': -30,
  opensource: -44,
  skills: -58,
  achievements: -72,
  education: -86,
  beyond: -98,
  contact: -112,
};

export const ImpossibleSpaceCanvas: React.FC<ImpossibleSpaceCanvasProps> = ({
  currentChamber,
  foldProgress,
  scrollRatio,
  blueprintMode = false,
  reducedMotion = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const currentChamberRef = useRef<ChamberId>(currentChamber);
  const foldProgressRef = useRef<number>(foldProgress);
  const scrollRatioRef = useRef<number>(scrollRatio);
  const blueprintRef = useRef<boolean>(blueprintMode);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  currentChamberRef.current = currentChamber;
  foldProgressRef.current = foldProgress;
  scrollRatioRef.current = scrollRatio;
  blueprintRef.current = blueprintMode;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#101010');
    scene.fog = new THREE.FogExp2('#101010', 0.017);

    const camera = new THREE.PerspectiveCamera(
      46,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      240
    );
    camera.position.set(0, 0.3, 24);

    const renderer = new THREE.WebGLRenderer({
      powerPreference: 'high-performance',
      antialias: true,
      alpha: false,
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    container.appendChild(renderer.domElement);

    // Restrained Charcoal & Champagne Film Stage Materials
    const charcoalMat = new THREE.MeshStandardMaterial({
      color: 0x242321,
      roughness: 0.9,
      metalness: 0.15,
    });

    const champagneWireMat = new THREE.LineBasicMaterial({
      color: 0xc8b89a,
      transparent: true,
      opacity: 0.14,
    });

    scene.add(new THREE.AmbientLight(0xf4f0e8, 0.35));

    const keyLight = new THREE.DirectionalLight(0xf4f0e8, 0.9);
    keyLight.position.set(10, 18, 16);
    scene.add(keyLight);

    const warmRim = new THREE.PointLight(0xc8b89a, 2.0, 48, 1.4);
    warmRim.position.set(-8, 4, 10);
    scene.add(warmRim);

    // Subtle Layered Architectural Aperture Frames along the Camera Track
    const framesGroup = new THREE.Group();
    const frameDepths = [4, -12, -28, -46, -64, -84, -104];
    const frameMeshes: THREE.Group[] = [];

    frameDepths.forEach((z, idx) => {
      const g = new THREE.Group();
      g.position.set((idx % 2 === 0 ? -1 : 1) * 1.4, 0, z);

      const box = new THREE.BoxGeometry(14, 9, 0.35);
      const edges = new THREE.EdgesGeometry(box);
      const outline = new THREE.LineSegments(edges, champagneWireMat);

      const pillarL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 9, 0.6), charcoalMat);
      pillarL.position.x = -7;
      const pillarR = new THREE.Mesh(new THREE.BoxGeometry(0.45, 9, 0.6), charcoalMat);
      pillarR.position.x = 7;

      g.add(outline, pillarL, pillarR);
      framesGroup.add(g);
      frameMeshes.push(g);
    });
    scene.add(framesGroup);

    // Soft Champagne Film Dust Particles
    const particleCount = 460;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 44;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 2] = 24 - Math.random() * 155;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xc8b89a,
      size: 0.065,
      transparent: true,
      opacity: 0.38,
    });
    const dust = new THREE.Points(particleGeo, particleMat);
    scene.add(dust);

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.04;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.04;

      const targetZ = CHAMBER_Z[currentChamberRef.current] ?? 22;
      camera.position.x += (mouseRef.current.x * 1.1 - camera.position.x) * 0.04;
      camera.position.y += (mouseRef.current.y * 0.55 - camera.position.y) * 0.04;
      camera.position.z += (targetZ - camera.position.z) * 0.04;

      warmRim.position.set(
        mouseRef.current.x * 8,
        mouseRef.current.y * 4,
        camera.position.z - 10
      );

      camera.lookAt(mouseRef.current.x * 0.35, mouseRef.current.y * 0.25, camera.position.z - 22);

      // Subtle architectural frame rotation driven by scroll fold & time
      const fp = foldProgressRef.current;
      frameMeshes.forEach((g, idx) => {
        g.rotation.y = Math.sin(t * 0.12 + idx) * 0.03 + (idx === 1 ? fp * 0.28 : 0);
      });

      champagneWireMat.opacity = blueprintRef.current ? 0.38 : 0.14;
      dust.rotation.y = t * 0.008;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
};
