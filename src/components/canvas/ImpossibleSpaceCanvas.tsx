import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  createGlowSpriteTexture,
  createNebulaTexture,
  createPlanetTexture,
  createRingTexture,
  createSunTexture,
} from '../../utils/threeUtils';
import { SOLAR_BODIES } from '../../data/solarSystem';
import type { ChamberId } from '../../types/portfolio';

export interface HoveredBodyState {
  id: string;
  name: string;
  roleLabel: string;
  description: string;
  x: number;
  y: number;
}

interface ImpossibleSpaceCanvasProps {
  currentChamber: ChamberId;
  scrollRatio: number;
  explorerMode?: boolean;
  blueprintMode?: boolean;
  reducedMotion?: boolean;
  onSelectTarget?: (targetSection: ChamberId, projectId?: string) => void;
}

interface PlanetRuntime {
  id: string;
  name: string;
  roleLabel: string;
  description: string;
  targetSection: ChamberId;
  projectId?: string;
  pivot: THREE.Group;
  mesh: THREE.Mesh;
  orbitRing: THREE.LineLoop;
  orbitRadius: number;
  orbitSpeed: number;
  spinSpeed: number;
  angle: number;
  moonPivot?: THREE.Group;
  moonMesh?: THREE.Mesh;
  moonSpeed?: number;
}

interface ShootingStar {
  line: THREE.Line;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
  cooldown: number;
}

