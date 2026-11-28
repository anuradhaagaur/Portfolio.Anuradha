import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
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
  atmoMat: THREE.MeshBasicMaterial;
  ringMesh?: THREE.Mesh;
  localParticles?: THREE.Points;
  orbitRing: THREE.LineLoop;
  orbitRadius: number;
  orbitSpeed: number;
  spinSpeed: number;
  angle: number;
  moonPivot?: THREE.Group;
  moonMesh?: THREE.Mesh;
  moonSpeed?: number;
}

interface MeteorStreak {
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
  const warpTriggerRef = useRef<(() => void) | null>(null);

  const [hoveredBody, setHoveredBody] = useState<HoveredBodyState | null>(null);

  // Trigger subtle wormhole space-warp when switching between major chapters
  useEffect(() => {
    if (currentChamberRef.current !== currentChamber) {
      currentChamberRef.current = currentChamber;
      warpTriggerRef.current?.();
    }
  }, [currentChamber]);

  scrollRatioRef.current = scrollRatio;
  explorerModeRef.current = explorerMode;
  blueprintRef.current = blueprintMode;
  onSelectTargetRef.current = onSelectTarget;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    const isMobile = window.innerWidth < 768;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#060913');
    scene.fog = new THREE.FogExp2('#060913', 0.004);

    const camera = new THREE.PerspectiveCamera(
      48,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      460
    );
    camera.position.set(0, 14, 34);

    const renderer = new THREE.WebGLRenderer({
      powerPreference: 'high-performance',
      antialias: !isMobile,
      alpha: false,
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.5));
    renderer.shadowMap.enabled = !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.14;
    container.appendChild(renderer.domElement);

    // Master Solar System Group (rotatable by visitor drag)
    const solarSystemGroup = new THREE.Group();
    solarSystemGroup.rotation.x = 0.22;
    scene.add(solarSystemGroup);

    // 1. Lighting
    scene.add(new THREE.AmbientLight(0x283558, 0.72));
    scene.add(new THREE.HemisphereLight(0x475c8c, 0x090c18, 0.48));

    const sunLight = new THREE.PointLight(0xffebd0, 3.8, 150, 1.12);
    sunLight.position.set(0, 0, 0);
    if (!isMobile) {
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.width = 1024;
      sunLight.shadow.mapSize.height = 1024;
      sunLight.shadow.bias = -0.0005;
    }
    solarSystemGroup.add(sunLight);

    // 2. Central Sun (ANURADHA GAUR) + Solar Flares & Corona
    const disposableTextures: THREE.Texture[] = [];
    const disposableGeos: THREE.BufferGeometry[] = [];
    const disposableMats: THREE.Material[] = [];

    const sunTex = createSunTexture(512);
    disposableTextures.push(sunTex);

    const sunGeo = new THREE.SphereGeometry(2.65, 48, 36);
    const sunMat = new THREE.MeshBasicMaterial({ map: sunTex, color: 0xffe4b5 });
    disposableGeos.push(sunGeo);
    disposableMats.push(sunMat);

    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    sunMesh.userData = {
      bodyId: 'sun',
      name: 'ANURADHA GAUR · CENTRAL STAR',
      roleLabel: 'OPENING SCENE · CORE IDENTITY',
      description: 'Creative Developer · B.Tech CSE · Technology × Creativity',
      targetSection: 'hero' as ChamberId,
    };
    solarSystemGroup.add(sunMesh);

    // Animated Solar Flare Arcs around the photosphere
    const flareGroup = new THREE.Group();
    const flareMat = new THREE.MeshBasicMaterial({
      color: 0xe6be82,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
    });
    disposableMats.push(flareMat);

    for (let i = 0; i < 3; i += 1) {
      const flareGeo = new THREE.TorusGeometry(2.92 + i * 0.14, 0.045, 10, 64, Math.PI * 0.72);
      disposableGeos.push(flareGeo);
      const flare = new THREE.Mesh(flareGeo, flareMat);
      flare.rotation.set(i * 1.1, i * 1.9, i * 0.6);
      flareGroup.add(flare);
    }
    solarSystemGroup.add(flareGroup);

