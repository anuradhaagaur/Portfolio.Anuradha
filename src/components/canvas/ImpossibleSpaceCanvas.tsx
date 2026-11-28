import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createPortalGlowTexture, createStoneTexture } from '../../utils/threeUtils';
import type { ChamberId } from '../../types/portfolio';

interface ImpossibleSpaceCanvasProps {
  currentChamber: ChamberId;
  foldProgress: number; // 0..1
  scrollRatio: number; // 0..1
  blueprintMode?: boolean;
  reducedMotion?: boolean;
}

const CHAMBER_CAMERA_TARGETS: Record<ChamberId, { x: number; y: number; z: number; lookY: number; lookZ: number }> = {
  hero: { x: 0, y: 0.6, z: 24, lookY: 0.2, lookZ: 0 },
  about: { x: -2.2, y: 1.5, z: 10.5, lookY: 0.4, lookZ: -14 },
  fold: { x: 0, y: 0.5, z: -2.5, lookY: 0, lookZ: -26 },
  projects: { x: 0, y: 1.2, z: -22, lookY: 0, lookZ: -44 },
  'github-sync': { x: 2.5, y: 1.8, z: -36, lookY: 0.5, lookZ: -56 },
  opensource: { x: -2.0, y: 0.8, z: -50, lookY: 0, lookZ: -70 },
  skills: { x: 1.6, y: 1.4, z: -64, lookY: 0.2, lookZ: -84 },
  achievements: { x: -1.4, y: 1.0, z: -78, lookY: 0.2, lookZ: -98 },
  education: { x: 1.0, y: 0.6, z: -92, lookY: 0, lookZ: -112 },
  beyond: { x: -0.8, y: 1.1, z: -104, lookY: 0, lookZ: -124 },
  contact: { x: 0, y: 0.2, z: -118, lookY: 0, lookZ: -142 },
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
    scene.background = new THREE.Color('#050507');
    scene.fog = new THREE.FogExp2('#060710', 0.015);

    const camera = new THREE.PerspectiveCamera(
      52,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      260
    );
    camera.position.set(0, 1.5, 34); // Starts further back for cinematic intro glide

    const renderer = new THREE.WebGLRenderer({
      powerPreference: 'high-performance',
      antialias: true,
      alpha: false,
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const stoneTexture = createStoneTexture(512, 512);
    const glowTexture = createPortalGlowTexture(256);

    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x1d2030,
      roughness: 0.85,
      metalness: 0.22,
      bumpMap: stoneTexture,
      bumpScale: 0.04,
    });

    const navyMetalMat = new THREE.MeshStandardMaterial({
      color: 0x0d1426,
      roughness: 0.45,
      metalness: 0.65,
    });

    const goldTrimMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.3,
      metalness: 0.85,
      emissive: 0x3b2c08,
      emissiveIntensity: 0.35,
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });

    const violetPortalMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
    });

    // Lighting
    scene.add(new THREE.AmbientLight(0x221d3a, 1.35));

    const ivoryDir = new THREE.DirectionalLight(0xfbf8f3, 1.45);
    ivoryDir.position.set(14, 24, 18);
    scene.add(ivoryDir);

    const blueRim = new THREE.DirectionalLight(0x3b82f6, 0.9);
    blueRim.position.set(-18, -8, -14);
    scene.add(blueRim);

    const portalPoint = new THREE.PointLight(0xa855f7, 3.0, 60, 1.2);
    portalPoint.position.set(0, 1, -24);
    scene.add(portalPoint);

    const goldPoint = new THREE.PointLight(0xd4af37, 1.8, 50, 1.4);
    goldPoint.position.set(0, 3, -125);
    scene.add(goldPoint);

    // 1. Hero Monumental Portal (z = 0)
    const heroGroup = new THREE.Group();
    const jambGeo = new THREE.BoxGeometry(1.5, 10, 1.8);
    const leftJamb = new THREE.Mesh(jambGeo, stoneMat);
    leftJamb.position.set(-4.1, 0, 0);
    const rightJamb = new THREE.Mesh(jambGeo, stoneMat);
    rightJamb.position.set(4.1, 0, 0);
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(10.6, 1.4, 2.1), stoneMat);
    lintel.position.set(0, 5.2, 0);
    const thresholdBase = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.7, 2.8), navyMetalMat);
    thresholdBase.position.set(0, -5.1, 0);

    const goldRing = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.045, 16, 80), goldTrimMat);
    goldRing.position.set(0, 0.3, -0.2);

    const heroGlowSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glowTexture, color: 0xa855f7, transparent: true, opacity: 0.65 })
    );
    heroGlowSprite.scale.set(9.5, 9.5, 1);
    heroGlowSprite.position.set(0, 0.3, -0.4);

    heroGroup.add(leftJamb, rightJamb, lintel, thresholdBase, goldRing, heroGlowSprite);
    scene.add(heroGroup);

    // 2. Impossible Penrose Staircase & Rotating Rotunda (z = -14)
    const rotundaGroup = new THREE.Group();
    rotundaGroup.position.set(0, 0, -14);

    const rotundaRing = new THREE.Mesh(new THREE.TorusGeometry(6.8, 0.28, 16, 72), navyMetalMat);
    rotundaRing.rotation.x = Math.PI / 2.6;
    rotundaGroup.add(rotundaRing);

    const stairsGroup = new THREE.Group();
    for (let i = 0; i < 18; i += 1) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.24, 0.9), stoneMat);
      const angle = (i / 18) * Math.PI * 2;
      step.position.set(Math.cos(angle) * 5.2, Math.sin(angle * 2) * 1.1 - 1.5, Math.sin(angle) * 5.2);
      step.rotation.y = -angle;
      stairsGroup.add(step);
    }
    rotundaGroup.add(stairsGroup);
    scene.add(rotundaGroup);

    // 3. Signature Origami Fold Chamber (z = -26)
    const foldChamber = new THREE.Group();
    foldChamber.position.set(0, 0, -26);

    const slabGeo = new THREE.BoxGeometry(5.5, 9.2, 0.45);
    const topBottomGeo = new THREE.BoxGeometry(10.8, 4.4, 0.45);

    const leftPivot = new THREE.Group();
    leftPivot.position.set(-5.4, 0, 0);
    const leftSlab = new THREE.Mesh(slabGeo, stoneMat);
    leftSlab.position.set(2.75, 0, 0);
    const leftTrim = new THREE.Mesh(new THREE.BoxGeometry(0.08, 9.2, 0.5), goldTrimMat);
    leftTrim.position.set(5.45, 0, 0);
    leftPivot.add(leftSlab, leftTrim);

    const rightPivot = new THREE.Group();
    rightPivot.position.set(5.4, 0, 0);
    const rightSlab = new THREE.Mesh(slabGeo, stoneMat);
    rightSlab.position.set(-2.75, 0, 0);
    const rightTrim = new THREE.Mesh(new THREE.BoxGeometry(0.08, 9.2, 0.5), goldTrimMat);
    rightTrim.position.set(-5.45, 0, 0);
    rightPivot.add(rightSlab, rightTrim);

    const topPivot = new THREE.Group();
    topPivot.position.set(0, 4.6, 0);
    const topSlab = new THREE.Mesh(topBottomGeo, navyMetalMat);
    topSlab.position.set(0, -2.2, 0);
    topPivot.add(topSlab);

    const bottomPivot = new THREE.Group();
    bottomPivot.position.set(0, -4.6, 0);
    const bottomSlab = new THREE.Mesh(topBottomGeo, navyMetalMat);
    bottomSlab.position.set(0, 2.2, 0);
    bottomPivot.add(bottomSlab);

    const foldPortalTorus = new THREE.Mesh(
      new THREE.TorusGeometry(2.1, 0.08, 20, 72),
      violetPortalMat
    );
    const foldPortalDisc = new THREE.Mesh(
      new THREE.CircleGeometry(1.95, 48),
      new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.16,
        side: THREE.DoubleSide,
      })
    );

    foldChamber.add(leftPivot, rightPivot, topPivot, bottomPivot, foldPortalTorus, foldPortalDisc);
    scene.add(foldChamber);

    // 4. Floating Project Portals & Architectural Walkways (-44 to -110)
    const floatingStructures: THREE.Group[] = [];
    const portalCoords = [
      { x: -6.5, y: 1.4, z: -42, color: 0xa855f7 },
      { x: 6.5, y: -0.9, z: -49, color: 0x60a5fa },
      { x: -5.5, y: -1.4, z: -57, color: 0xd4af37 },
      { x: 6.0, y: 1.8, z: -65, color: 0xc084fc },
      { x: -6.2, y: 0.6, z: -78, color: 0x3b82f6 },
      { x: 5.8, y: -0.5, z: -94, color: 0xd4af37 },
    ];

    portalCoords.forEach((cfg, idx) => {
      const g = new THREE.Group();
      g.position.set(cfg.x, cfg.y, cfg.z);

      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(3.4, 5.2, 0.45),
        idx % 2 === 0 ? stoneMat : navyMetalMat
      );
      const innerRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.25, 0.04, 14, 48),
        new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: 0.78 })
      );
      innerRing.position.z = 0.28;

      const wireCube = new THREE.Mesh(new THREE.OctahedronGeometry(1.5, 0), wireMat);
      wireCube.position.set(0, 3.4, 0);

      g.add(frame, innerRing, wireCube);
      scene.add(g);
      floatingStructures.push(g);
    });

    // 5. Contact Abyss Exit Archway (z = -138)
    const exitGroup = new THREE.Group();
    exitGroup.position.set(0, 0, -138);
    const exitOuterRing = new THREE.Mesh(new THREE.TorusGeometry(5.2, 0.14, 18, 96), goldTrimMat);
    const exitInnerRing = new THREE.Mesh(new THREE.TorusGeometry(3.7, 0.09, 16, 72), violetPortalMat);
    const exitHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glowTexture, color: 0x60a5fa, transparent: true, opacity: 0.55 })
    );
    exitHalo.scale.set(14, 14, 1);
    exitGroup.add(exitOuterRing, exitInnerRing, exitHalo);
    scene.add(exitGroup);

    // 6. Atmospheric Stardust Particles
    const particleCount = 700;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 38;
      positions[i * 3 + 2] = 20 - Math.random() * 175;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xc4bce0,
      size: 0.085,
      transparent: true,
      opacity: 0.6,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Pointer & Resize Handlers
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let rafId = 0;
    const clock = new THREE.Clock();
    const lookTarget = new THREE.Vector3(0, 0, 0);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth mouse interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // Camera target from current chamber + subtle scroll ratio modulation
      const target = CHAMBER_CAMERA_TARGETS[currentChamberRef.current] ?? CHAMBER_CAMERA_TARGETS.hero;
      const desiredX = target.x + mouseRef.current.x * 1.4;
      const desiredY = target.y + mouseRef.current.y * 0.85;
      const desiredZ = target.z;

      camera.position.x += (desiredX - camera.position.x) * 0.045;
      camera.position.y += (desiredY - camera.position.y) * 0.045;
      camera.position.z += (desiredZ - camera.position.z) * 0.045;

      lookTarget.x += (mouseRef.current.x * 0.8 - lookTarget.x) * 0.05;
      lookTarget.y += (target.lookY + mouseRef.current.y * 0.5 - lookTarget.y) * 0.05;
      lookTarget.z += (target.lookZ - lookTarget.z) * 0.05;
      camera.lookAt(lookTarget);

      // Hero subtle breathing
      goldRing.rotation.z = t * 0.14;
      heroGroup.rotation.y = Math.sin(t * 0.25) * 0.04;

      // Rotunda & impossible stairs rotation
      rotundaGroup.rotation.y = t * 0.12;
      stairsGroup.rotation.y = -t * 0.18;

      // Signature Fold Transformation (WOW Moment)
      const fp = foldProgressRef.current;
      const foldAngle = fp * (Math.PI / 2);
      leftPivot.rotation.y = foldAngle;
      rightPivot.rotation.y = -foldAngle;
      topPivot.rotation.x = foldAngle;
      bottomPivot.rotation.x = -foldAngle;

      const scaleFlux = 1 + fp * 2.5;
      foldPortalTorus.scale.set(scaleFlux, scaleFlux, 1);
      foldPortalTorus.rotation.z = t * (0.25 + fp * 0.7);
      foldPortalDisc.scale.set(scaleFlux, scaleFlux, 1);

      // Floating project monoliths
      floatingStructures.forEach((g, idx) => {
        g.position.y += Math.sin(t * 0.9 + idx) * 0.003;
        g.rotation.y = Math.sin(t * 0.35 + idx * 1.1) * 0.18;
      });

      // Contact Exit Portal: contracts slightly as user reaches the bottom exit
      const exitPulse = 1 + Math.sin(t * 0.8) * 0.04;
      const exitCollapse = scrollRatioRef.current > 0.92 ? 1 - (scrollRatioRef.current - 0.92) * 3 : 1;
      exitOuterRing.rotation.z = t * 0.18;
      exitInnerRing.rotation.z = -t * 0.32;
      exitGroup.scale.setScalar(Math.max(0.55, exitPulse * exitCollapse));

      // Blueprint easter egg toggles wireframe visibility
      wireMat.opacity = blueprintRef.current ? 0.65 : 0.2;
      particles.rotation.y = t * 0.015;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      stoneTexture.dispose();
      glowTexture.dispose();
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