export const ImpossibleSpaceCanvas: React.FC<ImpossibleSpaceCanvasProps> = ({
  currentChamber,
  scrollRatio,
  explorerMode = false,
  blueprintMode = false,
  reducedMotion = false,
  onSelectTarget,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const currentChamberRef = useRef<ChamberId>(currentChamber);
  const scrollRatioRef = useRef<number>(scrollRatio);
  const explorerModeRef = useRef<boolean>(explorerMode);
  const blueprintRef = useRef<boolean>(blueprintMode);
  const onSelectTargetRef = useRef(onSelectTarget);

  const [hoveredBody, setHoveredBody] = useState<HoveredBodyState | null>(null);

  currentChamberRef.current = currentChamber;
  scrollRatioRef.current = scrollRatio;
  explorerModeRef.current = explorerMode;
  blueprintRef.current = blueprintMode;
  onSelectTargetRef.current = onSelectTarget;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#060913');
    scene.fog = new THREE.FogExp2('#060913', 0.0042);

    const camera = new THREE.PerspectiveCamera(
      48,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      420
    );
    camera.position.set(0, 14, 34);

    const renderer = new THREE.WebGLRenderer({
      powerPreference: 'high-performance',
      antialias: true,
      alpha: false,
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    // Master Solar System Group (rotatable by visitor drag!)
    const solarSystemGroup = new THREE.Group();
    solarSystemGroup.rotation.x = 0.22; // Graceful ecliptic tilt
    scene.add(solarSystemGroup);

    // 1. Lighting: Central Solar PointLight + Subtle Cosmic Rim & Ambient Fill
    const ambientLight = new THREE.AmbientLight(0x283558, 0.72);
    scene.add(ambientLight);

    const hemisphereLight = new THREE.HemisphereLight(0x475c8c, 0x090c18, 0.45);
    scene.add(hemisphereLight);

    const sunLight = new THREE.PointLight(0xffebd0, 3.6, 140, 1.15);
    sunLight.position.set(0, 0, 0);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.bias = -0.0005;
    solarSystemGroup.add(sunLight);

    // 2. Central Sun (ANURADHA)
    const disposableTextures: THREE.Texture[] = [];
    const sunTex = createSunTexture(512);
    disposableTextures.push(sunTex);

    const sunGeo = new THREE.SphereGeometry(2.65, 48, 36);
    const sunMat = new THREE.MeshBasicMaterial({ map: sunTex, color: 0xffe4b5 });
    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    sunMesh.userData = {
      bodyId: 'sun',
      name: 'ANURADHA GAUR · CENTRAL STAR',
      roleLabel: 'OPENING SCENE · CORE IDENTITY',
      description: 'Creative Developer · B.Tech CSE · Technology × Creativity',
      targetSection: 'hero' as ChamberId,
    };
    solarSystemGroup.add(sunMesh);

    // Dual Volumetric Corona Glow Sprites
    const innerCoronaTex = createGlowSpriteTexture(
      'rgba(255, 244, 212, 0.95)',
      'rgba(200, 184, 154, 0.42)',
      'rgba(6, 9, 19, 0)'
    );
    const outerCoronaTex = createGlowSpriteTexture(
      'rgba(200, 184, 154, 0.5)',
      'rgba(105, 130, 190, 0.16)',
      'rgba(6, 9, 19, 0)'
    );
    disposableTextures.push(innerCoronaTex, outerCoronaTex);

    const coronaInner = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: innerCoronaTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    coronaInner.scale.set(11.5, 11.5, 1);
    solarSystemGroup.add(coronaInner);

    const coronaOuter = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: outerCoronaTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    coronaOuter.scale.set(22, 22, 1);
    solarSystemGroup.add(coronaOuter);

    // 3. Planets, Moons & Champagne Gold Orbital Rings
    const planets: PlanetRuntime[] = [];
    const interactableMeshes: THREE.Object3D[] = [sunMesh];

    SOLAR_BODIES.forEach((cfg) => {
      // Champagne Gold Orbital Ring
      const orbitPts: THREE.Vector3[] = [];
      const segments = 128;
      for (let i = 0; i < segments; i += 1) {
        const theta = (i / segments) * Math.PI * 2;
        orbitPts.push(
          new THREE.Vector3(Math.cos(theta) * cfg.orbitRadius, 0, Math.sin(theta) * cfg.orbitRadius)
        );
      }
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPts);
      const orbitMat = new THREE.LineBasicMaterial({
        color: 0xc8b89a,
        transparent: true,
        opacity: 0.22,
      });
      const orbitRing = new THREE.LineLoop(orbitGeo, orbitMat);
      orbitRing.rotation.z = cfg.inclination;
      solarSystemGroup.add(orbitRing);

      // Planet Orbit Pivot
      const pivot = new THREE.Group();
      pivot.rotation.z = cfg.inclination;
      solarSystemGroup.add(pivot);

      const { map, bumpMap } = createPlanetTexture(
        cfg.textureKind,
        cfg.colors[0],
        cfg.colors[1],
        cfg.colors[2]
      );
      disposableTextures.push(map, bumpMap);

      const planetGeo = new THREE.SphereGeometry(cfg.radius, 44, 32);
      const planetMat = new THREE.MeshStandardMaterial({
        map,
        bumpMap,
        bumpScale: 0.045,
        roughness: cfg.textureKind === 'oceanic' || cfg.textureKind === 'ice' ? 0.45 : 0.78,
        metalness: cfg.textureKind === 'crystalline' ? 0.35 : 0.08,
      });
      const mesh = new THREE.Mesh(planetGeo, planetMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.position.set(
        Math.cos(cfg.initialAngle) * cfg.orbitRadius,
        0,
        Math.sin(cfg.initialAngle) * cfg.orbitRadius
      );
      mesh.userData = {
        bodyId: cfg.id,
        name: cfg.name,
        roleLabel: cfg.roleLabel,
        description: cfg.description,
        targetSection: cfg.targetSection,
        projectId: cfg.projectId,
      };
      pivot.add(mesh);
      interactableMeshes.push(mesh);

      // Subtle Atmospheric Halo
      const atmoGeo = new THREE.SphereGeometry(cfg.radius * 1.14, 32, 24);
      const atmoMat = new THREE.MeshBasicMaterial({
        color: cfg.atmosphereColor,
        transparent: true,
        opacity: 0.14,
        side: THREE.BackSide,
      });
      const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
      mesh.add(atmoMesh);

      // Planetary Rings (SURAAG AI, PITSTOP.EV, CROWN SATURN)
      if (cfg.hasRings) {
        const ringTex = createRingTexture(
          cfg.ringColors?.[0] ?? '#C8B89A',
          cfg.ringColors?.[1] ?? '#6b7280'
        );
        disposableTextures.push(ringTex);

        const ringGeo = new THREE.RingGeometry(cfg.radius * 1.4, cfg.radius * 2.35, 64);
        // Remap UVs radially so gradient renders concentrically
        const pos = ringGeo.attributes.position;
        const uv = ringGeo.attributes.uv;
        const v3 = new THREE.Vector3();
        for (let i = 0; i < pos.count; i += 1) {
          v3.fromBufferAttribute(pos, i);
          const dist = v3.length();
          const t = (dist - cfg.radius * 1.4) / (cfg.radius * 0.95);
          uv.setXY(i, Math.min(1, Math.max(0, t)), 0.5);
        }

        const ringMat = new THREE.MeshStandardMaterial({
          map: ringTex,
          transparent: true,
          opacity: 0.82,
          side: THREE.DoubleSide,
          roughness: 0.65,
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI / 2.25;
        ringMesh.rotation.y = 0.25;
        ringMesh.receiveShadow = true;
        mesh.add(ringMesh);
      }

      // Optional Orbiting Moon (Open Source & Education)
      let moonPivot: THREE.Group | undefined;
      let moonMesh: THREE.Mesh | undefined;
      if (cfg.moon) {
        moonPivot = new THREE.Group();
        mesh.add(moonPivot);

        const moonMat = new THREE.MeshStandardMaterial({
          color: cfg.moon.color,
          roughness: 0.85,
          metalness: 0.1,
        });
        moonMesh = new THREE.Mesh(new THREE.SphereGeometry(cfg.moon.radius, 24, 18), moonMat);
        moonMesh.position.set(cfg.moon.orbitRadius, 0.15, 0);
        moonMesh.userData = {
          bodyId: cfg.moon.id,
          name: cfg.moon.name,
          roleLabel: cfg.moon.roleLabel,
          description: `Orbiting ${cfg.name} — Click to jump`,
          targetSection: cfg.moon.targetSection,
        };
        moonPivot.add(moonMesh);
        interactableMeshes.push(moonMesh);
      }

      planets.push({
        id: cfg.id,
        name: cfg.name,
        roleLabel: cfg.roleLabel,
        description: cfg.description,
        targetSection: cfg.targetSection,
        projectId: cfg.projectId,
        pivot,
        mesh,
        orbitRing,
        orbitRadius: cfg.orbitRadius,
        orbitSpeed: cfg.orbitSpeed,
        spinSpeed: cfg.spinSpeed,
        angle: cfg.initialAngle,
        moonPivot,
        moonMesh,
        moonSpeed: cfg.moon?.orbitSpeed,
      });
    });

    // 4. Deep-Space Background: Distant Nebulae, Starfield & Cosmic Dust
    const nebulaConfigs = [
      { pos: [-55, 22, -95], scale: 85, c1: 'rgba(28, 48, 98, 0.26)', c2: 'rgba(200, 184, 154, 0.12)' },
      { pos: [62, -18, -110], scale: 95, c1: 'rgba(42, 34, 72, 0.22)', c2: 'rgba(130, 160, 210, 0.12)' },
      { pos: [-15, -34, -125], scale: 75, c1: 'rgba(200, 184, 154, 0.12)', c2: 'rgba(24, 38, 72, 0.2)' },
    ];
    nebulaConfigs.forEach((nc) => {
      const tex = createNebulaTexture(nc.c1, nc.c2, 512);
      disposableTextures.push(tex);
      const spr = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: tex,
          transparent: true,
          depthWrite: false,
        })
      );
      spr.position.set(nc.pos[0], nc.pos[1], nc.pos[2]);
      spr.scale.set(nc.scale, nc.scale * 0.72, 1);
      scene.add(spr);
    });

    // Multi-tone Starfield
    const starCount = 1750;
    const starPos = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const palette = [
      new THREE.Color('#F4F0E8'),
      new THREE.Color('#C8B89A'),
      new THREE.Color('#b8d0f8'),
    ];
    for (let i = 0; i < starCount; i += 1) {
      const r = 75 + Math.random() * 145;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPos[i * 3 + 2] = r * Math.cos(phi);

      const col = palette[i % palette.length];
      starColors[i * 3] = col.r;
      starColors[i * 3 + 1] = col.g;
      starColors[i * 3 + 2] = col.b;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.28,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Subtle Cosmic Dust inside Solar Plane
    const dustCount = 520;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i += 1) {
      const rad = 4 + Math.random() * 34;
      const ang = Math.random() * Math.PI * 2;
      dustPos[i * 3] = Math.cos(ang) * rad;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 3.5;
      dustPos[i * 3 + 2] = Math.sin(ang) * rad;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustPoints = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        color: 0xc8b89a,
        size: 0.08,
        transparent: true,
        opacity: 0.4,
      })
    );
    solarSystemGroup.add(dustPoints);

    // 5. Occasional Shooting Stars
    const shootingStars: ShootingStar[] = [];
    for (let i = 0; i < 3; i += 1) {
      const pts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(-4.5, 1.8, 0)];
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: 0xf4f0e8,
        transparent: true,
        opacity: 0,
      });
      const line = new THREE.Line(geo, mat);
      scene.add(line);
      shootingStars.push({
        line,
        vel: new THREE.Vector3(),
        life: 0,
        maxLife: 1.2,
        cooldown: 2 + i * 3.5,
      });
    }

    // 6. Interactive Orbit Drag, Hover Raycasting, Zoom & Click Navigation
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(-99, -99);
    let dragging = false;
    let dragDistance = 0;
    let prevX = 0;
    let prevY = 0;
    let userYaw = 0;
    let userPitch = 0;
    let userZoomDelta = 0;
    let hoveredMesh: THREE.Object3D | null = null;
    let zoomAnim: { targetMesh: THREE.Object3D; startTime: number } | null = null;

    const isInteractiveDom = (target: EventTarget | null) => {
      if (explorerModeRef.current) return false;
      const el = target as HTMLElement | null;
      return Boolean(
        el?.closest('a, button, input, textarea, select, [role="dialog"], .arch-glass, article, form')
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      if (isInteractiveDom(e.target)) return;
      dragging = true;
      dragDistance = 0;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerNdc.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerNdc.y = -(e.clientY / window.innerHeight) * 2 + 1;

      if (dragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        dragDistance += Math.hypot(dx, dy);
        userYaw += dx * 0.005;
        userPitch = Math.max(-0.45, Math.min(0.65, userPitch + dy * 0.004));
        prevX = e.clientX;
        prevY = e.clientY;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const wasClick = dragging && dragDistance < 7;
      dragging = false;

      if (!wasClick || isInteractiveDom(e.target)) return;

      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(interactableMeshes, false);
      if (hits.length > 0) {
        const hitObj = hits[0].object;
        const data = hitObj.userData;
        if (data?.targetSection && onSelectTargetRef.current) {
          zoomAnim = { targetMesh: hitObj, startTime: performance.now() };
          setTimeout(() => {
            zoomAnim = null;
            onSelectTargetRef.current?.(data.targetSection, data.projectId);
          }, 680);
        }
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (!explorerModeRef.current) return;
      userZoomDelta = Math.max(-14, Math.min(24, userZoomDelta + e.deltaY * 0.015));
    };

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('resize', onResize);

    // Animation Loop
    let rafId = 0;
    const clock = new THREE.Clock();
    const projVec = new THREE.Vector3();
    const lookTarget = new THREE.Vector3(0, 0, 0);
    const desiredCam = new THREE.Vector3(0, 14, 34);
    let lastHoverId: string | null = null;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.getElapsedTime();

      // Rotate Sun & Corona
      sunMesh.rotation.y = t * 0.08;
      const coronaPulse = 1 + Math.sin(t * 1.4) * 0.05;
      coronaInner.scale.set(11.5 * coronaPulse, 11.5 * coronaPulse, 1);

      // Independent Planet Orbits & Axial Rotations
      planets.forEach((p) => {
        p.angle += p.orbitSpeed * dt;
        p.mesh.position.set(
          Math.cos(p.angle) * p.orbitRadius,
          0,
          Math.sin(p.angle) * p.orbitRadius
        );
        p.mesh.rotation.y += p.spinSpeed * dt;

        if (p.moonPivot && p.moonSpeed) {
          p.moonPivot.rotation.y += p.moonSpeed * dt;
        }

        const isActiveSection = p.targetSection === currentChamberRef.current;
        const isHovered = hoveredMesh === p.mesh;
        const targetScale = isHovered ? 1.18 : 1;
        p.mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);

        const ringMat = p.orbitRing.material as THREE.LineBasicMaterial;
        ringMat.opacity = isHovered
          ? 0.72
          : blueprintRef.current
            ? 0.45
            : isActiveSection
              ? 0.38
              : 0.19;
      });

      // Apply user drag rotation gently to the Solar System
      solarSystemGroup.rotation.y += (userYaw - solarSystemGroup.rotation.y) * 0.08;
      solarSystemGroup.rotation.x += (0.22 + userPitch - solarSystemGroup.rotation.x) * 0.08;

      // Update Shooting Stars
      shootingStars.forEach((s) => {
        const mat = s.line.material as THREE.LineBasicMaterial;
        if (s.cooldown > 0) {
          s.cooldown -= dt;
          mat.opacity = 0;
          if (s.cooldown <= 0) {
            s.line.position.set(
              25 + Math.random() * 45,
              15 + Math.random() * 25,
              -30 - Math.random() * 45
            );
            s.vel.set(-34 - Math.random() * 18, -14 - Math.random() * 10, 6);
            s.life = s.maxLife;
          }
        } else {
          s.life -= dt;
          s.line.position.addScaledVector(s.vel, dt);
          mat.opacity = Math.max(0, Math.sin((s.life / s.maxLife) * Math.PI) * 0.85);
          if (s.life <= 0) {
            s.cooldown = 4 + Math.random() * 7;
          }
        }
      });

      // Scroll-Linked Cinematic Camera Flight (or Zoom-To-Planet override)
      if (zoomAnim) {
        const wp = new THREE.Vector3();
        zoomAnim.targetMesh.getWorldPosition(wp);
        desiredCam.set(wp.x + 2.6, wp.y + 1.8, wp.z + 5.2);
        lookTarget.lerp(wp, 0.1);
      } else {
        const sr = scrollRatioRef.current;
        const baseZ = explorerModeRef.current
          ? 36 + userZoomDelta
          : 34 - Math.sin(sr * Math.PI) * 14;
        const baseY = explorerModeRef.current ? 15 : 13.5 - sr * 6.5;
        const baseX = explorerModeRef.current ? 0 : Math.sin(sr * Math.PI * 2) * 8;
        desiredCam.set(
          baseX + pointerNdc.x * 1.4,
          baseY + pointerNdc.y * 0.9,
          baseZ
        );
        lookTarget.lerp(new THREE.Vector3(0, 0, 0), 0.06);
      }

      camera.position.lerp(desiredCam, 0.045);
      camera.lookAt(lookTarget);

      stars.rotation.y = t * 0.004;
      dustPoints.rotation.y = t * 0.01;

      // Hover Raycasting (only when pointer isn't over foreground interactive UI)
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(interactableMeshes, false);
      if (hits.length > 0 && !dragging) {
        const obj = hits[0].object;
        hoveredMesh = obj;
        const data = obj.userData;
        const wp = new THREE.Vector3();
        obj.getWorldPosition(wp);
        projVec.copy(wp).project(camera);

        const sx = (projVec.x * 0.5 + 0.5) * window.innerWidth;
        const sy = (-projVec.y * 0.5 + 0.5) * window.innerHeight;

        if (projVec.z < 1) {
          lastHoverId = data.bodyId;
          setHoveredBody({
            id: data.bodyId,
            name: data.name,
            roleLabel: data.roleLabel,
            description: data.description,
            x: Math.min(window.innerWidth - 230, Math.max(20, sx + 18)),
            y: Math.min(window.innerHeight - 100, Math.max(70, sy - 20)),
          });
        }
      } else {
        hoveredMesh = null;
        if (lastHoverId !== null) {
          lastHoverId = null;
          setHoveredBody(null);
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
      disposableTextures.forEach((tex) => tex.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  return (
    <>
      <div
        ref={containerRef}
        className={`fixed inset-0 z-0 ${explorerMode ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'}`}
        aria-hidden="true"
      />

      {/* Elegant Floating Planet Hover Label */}
      {hoveredBody && !reducedMotion && (
        <div
          style={{ left: hoveredBody.x, top: hoveredBody.y }}
          className="fixed z-40 pointer-events-none max-w-[230px] p-3 rounded-sm bg-[#080c18]/90 backdrop-blur-md border border-[#C8B89A]/55 shadow-cinema-frame transition-opacity duration-150"
        >
          <span className="font-mono text-[9px] tracking-[0.22em] text-[#C8B89A] uppercase block">
            {hoveredBody.roleLabel}
          </span>
          <div className="font-serif text-base text-[#F4F0E8] font-medium mt-0.5">
            {hoveredBody.name}
          </div>
          <p className="font-sans text-[11px] text-[#A5A19A] mt-0.5 leading-snug">
            {hoveredBody.description}
          </p>
          <span className="font-mono text-[9px] text-[#C8B89A]/90 block mt-1.5">
            CLICK TO ZOOM &amp; ENTER &rarr;
          </span>
        </div>
      )}
    </>
  );
};