    const innerCoronaTex = createGlowSpriteTexture(
      'rgba(255, 244, 212, 0.95)',
      'rgba(200, 184, 154, 0.44)',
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
    coronaInner.scale.set(11.8, 11.8, 1);
    solarSystemGroup.add(coronaInner);

    const coronaOuter = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: outerCoronaTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    coronaOuter.scale.set(23, 23, 1);
    solarSystemGroup.add(coronaOuter);

    // 3. Planets, Animated Rings, Moons & Project Particle Halos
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
      disposableGeos.push(orbitGeo);
      disposableMats.push(orbitMat);

      const orbitRing = new THREE.LineLoop(orbitGeo, orbitMat);
      orbitRing.rotation.z = cfg.inclination;
      solarSystemGroup.add(orbitRing);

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

      const planetGeo = new THREE.SphereGeometry(cfg.radius, isMobile ? 28 : 44, isMobile ? 20 : 32);
      const planetMat = new THREE.MeshStandardMaterial({
        map,
        bumpMap,
        bumpScale: 0.045,
        roughness: cfg.textureKind === 'oceanic' || cfg.textureKind === 'ice' ? 0.45 : 0.78,
        metalness: cfg.textureKind === 'crystalline' ? 0.35 : 0.08,
      });
      disposableGeos.push(planetGeo);
      disposableMats.push(planetMat);

      const mesh = new THREE.Mesh(planetGeo, planetMat);
      mesh.castShadow = !isMobile;
      mesh.receiveShadow = !isMobile;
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

      // Atmospheric Glow Halo (brightens dynamically on hover)
      const atmoGeo = new THREE.SphereGeometry(cfg.radius * 1.16, 28, 22);
      const atmoMat = new THREE.MeshBasicMaterial({
        color: cfg.atmosphereColor,
        transparent: true,
        opacity: 0.14,
        side: THREE.BackSide,
      });
      disposableGeos.push(atmoGeo);
      disposableMats.push(atmoMat);
      mesh.add(new THREE.Mesh(atmoGeo, atmoMat));

      // Animated Planetary Rings
      let ringMesh: THREE.Mesh | undefined;
      if (cfg.hasRings) {
        const ringTex = createRingTexture(
          cfg.ringColors?.[0] ?? '#C8B89A',
          cfg.ringColors?.[1] ?? '#6b7280'
        );
        disposableTextures.push(ringTex);

        const ringGeo = new THREE.RingGeometry(cfg.radius * 1.4, cfg.radius * 2.38, 64);
        const pos = ringGeo.attributes.position;
        const uv = ringGeo.attributes.uv;
        const v3 = new THREE.Vector3();
        for (let i = 0; i < pos.count; i += 1) {
          v3.fromBufferAttribute(pos, i);
          const dist = v3.length();
          const tNorm = (dist - cfg.radius * 1.4) / (cfg.radius * 0.98);
          uv.setXY(i, Math.min(1, Math.max(0, tNorm)), 0.5);
        }

        const ringMat = new THREE.MeshStandardMaterial({
          map: ringTex,
          transparent: true,
          opacity: 0.84,
          side: THREE.DoubleSide,
          roughness: 0.62,
        });
        disposableGeos.push(ringGeo);
        disposableMats.push(ringMat);

        ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI / 2.25;
        ringMesh.rotation.y = 0.25;
        ringMesh.receiveShadow = !isMobile;
        mesh.add(ringMesh);
      }

      // Unique Local Particle Halo for Project Worlds
      let localParticles: THREE.Points | undefined;
      if (cfg.projectId) {
        const pCount = isMobile ? 28 : 54;
        const pArr = new Float32Array(pCount * 3);
        for (let i = 0; i < pCount; i += 1) {
          const ang = (i / pCount) * Math.PI * 2;
          const r = cfg.radius * (1.55 + Math.random() * 0.75);
          pArr[i * 3] = Math.cos(ang) * r;
          pArr[i * 3 + 1] = (Math.random() - 0.5) * cfg.radius * 0.7;
          pArr[i * 3 + 2] = Math.sin(ang) * r;
        }
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
        const pMat = new THREE.PointsMaterial({
          color: cfg.atmosphereColor,
          size: 0.065,
          transparent: true,
          opacity: 0.7,
        });
        disposableGeos.push(pGeo);
        disposableMats.push(pMat);
        localParticles = new THREE.Points(pGeo, pMat);
        mesh.add(localParticles);
      }

      // Orbiting Moon
      let moonPivot: THREE.Group | undefined;
      let moonMesh: THREE.Mesh | undefined;
      if (cfg.moon) {
        moonPivot = new THREE.Group();
        mesh.add(moonPivot);

        const moonGeo = new THREE.SphereGeometry(cfg.moon.radius, 22, 16);
        const moonMat = new THREE.MeshStandardMaterial({
          color: cfg.moon.color,
          roughness: 0.85,
          metalness: 0.1,
        });
        disposableGeos.push(moonGeo);
        disposableMats.push(moonMat);

        moonMesh = new THREE.Mesh(moonGeo, moonMat);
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
        atmoMat,
        ringMesh,
        localParticles,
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

    // 4. Animated Distant Nebulae
    const nebulaSprites: { sprite: THREE.Sprite; basePos: THREE.Vector3; speed: number }[] = [];
    const nebulaConfigs = [
      { pos: [-55, 22, -98], scale: 88, c1: 'rgba(28, 48, 98, 0.28)', c2: 'rgba(200, 184, 154, 0.14)', speed: 0.12 },
      { pos: [62, -18, -112], scale: 96, c1: 'rgba(42, 34, 72, 0.24)', c2: 'rgba(130, 160, 210, 0.14)', speed: 0.09 },
      { pos: [-15, -34, -126], scale: 78, c1: 'rgba(200, 184, 154, 0.14)', c2: 'rgba(24, 38, 72, 0.22)', speed: 0.15 },
    ];
    nebulaConfigs.forEach((nc) => {
      const tex = createNebulaTexture(nc.c1, nc.c2, 512);
      disposableTextures.push(tex);
      const mat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      });
      disposableMats.push(mat);
      const spr = new THREE.Sprite(mat);
      spr.position.set(nc.pos[0], nc.pos[1], nc.pos[2]);
      spr.scale.set(nc.scale, nc.scale * 0.72, 1);
      scene.add(spr);
      nebulaSprites.push({
        sprite: spr,
        basePos: new THREE.Vector3(nc.pos[0], nc.pos[1], nc.pos[2]),
        speed: nc.speed,
      });
    });

