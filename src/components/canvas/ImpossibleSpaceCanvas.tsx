import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createPortalGlowTexture, createStoneTexture } from '../../utils/threeUtils';
import type { ChamberId } from '../../types/portfolio';

interface ImpossibleSpaceCanvasProps {
  currentChamber: ChamberId;
  foldProgress: number; // 0..1
  scrollRatio: number; // 0..1
  introActive?: boolean;
  blueprintMode?: boolean;
  reducedMotion?: boolean;
}

const CHAMBER_CAMERA_TARGETS: Record<
  ChamberId,
  { x: number; y: number; z: number; lookY: number; lookZ: number }
> = {
  hero: { x: 0, y: 0.6, z: 23, lookY: 0.2, lookZ: 0 },
  about: { x: -2.4, y: 1.5, z: 10.5, lookY: 0.3, lookZ: -14 },
  fold: { x: 0, y: 0.4, z: -3.0, lookY: 0, lookZ: -26 },
  projects: { x: 0, y: 1.2, z: -23, lookY: 0, lookZ: -46 },
  'github-sync': { x: 2.6, y: 1.7, z: -38, lookY: 0.4, lookZ: -58 },
  opensource: { x: -2.2, y: 0.9, z: -53, lookY: 0, lookZ: -74 },
  skills: { x: 1.8, y: 1.4, z: -68, lookY: 0.2, lookZ: -88 },
  achievements: { x: -1.4, y: 1.0, z: -83, lookY: 0.1, lookZ: -104 },
  education: { x: 1.2, y: 0.7, z: -97, lookY: 0, lookZ: -116 },
  beyond: { x: -0.9, y: 1.1, z: -110, lookY: 0, lookZ: -128 },
  contact: { x: 0, y: 0.2, z: -124, lookY: 0, lookZ: -148 },
};