    // 5. Multi-Layer Parallax Twinkling Starfields (GPU ShaderMaterial — 1 draw call per layer)
    const starLayers: { points: THREE.Points; uniformTime: { value: number }; factor: number }[] = [];
    const layerSpecs = [
      { count: isMobile ? 450 : 950, minR: 130, maxR: 230, size: 2.0, factor: 0.35, color: '#b8d0f8' },
      { count: isMobile ? 350 : 750, minR: 85, maxR: 150, size: 2.8, factor: 0.7, color: '#F4F0E8' },
      { count: isMobile ? 180 : 400, minR: 55, maxR: 95, size: 3.4, factor: 1.15, color: '#C8B89A' },
    ];

    layerSpecs.forEach((ls) => {
      const positions = new Float32Array(ls.count * 3);
      const phases = new Float32Array(ls.count);
      for (let i = 0; i < ls.count; i += 1) {
        const r = ls.minR + Math.random() * (ls.maxR - ls.minR);
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi);
        phases[i] = Math.random() * Math.PI * 2;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
      disposableGeos.push(geo);

      const uTime = { value: 0 };
      const mat = new THREE.ShaderMaterial({
        uniforms: {
          uTime,
          uColor: { value: new THREE.Color(ls.color) },
          uSize: { value: ls.size },
        },
        vertexShader: `
          attribute float aPhase;
          varying float vAlpha;
          uniform float uTime;
          uniform float uSize;
          void main() {
            vAlpha = 0.45 + 0.55 * sin(uTime * 1.8 + aPhase);
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = uSize * (160.0 / max(1.0, -mvPosition.z));
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          uniform vec3 uColor;
          varying float vAlpha;
          void main() {
            float d = length(gl_PointCoord - vec2(0.5));
            if (d > 0.5) discard;
            float soft = smoothstep(0.5, 0.05, d);
            gl_FragColor = vec4(uColor, soft * vAlpha);
          }
        `,
        transparent: true,
        depthWrite: false,
      });
      disposableMats.push(mat);
      const pts = new THREE.Points(geo, mat);
      scene.add(pts);
      starLayers.push({ points: pts, uniformTime: uTime, factor: ls.factor });
    });

    // Subtle Cosmic Dust inside Solar Plane
    const dustCount = isMobile ? 220 : 480;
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
    const dustMat = new THREE.PointsMaterial({
      color: 0xc8b89a,
      size: 0.085,
      transparent: true,
      opacity: 0.42,
    });
    disposableGeos.push(dustGeo);
    disposableMats.push(dustMat);
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    solarSystemGroup.add(dustPoints);

    // 6. Meteor Shower System (Pool of 7 sleek meteors)
    const meteors: MeteorStreak[] = [];
    for (let i = 0; i < 7; i += 1) {
      const pts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(-5.2, 2.0, 0)];
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: i % 2 === 0 ? 0xf4f0e8 : 0xc8b89a,
        transparent: true,
        opacity: 0,
      });
      disposableGeos.push(geo);
      disposableMats.push(mat);
      const line = new THREE.Line(geo, mat);
      scene.add(line);
      meteors.push({
        line,
        vel: new THREE.Vector3(),
        life: 0,
        maxLife: 1.05,
        cooldown: 1.2 + i * 2.1,
      });
    }

    // 7. Wormhole Space-Warp Ring + Particle Transition Burst
    const warpGroup = new THREE.Group();
    const warpStreaks: THREE.Line[] = [];
    const streakCount = isMobile ? 22 : 42;
    const warpMat = new THREE.LineBasicMaterial({
      color: 0xc8b89a,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
    });
    disposableMats.push(warpMat);

    for (let i = 0; i < streakCount; i += 1) {
      const ang = (i / streakCount) * Math.PI * 2;
      const rad = 3.2 + Math.random() * 7.5;
      const pts = [
        new THREE.Vector3(Math.cos(ang) * rad, Math.sin(ang) * rad, -8),
        new THREE.Vector3(Math.cos(ang) * rad * 1.15, Math.sin(ang) * rad * 1.15, -26),
      ];
      const g = new THREE.BufferGeometry().setFromPoints(pts);
      disposableGeos.push(g);
      const l = new THREE.Line(g, warpMat);
      warpGroup.add(l);
      warpStreaks.push(l);
    }
    camera.add(warpGroup);
    scene.add(camera);

    const warpState = { intensity: 0 };
    const triggerWarp = () => {
      gsap.killTweensOf(warpState);
      gsap.killTweensOf(camera);
      warpState.intensity = 0;
      gsap.to(warpState, {
        intensity: 0.52,
        duration: 0.25,
        ease: 'power2.out',
        onComplete: () => {
          gsap.to(warpState, { intensity: 0, duration: 0.55, ease: 'power2.inOut' });
        },
      });
      gsap.to(camera, {
        fov: 53,
        duration: 0.28,
        ease: 'power2.out',
        onUpdate: () => camera.updateProjectionMatrix(),
        onComplete: () => {
          gsap.to(camera, {
            fov: 48,
            duration: 0.5,
            ease: 'power2.inOut',
            onUpdate: () => camera.updateProjectionMatrix(),
          });
        },
      });
    };
    warpTriggerRef.current = triggerWarp;

    // Particle Transition Burst Emitter
    const burstCount = 60;
    const burstPos = new Float32Array(burstCount * 3);
    const burstVel: THREE.Vector3[] = [];
    for (let i = 0; i < burstCount; i += 1) {
      burstVel.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 8
        )
      );
    }
    const burstGeo = new THREE.BufferGeometry();
    burstGeo.setAttribute('position', new THREE.BufferAttribute(burstPos, 3));
    const burstMat = new THREE.PointsMaterial({
      color: 0xf4f0e8,
      size: 0.14,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
    });
    disposableGeos.push(burstGeo);
    disposableMats.push(burstMat);
    const burstPoints = new THREE.Points(burstGeo, burstMat);
    scene.add(burstPoints);

    let burstActive = 0;
    const emitBurst = (origin: THREE.Vector3) => {
      const attr = burstGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < burstCount; i += 1) {
        attr.setXYZ(i, origin.x, origin.y, origin.z);
      }
      attr.needsUpdate = true;
      burstActive = 1;
    };

    // 8. Interactive Orbit Drag, Hover Raycasting, GSAP Zoom & Click Navigation
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(-99, -99);
    const smoothPointer = { x: 0, y: 0 };
    let dragging = false;
    let dragDistance = 0;
    let prevX = 0;
    let prevY = 0;
    let userYaw = 0;
    let userPitch = 0;
    let userZoomDelta = 0;
    let hoveredMesh: THREE.Object3D | null = null;
    let zoomAnim: { targetMesh: THREE.Object3D; progress: number } | null = null;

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
          const wp = new THREE.Vector3();
          hitObj.getWorldPosition(wp);
          emitBurst(wp);
          triggerWarp();
          zoomAnim = { targetMesh: hitObj, progress: 0 };
          gsap.to(zoomAnim, {
            progress: 1,
            duration: 0.72,
            ease: 'power3.inOut',
            onComplete: () => {
              zoomAnim = null;
              onSelectTargetRef.current?.(data.targetSection, data.projectId);
            },
          });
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

    // 9. Animation Loop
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

      smoothPointer.x += (pointerNdc.x - smoothPointer.x) * 0.06;
      smoothPointer.y += (pointerNdc.y - smoothPointer.y) * 0.06;

      // Sun & Flare Animation
      sunMesh.rotation.y = t * 0.08;
      flareGroup.rotation.y = -t * 0.14;
      flareGroup.rotation.z = Math.sin(t * 0.4) * 0.15;
      const coronaPulse = 1 + Math.sin(t * 1.4) * 0.06;
      coronaInner.scale.set(11.8 * coronaPulse, 11.8 * coronaPulse, 1);

      // Independent Planet Orbits, Ring Shimmer, Local Particles & Hover Glow
      planets.forEach((p) => {
        p.angle += p.orbitSpeed * dt;
        p.mesh.position.set(
          Math.cos(p.angle) * p.orbitRadius,
          0,
          Math.sin(p.angle) * p.orbitRadius
        );
        p.mesh.rotation.y += p.spinSpeed * dt;

        if (p.ringMesh) {
          p.ringMesh.rotation.z += dt * 0.09;
        }
        if (p.localParticles) {
          p.localParticles.rotation.y -= dt * 0.22;
        }
        if (p.moonPivot && p.moonSpeed) {
          p.moonPivot.rotation.y += p.moonSpeed * dt;
        }

        const isActiveSection = p.targetSection === currentChamberRef.current;
        const isHovered = hoveredMesh === p.mesh;

        // Smooth scale & atmospheric glow response
        const targetScale = isHovered ? 1.2 : 1;
        p.mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
        p.atmoMat.opacity += ((isHovered ? 0.42 : 0.14) - p.atmoMat.opacity) * 0.1;

        const ringMat = p.orbitRing.material as THREE.LineBasicMaterial;
        ringMat.opacity = isHovered
          ? 0.78
          : blueprintRef.current
            ? 0.48
            : isActiveSection
              ? 0.4
              : 0.19;
      });

      // Solar System Drag + Subtle Mouse Parallax Tilt
      solarSystemGroup.rotation.y +=
        (userYaw + smoothPointer.x * 0.06 - solarSystemGroup.rotation.y) * 0.07;
      solarSystemGroup.rotation.x +=
        (0.22 + userPitch - smoothPointer.y * 0.04 - solarSystemGroup.rotation.x) * 0.07;

      // Update Twinkling Star Layers & Parallax
      starLayers.forEach((sl) => {
        sl.uniformTime.value = t;
        sl.points.rotation.y = t * 0.003 * sl.factor + smoothPointer.x * 0.025 * sl.factor;
        sl.points.rotation.x = smoothPointer.y * 0.015 * sl.factor;
      });

      // Update Drifting Nebulae
      nebulaSprites.forEach((ns, idx) => {
        ns.sprite.position.x = ns.basePos.x + Math.sin(t * ns.speed + idx) * 2.2;
        ns.sprite.position.y = ns.basePos.y + Math.cos(t * ns.speed + idx) * 1.4;
      });

      // Update Meteor Showers
      meteors.forEach((m) => {
        const mat = m.line.material as THREE.LineBasicMaterial;
        if (m.cooldown > 0) {
          m.cooldown -= dt;
          mat.opacity = 0;
          if (m.cooldown <= 0) {
            m.line.position.set(
              24 + Math.random() * 50,
              14 + Math.random() * 28,
              -28 - Math.random() * 52
            );
            m.vel.set(-36 - Math.random() * 20, -14 - Math.random() * 10, 5);
            m.life = m.maxLife;
          }
        } else {
          m.life -= dt;
          m.line.position.addScaledVector(m.vel, dt);
          mat.opacity = Math.max(0, Math.sin((m.life / m.maxLife) * Math.PI) * 0.9);
          if (m.life <= 0) {
            m.cooldown = 3 + Math.random() * 7;
          }
        }
      });

      // Update Wormhole Warp & Burst Particles
      warpMat.opacity = warpState.intensity;
      if (warpState.intensity > 0.01) {
        warpGroup.rotation.z += dt * 1.6;
      }

      if (burstActive > 0) {
        burstActive = Math.max(0, burstActive - dt * 1.35);
        burstMat.opacity = burstActive;
        const attr = burstGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < burstCount; i += 1) {
          attr.setXYZ(
            i,
            attr.getX(i) + burstVel[i].x * dt,
            attr.getY(i) + burstVel[i].y * dt,
            attr.getZ(i) + burstVel[i].z * dt
          );
        }
        attr.needsUpdate = true;
      }

      // Smooth Cinematic Camera Flight (Zoom-To-Planet or Scroll-Orbital Curve)
      if (zoomAnim) {
        const wp = new THREE.Vector3();
        zoomAnim.targetMesh.getWorldPosition(wp);
        desiredCam.set(wp.x + 2.4, wp.y + 1.6, wp.z + 4.8);
        lookTarget.lerp(wp, 0.14);
      } else {
        const sr = scrollRatioRef.current;
        const baseZ = explorerModeRef.current
          ? 36 + userZoomDelta
          : 34 - Math.sin(sr * Math.PI) * 14;
        const baseY = explorerModeRef.current ? 15 : 13.5 - sr * 6.5;
        const baseX = explorerModeRef.current ? 0 : Math.sin(sr * Math.PI * 2) * 8;
        desiredCam.set(
          baseX + smoothPointer.x * 1.6,
          baseY + smoothPointer.y * 1.0,
          baseZ
        );
        lookTarget.lerp(new THREE.Vector3(0, 0, 0), 0.06);
      }

      camera.position.lerp(desiredCam, zoomAnim ? 0.12 : 0.045);
      camera.lookAt(lookTarget);

      dustPoints.rotation.y = t * 0.011;

      // Hover Raycasting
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
          if (lastHoverId !== data.bodyId) {
            window.dispatchEvent(new CustomEvent('cosmic-cursor-planet', { detail: { active: true } }));
          }
          lastHoverId = data.bodyId;
          setHoveredBody({
            id: data.bodyId,
            name: data.name,
            roleLabel: data.roleLabel,
            description: data.description,
            x: Math.min(window.innerWidth - 235, Math.max(20, sx + 18)),
            y: Math.min(window.innerHeight - 105, Math.max(70, sy - 20)),
          });
        }
      } else {
        hoveredMesh = null;
        if (lastHoverId !== null) {
          lastHoverId = null;
          setHoveredBody(null);
          window.dispatchEvent(new CustomEvent('cosmic-cursor-planet', { detail: { active: false } }));
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      gsap.killTweensOf(warpState);
      gsap.killTweensOf(camera);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
      disposableTextures.forEach((tex) => tex.dispose());
      disposableGeos.forEach((geo) => geo.dispose());
      disposableMats.forEach((mat) => mat.dispose());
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
          className="fixed z-40 pointer-events-none max-w-[235px] p-3 rounded-sm bg-[#080c18]/90 backdrop-blur-md border border-[#C8B89A]/55 shadow-cinema-frame transition-opacity duration-150"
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