export const ImpossibleSpaceCanvas: React.FC<ImpossibleSpaceCanvasProps> = ({
  currentChamber,
  foldProgress,
  scrollRatio,
  introActive = false,
  blueprintMode = false,
  reducedMotion = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const currentChamberRef = useRef<ChamberId>(currentChamber);
  const foldProgressRef = useRef<number>(foldProgress);
  const scrollRatioRef = useRef<number>(scrollRatio);
  const introActiveRef = useRef<boolean>(introActive);
  const blueprintRef = useRef<boolean>(blueprintMode);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  currentChamberRef.current = currentChamber;
  foldProgressRef.current = foldProgress;
  scrollRatioRef.current = scrollRatio;
  introActiveRef.current = introActive;
  blueprintRef.current = blueprintMode;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#040407');
    scene.fog = new THREE.FogExp2('#05060e', 0.014);

    const camera = new THREE.PerspectiveCamera(
      52,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      280
    );
    camera.position.set(0, 2.4, 38); // Starts deep in void for intro assembly glide

    const renderer = new THREE.WebGLRenderer({
      powerPreference: 'high-performance',
      antialias: true,
      alpha: false,
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const stoneTexture = createStoneTexture(512, 512);
    const glowTexture = createPortalGlowTexture(256);

    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x1c1f30,
      roughness: 0.82,
      metalness: 0.25,
      bumpMap: stoneTexture,
      bumpScale: 0.045,
    });

    const navyMetalMat = new THREE.MeshStandardMaterial({
      color: 0x0b1224,
      roughness: 0.35,
      metalness: 0.72,
    });

    const goldTrimMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.25,
      metalness: 0.88,
      emissive: 0x3b2c08,
      emissiveIntensity: 0.38,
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

    // Lighting + Cursor-Reactive Spotlight
    scene.add(new THREE.AmbientLight(0x221d3a, 1.4));

    const ivoryDir = new THREE.DirectionalLight(0xfbf8f3, 1.4);
    ivoryDir.position.set(14, 24, 18);
    scene.add(ivoryDir);

    const blueRim = new THREE.DirectionalLight(0x3b82f6, 0.95);
    blueRim.position.set(-18, -8, -14);
    scene.add(blueRim);

    const cursorLight = new THREE.PointLight(0xc084fc, 3.2, 34, 1.3);
    cursorLight.position.set(0, 0, 16);
    scene.add(cursorLight);

    const goldPoint = new THREE.PointLight(0xd4af37, 2.2, 55, 1.3);
    goldPoint.position.set(0, 3, -135);
    scene.add(goldPoint);

    // 1. Hero Assembling Monumental Portal (z = 0)
    const heroGroup = new THREE.Group();
    const jambGeo = new THREE.BoxGeometry(1.5, 10.4, 1.8);
    const leftJamb = new THREE.Mesh(jambGeo, stoneMat);
    const rightJamb = new THREE.Mesh(jambGeo, stoneMat);
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(11.2, 1.4, 2.1), stoneMat);
    const thresholdBase = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.7, 2.8), navyMetalMat);

    const goldOuterRing = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.04, 16, 96), goldTrimMat);
    goldOuterRing.position.set(0, 0.3, -0.2);

    const violetInnerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.35, 0.035, 16, 80),
      violetPortalMat
    );
    violetInnerRing.position.set(0, 0.3, -0.15);

    const heroGlowSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        color: 0xa855f7,
        transparent: true,
        opacity: 0.62,
      })
    );
    heroGlowSprite.scale.set(10.5, 10.5, 1);
    heroGlowSprite.position.set(0, 0.3, -0.5);

    // Orbiting monolith shards around Hero portal
    const heroShards: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i += 1) {
      const shard = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 1.6 + (i % 3) * 0.6, 0.45),
        i % 2 === 0 ? navyMetalMat : goldTrimMat
      );
      heroGroup.add(shard);
      heroShards.push(shard);
    }

    heroGroup.add(
      leftJamb,
      rightJamb,
      lintel,
      thresholdBase,
      goldOuterRing,
      violetInnerRing,
      heroGlowSprite
    );
    scene.add(heroGroup);

    // 2. Impossible Penrose Staircase & Rotating Rotunda (z = -14)
    const rotundaGroup = new THREE.Group();
    rotundaGroup.position.set(0, 0, -14);
    const rotundaRing = new THREE.Mesh(new THREE.TorusGeometry(7.0, 0.25, 16, 84), navyMetalMat);
    rotundaRing.rotation.x = Math.PI / 2.6;
    const rotundaGoldRing = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.04, 14, 84), goldTrimMat);
    rotundaGoldRing.rotation.x = -Math.PI / 3.1;
    rotundaGroup.add(rotundaRing, rotundaGoldRing);

    const stairsGroup = new THREE.Group();
    for (let i = 0; i < 20; i += 1) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.24, 0.9), stoneMat);
      const angle = (i / 20) * Math.PI * 2;
      step.position.set(
        Math.cos(angle) * 5.4,
        Math.sin(angle * 2) * 1.15 - 1.4,
        Math.sin(angle) * 5.4
      );
      step.rotation.y = -angle;
      stairsGroup.add(step);
    }
    rotundaGroup.add(stairsGroup);
    scene.add(rotundaGroup);

    // 3. Signature Origami Fold Chamber (z = -26)
    const foldChamber = new THREE.Group();
    foldChamber.position.set(0, 0, -26);

    const slabGeo = new THREE.BoxGeometry(5.6, 9.4, 0.45);
    const topBottomGeo = new THREE.BoxGeometry(11.0, 4.5, 0.45);

    const leftPivot = new THREE.Group();
    leftPivot.position.set(-5.5, 0, 0);
    const leftSlab = new THREE.Mesh(slabGeo, stoneMat);
    leftSlab.position.set(2.8, 0, 0);
    const leftTrim = new THREE.Mesh(new THREE.BoxGeometry(0.08, 9.4, 0.5), goldTrimMat);
    leftTrim.position.set(5.55, 0, 0);
    leftPivot.add(leftSlab, leftTrim);

    const rightPivot = new THREE.Group();
    rightPivot.position.set(5.5, 0, 0);
    const rightSlab = new THREE.Mesh(slabGeo, stoneMat);
    rightSlab.position.set(-2.8, 0, 0);
    const rightTrim = new THREE.Mesh(new THREE.BoxGeometry(0.08, 9.4, 0.5), goldTrimMat);
    rightTrim.position.set(-5.55, 0, 0);
    rightPivot.add(rightSlab, rightTrim);

    const topPivot = new THREE.Group();
    topPivot.position.set(0, 4.7, 0);
    const topSlab = new THREE.Mesh(topBottomGeo, navyMetalMat);
    topSlab.position.set(0, -2.25, 0);
    topPivot.add(topSlab);

    const bottomPivot = new THREE.Group();
    bottomPivot.position.set(0, -4.7, 0);
    const bottomSlab = new THREE.Mesh(topBottomGeo, navyMetalMat);
    bottomSlab.position.set(0, 2.25, 0);
    bottomPivot.add(bottomSlab);

    const foldPortalTorus = new THREE.Mesh(
      new THREE.TorusGeometry(2.1, 0.08, 20, 72),
      violetPortalMat
    );
    const foldInnerWire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 0), wireMat);
    const foldPortalDisc = new THREE.Mesh(
      new THREE.CircleGeometry(1.95, 48),
      new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.16,
        side: THREE.DoubleSide,
      })
    );

    foldChamber.add(
      leftPivot,
      rightPivot,
      topPivot,
      bottomPivot,
      foldPortalTorus,
      foldInnerWire,
      foldPortalDisc
    );
    scene.add(foldChamber);

    // 4. Floating Distinct Project Worlds (-44 to -115)
    const floatingWorlds: THREE.Group[] = [];
    const worldSpecs = [
      { x: -7.2, y: 1.6, z: -43, color: 0xa855f7, kind: 'poly' }, // SURAAG
      { x: 7.4, y: -1.1, z: -50, color: 0x60a5fa, kind: 'hex' }, // AAVRAN
      { x: -6.4, y: -1.4, z: -59, color: 0xd4af37, kind: 'ring' }, // PITSTOP
      { x: 6.8, y: 1.9, z: -69, color: 0xc084fc, kind: 'prism' }, // KWIKO
      { x: -6.5, y: 0.8, z: -83, color: 0x3b82f6, kind: 'nodes' }, // TravelMind
      { x: 6.2, y: -0.6, z: -99, color: 0xe5c76b, kind: 'torus' }, // ARCHON / Trophy
    ];

    worldSpecs.forEach((cfg, idx) => {
      const g = new THREE.Group();
      g.position.set(cfg.x, cfg.y, cfg.z);

      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(3.5, 5.4, 0.45),
        idx % 2 === 0 ? stoneMat : navyMetalMat
      );
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(1.35, 0.045, 16, 48),
        new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: 0.82 })
      );
      halo.position.z = 0.3;

      const crownGeo =
        cfg.kind === 'poly'
          ? new THREE.OctahedronGeometry(1.25, 0)
          : cfg.kind === 'hex'
            ? new THREE.CylinderGeometry(1.0, 1.0, 1.5, 6)
            : cfg.kind === 'ring'
              ? new THREE.TorusKnotGeometry(0.75, 0.2, 48, 8)
              : new THREE.IcosahedronGeometry(1.15, 0);

      const crown = new THREE.Mesh(crownGeo, wireMat);
      crown.position.set(0, 3.6, 0);

      g.add(frame, halo, crown);
      scene.add(g);
      floatingWorlds.push(g);
    });

    // 5. Contact Abyss Closing Tunnel (z = -142 to -156)
    const exitGroup = new THREE.Group();
    exitGroup.position.set(0, 0, -142);
    const exitRings: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i += 1) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(5.8 - i * 0.9, 0.09, 16, 96),
        i % 2 === 0 ? goldTrimMat : violetPortalMat
      );
      ring.position.z = -i * 3.5;
      exitGroup.add(ring);
      exitRings.push(ring);
    }
    const exitHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        color: 0x60a5fa,
        transparent: true,
        opacity: 0.6,
      })
    );
    exitHalo.scale.set(16, 16, 1);
    exitGroup.add(exitHalo);
    scene.add(exitGroup);

    // 6. Atmospheric Stardust Particles
    const particleCount = 850;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 68;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 42;
      positions[i * 3 + 2] = 28 - Math.random() * 190;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xc4bce0,
      size: 0.09,
      transparent: true,
      opacity: 0.62,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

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

    let rafId = 0;
    const clock = new THREE.Clock();
    const lookTarget = new THREE.Vector3(0, 0, 0);
    let assemblyFactor = introActiveRef.current ? 0 : 1;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.055;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.055;

      // Gradually assemble Hero architectural elements during intro, snap cleanly once entered
      const targetAssembly = introActiveRef.current ? Math.min(0.78, t * 0.25) : 1;
      assemblyFactor += (targetAssembly - assemblyFactor) * 0.04;
      const spread = 1 - assemblyFactor;

      leftJamb.position.set(-4.2 - spread * 5.5, spread * 1.8, spread * 3);
      rightJamb.position.set(4.2 + spread * 5.5, -spread * 1.8, spread * 3);
      lintel.position.set(0, 5.4 + spread * 4.5, -spread * 2);
      thresholdBase.position.set(0, -5.3 - spread * 4.0, 0);

      heroShards.forEach((shard, idx) => {
        const ang = t * 0.35 + (idx / heroShards.length) * Math.PI * 2;
        const rad = 6.2 + spread * 4.5;
        shard.position.set(Math.cos(ang) * rad, Math.sin(ang * 1.5) * 2.2, Math.sin(ang) * 2.4 - 1);
        shard.rotation.x = t * 0.4 + idx;
        shard.rotation.y = t * 0.3;
      });

      const target =
        CHAMBER_CAMERA_TARGETS[currentChamberRef.current] ?? CHAMBER_CAMERA_TARGETS.hero;
      const desiredZ = introActiveRef.current ? 31 - assemblyFactor * 4 : target.z;
      const desiredX = target.x + mouseRef.current.x * 1.5;
      const desiredY = target.y + mouseRef.current.y * 0.9;

      camera.position.x += (desiredX - camera.position.x) * 0.045;
      camera.position.y += (desiredY - camera.position.y) * 0.045;
      camera.position.z += (desiredZ - camera.position.z) * 0.045;

      // Cursor-reactive spotlight follows camera + pointer
      cursorLight.position.set(
        camera.position.x + mouseRef.current.x * 7,
        camera.position.y + mouseRef.current.y * 4,
        camera.position.z - 8
      );

      lookTarget.x += (mouseRef.current.x * 0.85 - lookTarget.x) * 0.05;
      lookTarget.y += (target.lookY + mouseRef.current.y * 0.5 - lookTarget.y) * 0.05;
      lookTarget.z += (target.lookZ - lookTarget.z) * 0.05;
      camera.lookAt(lookTarget);

      goldOuterRing.rotation.z = t * 0.14;
      violetInnerRing.rotation.z = -t * 0.22;
      heroGroup.rotation.y = Math.sin(t * 0.22) * 0.045;

      // Rotunda & Penrose stairs
      rotundaGroup.rotation.y = t * 0.12;
      stairsGroup.rotation.y = -t * 0.18;

      // Signature Origami Fold
      const fp = foldProgressRef.current;
      const foldAngle = fp * (Math.PI / 2);
      leftPivot.rotation.y = foldAngle;
      rightPivot.rotation.y = -foldAngle;
      topPivot.rotation.x = foldAngle;
      bottomPivot.rotation.x = -foldAngle;

      const scaleFlux = 1 + fp * 2.55;
      foldPortalTorus.scale.set(scaleFlux, scaleFlux, 1);
      foldPortalTorus.rotation.z = t * (0.28 + fp * 0.8);
      foldInnerWire.rotation.x = t * 0.45;
      foldInnerWire.rotation.y = t * 0.65;
      foldPortalDisc.scale.set(scaleFlux, scaleFlux, 1);

      // Project worlds drift & rotation
      floatingWorlds.forEach((g, idx) => {
        g.position.y += Math.sin(t * 0.85 + idx) * 0.0035;
        g.rotation.y = Math.sin(t * 0.35 + idx * 1.1) * 0.2;
      });

      // Exit closing rings
      const exitCollapse =
        scrollRatioRef.current > 0.9 ? 1 - (scrollRatioRef.current - 0.9) * 2.8 : 1;
      exitRings.forEach((r, i) => {
        r.rotation.z = t * (i % 2 === 0 ? 0.2 : -0.28);
      });
      exitGroup.scale.setScalar(Math.max(0.58, exitCollapse));

      wireMat.opacity = blueprintRef.current ? 0.68 : 0.22;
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
