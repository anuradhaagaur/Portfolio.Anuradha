import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Volume2, VolumeX, Minimize2, Maximize2, Sparkles } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import {
  createAstrolabeRingTexture,
  createMonogramTexture,
  generateMorphTargets,
  type MorphStage,
} from '../../utils/celestialShapes';

export interface CelestialNodeInfo {
  id: string;
  sectionId: string;
  label: string;
  subtitle: string;
  description: string;
  ringIndex: number;
  baseAngle: number;
  color: string;
}

export const CELESTIAL_NODES: CelestialNodeInfo[] = [
  {
    id: 'about',
    sectionId: 'about',
    label: 'ABOUT',
    subtitle: 'Personal Identity',
    description: 'Curiosity-driven CSE student exploring AI, design & human-centered engineering.',
    ringIndex: 0,
    baseAngle: 0.35,
    color: '#F0E5CE',
  },
  {
    id: 'projects',
    sectionId: 'projects',
    label: 'PROJECTS',
    subtitle: 'Creative Work',
    description: 'SURAAG AI, AAVRAN AI, PITSTOP.EV, KWIKO & autonomous systems.',
    ringIndex: 1,
    baseAngle: 1.65,
    color: '#D8BC8A',
  },
  {
    id: 'skills',
    sectionId: 'skills',
    label: 'SKILLS',
    subtitle: 'Technical Abilities',
    description: 'AI architectures, full-stack systems, spatial WebGL & robotics.',
    ringIndex: 2,
    baseAngle: 2.85,
    color: '#C9AB75',
  },
  {
    id: 'journey',
    sectionId: 'education',
    label: 'JOURNEY',
    subtitle: 'Education & Experience',
    description: 'Academic foundations, national hackathons & research milestones.',
    ringIndex: 3,
    baseAngle: 4.1,
    color: '#D8BC8A',
  },
  {
    id: 'contact',
    sectionId: 'contact',
    label: 'CONTACT',
    subtitle: 'Communication',
    description: 'Open an interstellar channel for collaborations & opportunities.',
    ringIndex: 4,
    baseAngle: 5.35,
    color: '#F0E5CE',
  },
];

const CHAMBER_TO_STAGE: Record<string, MorphStage> = {
  hero: 'hero',
  about: 'about',
  philosophy: 'about',
  projects: 'projects',
  archive: 'projects',
  skills: 'skills',
  education: 'journey',
  achievements: 'journey',
  contact: 'contact',
};

const STAGE_TITLES: Record<MorphStage, string> = {
  hero: 'CELESTIAL SPHERE',
  about: 'MONOGRAM // AG',
  projects: 'ORBITAL SYSTEM',
  skills: 'NEURAL LATTICE',
  journey: 'SPIRAL GALAXY',
  contact: 'GOLDEN INFINITY',
};

interface CelestialCoreProps {
  currentChamber?: string;
  onNavigateSection?: (sectionId: string) => void;
  reducedMotion?: boolean;
  hasWebGL?: boolean;
  variant?: 'hero' | 'docked';
  className?: string;
}

const VERTEX_SHADER = `
  uniform float uTime;
  uniform float uMorph;
  uniform float uPixelRatio;
  uniform float uSphereScale;
  uniform float uBurst;
  uniform float uRippleProgress;
  uniform vec3 uPointer3D;
  uniform float uPointerActive;

  attribute vec3 aPosPrev;
  attribute vec3 aPosNext;
  attribute float aSeed;
  attribute float aSize;

  varying float vAlpha;
  varying float vHeat;
  varying float vSeed;

  void main() {
    float smoothMorph = smoothstep(0.0, 1.0, uMorph);
    vec3 basePos = mix(aPosPrev, aPosNext, smoothMorph) * uSphereScale;

    // Subtle organic breathing & orbital drift
    float phase = aSeed * 6.2831853 + uTime * (0.45 + aSeed * 0.35);
    basePos.x += sin(phase) * 0.024;
    basePos.y += cos(phase * 0.87) * 0.024;
    basePos.z += sin(phase * 1.13) * 0.024;

    // Pointer magnetic attraction & gentle gravitational lens distortion
    vec3 toPointer = uPointer3D - basePos;
    float pDist = length(toPointer);
    float influence = exp(-pDist * pDist * 1.45) * uPointerActive;
    vec3 perp = normalize(cross(basePos + vec3(0.001, 0.002, 0.0), vec3(0.0, 1.0, 0.0)));
    basePos += normalize(toPointer + vec3(0.0001)) * influence * 0.14;
    basePos += perp * influence * 0.06 * sin(uTime * 2.0 + aSeed * 12.0);

    // Click / Easter egg outward burst + gravitational shockwave
    if (uBurst > 0.001) {
      vec3 dir = normalize(basePos + vec3(sin(aSeed * 31.0), cos(aSeed * 19.0), sin(aSeed * 43.0)) * 0.25);
      basePos += dir * uBurst * (0.65 + aSeed * 1.25);
    }

    if (uRippleProgress > 0.0 && uRippleProgress < 1.0) {
      float ringRadius = uRippleProgress * 2.6;
      float radialDist = length(basePos);
      float band = exp(-pow((radialDist - ringRadius) * 4.5, 2.0));
      basePos += normalize(basePos + vec3(0.0001)) * band * 0.18 * (1.0 - uRippleProgress);
    }

    vec4 mvPosition = modelViewMatrix * vec4(basePos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float sizePulse = 0.85 + 0.28 * sin(uTime * 1.9 + aSeed * 18.0);
    gl_PointSize = clamp((aSize * sizePulse * (22.0 + influence * 14.0)) * uPixelRatio / max(1.2, -mvPosition.z), 1.5, 16.0);

    vHeat = clamp(influence * 1.1 + uBurst * 0.7 + (1.0 - smoothstep(0.0, 1.8, length(basePos))) * 0.45, 0.0, 1.0);
    vAlpha = clamp(0.45 + aSeed * 0.45 + influence * 0.35, 0.0, 1.0);
    vSeed = aSeed;
  }
`;

const FRAGMENT_SHADER = `
  uniform float uOpacity;
  varying float vAlpha;
  varying float vHeat;
  varying float vSeed;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float coreGlow = exp(-d * d * 18.0);
    float halo = smoothstep(0.5, 0.04, d) * 0.55;
    float intensity = coreGlow + halo;

    // Strictly curated observatory palette: Antique Gold (#C9AB75), Champagne Gold (#D8BC8A), Starlight Ivory (#F0E5CE)
    vec3 cAntique = vec3(0.788, 0.671, 0.459);
    vec3 cChampagne = vec3(0.847, 0.737, 0.541);
    vec3 cIvory = vec3(0.941, 0.898, 0.808);

    vec3 col = mix(cAntique, cChampagne, clamp(vSeed * 0.9, 0.0, 1.0));
    col = mix(col, cIvory, clamp(vHeat * 0.85 + coreGlow * 0.45, 0.0, 1.0));

    gl_FragColor = vec4(col, intensity * vAlpha * uOpacity);
  }
`;

export const CelestialCore: React.FC<CelestialCoreProps> = ({
  currentChamber = 'hero',
  onNavigateSection,
  reducedMotion = false,
  hasWebGL = true,
  variant = 'hero',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredNode, setHoveredNode] = useState<CelestialNodeInfo | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [easterEggActive, setEasterEggActive] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => soundEngine.isEnabled());
  const [dockCollapsed, setDockCollapsed] = useState(false);

  const stage = useMemo<MorphStage>(
    () => CHAMBER_TO_STAGE[currentChamber] ?? 'hero',
    [currentChamber]
  );

  // Latest state refs read by WebGL animation loop without recreating scene
  const stageRef = useRef<MorphStage>(stage);
  const onNavigateRef = useRef(onNavigateSection);
  const hoveredNodeRef = useRef<string | null>(null);
  const dockCollapsedRef = useRef(dockCollapsed);

  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  useEffect(() => {
    onNavigateRef.current = onNavigateSection;
  }, [onNavigateSection]);

  useEffect(() => {
    dockCollapsedRef.current = dockCollapsed;
  }, [dockCollapsed]);

  useEffect(() => {
    return soundEngine.subscribe(setSoundEnabled);
  }, []);

  const triggerNavigation = (sectionId: string) => {
    soundEngine.playTransitionWhoosh();
    if (onNavigateRef.current) {
      onNavigateRef.current(sectionId);
      return;
    }
    const targetEl = document.getElementById(sectionId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion || !hasWebGL) return;
    if (variant === 'docked' && dockCollapsed) return;

    const isHero = variant === 'hero';
    const width = container.clientWidth || (isHero ? 420 : 176);
    const height = container.clientHeight || (isHero ? 420 : 176);
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const isTablet = typeof window !== 'undefined' && window.innerWidth >= 768 && window.innerWidth < 1024;
    const particleCount = !isHero ? 1200 : isMobile ? 800 : isTablet ? 1600 : 3400;

    // 1. Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 2. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0, isHero ? 5.6 : 5.2);

    // Subtle directional/point lighting for orbiting planetoids & center metallic core
    const ambientLight = new THREE.AmbientLight(0xd8bc8a, 0.55);
    scene.add(ambientLight);
    const keyLight = new THREE.PointLight(0xf0e5ce, 2.2, 16);
    keyLight.position.set(2.5, 2.8, 3.6);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x717d94, 0.9, 14);
    rimLight.position.set(-3.0, -2.4, -2.0);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 3. Depth Starfield behind the core
    const starCount = isHero ? (isMobile ? 160 : 380) : 90;
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 3.2 + Math.random() * 5.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = -Math.abs(r * Math.cos(phi)) * 0.7 - 0.6;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xf0e5ce,
      size: 0.032,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // 4. GPU Particle Core with 6 Morph Targets
    const morphTargets = generateMorphTargets(particleCount);
    const initialStage = stageRef.current;
    let activePrevStage: MorphStage = initialStage;
    let activeTargetStage: MorphStage = initialStage;
    let morphProgress = 1.0;

    const coreGeo = new THREE.BufferGeometry();
    const initialArr = new Float32Array(morphTargets[initialStage]);
    const prevAttr = new THREE.BufferAttribute(new Float32Array(initialArr), 3);
    const nextAttr = new THREE.BufferAttribute(new Float32Array(initialArr), 3);
    // Required by Three.js bounding/culling even when shader overrides position
    coreGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(initialArr), 3));
    coreGeo.setAttribute('aPosPrev', prevAttr);
    coreGeo.setAttribute('aPosNext', nextAttr);

    const seeds = new Float32Array(particleCount);
    const sizes = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      seeds[i] = Math.random();
      sizes[i] = 0.75 + Math.random() * 0.95;
    }
    coreGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    coreGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));

    const coreMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uMorph: { value: 1 },
        uPixelRatio: { value: dpr },
        uSphereScale: { value: 0.01 },
        uBurst: { value: 0 },
        uRippleProgress: { value: 0 },
        uPointer3D: { value: new THREE.Vector3(0, 0, 0) },
        uPointerActive: { value: 0 },
        uOpacity: { value: 0 },
      },
    });
    const corePoints = new THREE.Points(coreGeo, coreMat);
    rootGroup.add(corePoints);

    // Central golden spark & Metallic "AG" Monogram Sprite + clickable hit sphere
    const monogramTex = createMonogramTexture(512);
    const monogramMat = new THREE.SpriteMaterial({
      map: monogramTex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const monogramSprite = new THREE.Sprite(monogramMat);
    monogramSprite.scale.set(0.88, 0.88, 1);
    rootGroup.add(monogramSprite);

    const sparkGeo = new THREE.SphereGeometry(0.11, 20, 20);
    const sparkMat = new THREE.MeshBasicMaterial({
      color: 0xf0e5ce,
      transparent: true,
      opacity: 0,
    });
    const sparkMesh = new THREE.Mesh(sparkGeo, sparkMat);
    rootGroup.add(sparkMesh);

    const centerHitGeo = new THREE.SphereGeometry(0.45, 16, 16);
    const centerHitMat = new THREE.MeshBasicMaterial({ visible: false });
    const centerHitMesh = new THREE.Mesh(centerHitGeo, centerHitMat);
    centerHitMesh.userData = { type: 'monogram' };
    rootGroup.add(centerHitMesh);

    // 5. Fine Astronomical Coordinate Meridians
    const meridianGroup = new THREE.Group();
    const meridianMat = new THREE.LineBasicMaterial({
      color: 0x717d94,
      transparent: true,
      opacity: 0,
    });
    const meridianGeos: THREE.BufferGeometry[] = [];
    for (let m = 0; m < 3; m++) {
      const pts: THREE.Vector3[] = [];
      const rad = 1.62;
      for (let a = 0; a <= 72; a++) {
        const ang = (a / 72) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(ang) * rad, Math.sin(ang) * rad, 0));
      }
      const g = new THREE.BufferGeometry().setFromPoints(pts);
      meridianGeos.push(g);
      const line = new THREE.Line(g, meridianMat);
      line.rotation.y = (m * Math.PI) / 3;
      line.rotation.x = 0.25 * (m - 1);
      meridianGroup.add(line);
    }
    rootGroup.add(meridianGroup);

    // 6. Five Independently Rotating 3D Astrolabe Orbital Rings
    const astrolabeTex = createAstrolabeRingTexture(1024);
    interface RingItem {
      group: THREE.Group;
      baseSpeed: number;
      currentSpeed: number;
      tiltX: number;
      tiltZ: number;
      radius: number;
      mesh: THREE.Mesh;
      mat: THREE.MeshBasicMaterial;
      geo: THREE.RingGeometry;
    }
    const ringConfigs = [
      { radius: 1.32, width: 0.11, tiltX: 0.42, tiltZ: 0.18, speed: 0.22, opacity: 0.65 },
      { radius: 1.54, width: 0.12, tiltX: -0.58, tiltZ: 0.34, speed: -0.17, opacity: 0.56 },
      { radius: 1.76, width: 0.13, tiltX: 0.28, tiltZ: -0.62, speed: 0.13, opacity: 0.48 },
      { radius: 1.98, width: 0.11, tiltX: -0.74, tiltZ: -0.26, speed: -0.10, opacity: 0.42 },
      { radius: 2.18, width: 0.12, tiltX: 0.85, tiltZ: 0.48, speed: 0.08, opacity: 0.36 },
    ];
    const rings: RingItem[] = ringConfigs.map((cfg) => {
      const grp = new THREE.Group();
      grp.rotation.x = cfg.tiltX;
      grp.rotation.z = cfg.tiltZ;
      const geo = new THREE.RingGeometry(cfg.radius - cfg.width * 0.5, cfg.radius + cfg.width * 0.5, 96);
      const mat = new THREE.MeshBasicMaterial({
        map: astrolabeTex,
        color: 0xd8bc8a,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      grp.add(mesh);
      rootGroup.add(grp);
      return {
        group: grp,
        baseSpeed: cfg.speed,
        currentSpeed: cfg.speed,
        tiltX: cfg.tiltX,
        tiltZ: cfg.tiltZ,
        radius: cfg.radius,
        mesh,
        mat,
        geo,
      };
    });

    // Small ambient orbiting planets with particle trails
    interface PlanetOrbiter {
      mesh: THREE.Mesh;
      ringIndex: number;
      angle: number;
      speed: number;
      trailPositions: Float32Array;
      trailGeo: THREE.BufferGeometry;
      trailLine: THREE.Line;
    }
    const planetGeos: THREE.BufferGeometry[] = [];
    const planetMats: THREE.Material[] = [];
    const planetOrbiters: PlanetOrbiter[] = [];
    const trailLength = 16;

    if (isHero) {
      const planetSpecs = [
        { ringIndex: 0, size: 0.042, color: 0xc9ab75, angle: 2.1, speed: 0.42 },
        { ringIndex: 2, size: 0.052, color: 0x717d94, angle: 0.9, speed: 0.28 },
        { ringIndex: 4, size: 0.046, color: 0xd8bc8a, angle: 3.8, speed: 0.21 },
      ];
      for (const spec of planetSpecs) {
        const pGeo = new THREE.SphereGeometry(spec.size, 18, 18);
        const pMat = new THREE.MeshStandardMaterial({
          color: spec.color,
          metalness: 0.55,
          roughness: 0.35,
          emissive: 0x151b29,
          emissiveIntensity: 0.35,
        });
        planetGeos.push(pGeo);
        planetMats.push(pMat);
        const pMesh = new THREE.Mesh(pGeo, pMat);
        rings[spec.ringIndex].group.add(pMesh);

        const tPos = new Float32Array(trailLength * 3);
        const tGeo = new THREE.BufferGeometry();
        tGeo.setAttribute('position', new THREE.BufferAttribute(tPos, 3));
        const tMat = new THREE.LineBasicMaterial({
          color: 0xc9ab75,
          transparent: true,
          opacity: 0.28,
        });
        planetGeos.push(tGeo);
        planetMats.push(tMat);
        const tLine = new THREE.Line(tGeo, tMat);
        rings[spec.ringIndex].group.add(tLine);

        planetOrbiters.push({
          mesh: pMesh,
          ringIndex: spec.ringIndex,
          angle: spec.angle,
          speed: spec.speed,
          trailPositions: tPos,
          trailGeo: tGeo,
          trailLine: tLine,
        });
      }
    }

    // 7. Five Interactive Navigation Nodes + Tether Line + Constellation Web
    interface NodeObj {
      info: CelestialNodeInfo;
      mesh: THREE.Mesh;
      haloMesh: THREE.Mesh;
      hitMesh: THREE.Mesh;
      angle: number;
      targetScale: number;
      currentScale: number;
    }
    const nodeCoreGeo = new THREE.SphereGeometry(0.068, 22, 22);
    const nodeHaloGeo = new THREE.RingGeometry(0.095, 0.12, 32);
    const nodeHitGeo = new THREE.SphereGeometry(0.22, 12, 12);
    const nodeObjs: NodeObj[] = [];

    if (isHero) {
      for (const info of CELESTIAL_NODES) {
        const coreMatN = new THREE.MeshStandardMaterial({
          color: info.color,
          emissive: 0xc9ab75,
          emissiveIntensity: 0.45,
          metalness: 0.65,
          roughness: 0.25,
          transparent: true,
          opacity: 0,
        });
        const haloMatN = new THREE.MeshBasicMaterial({
          color: 0xf0e5ce,
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide,
        });
        const hitMatN = new THREE.MeshBasicMaterial({ visible: false });

        const mesh = new THREE.Mesh(nodeCoreGeo, coreMatN);
        const haloMesh = new THREE.Mesh(nodeHaloGeo, haloMatN);
        const hitMesh = new THREE.Mesh(nodeHitGeo, hitMatN);
        hitMesh.userData = { type: 'node', node: info };

        const ringRadius = rings[info.ringIndex].radius;
        const x = Math.cos(info.baseAngle) * ringRadius;
        const y = Math.sin(info.baseAngle) * ringRadius;
        mesh.position.set(x, y, 0);
        haloMesh.position.set(x, y, 0);
        hitMesh.position.set(x, y, 0);

        rings[info.ringIndex].group.add(mesh);
        rings[info.ringIndex].group.add(haloMesh);
        rings[info.ringIndex].group.add(hitMesh);

        nodeObjs.push({
          info,
          mesh,
          haloMesh,
          hitMesh,
          angle: info.baseAngle,
          targetScale: 1,
          currentScale: 1,
        });
      }
    }

    // Animated golden tether line from hovered node to core center
    const tetherPositions = new Float32Array(6);
    const tetherGeo = new THREE.BufferGeometry();
    tetherGeo.setAttribute('position', new THREE.BufferAttribute(tetherPositions, 3));
    const tetherMat = new THREE.LineBasicMaterial({
      color: 0xf0e5ce,
      transparent: true,
      opacity: 0,
    });
    const tetherLine = new THREE.Line(tetherGeo, tetherMat);
    scene.add(tetherLine);

    // Constellation web connecting hovered node + skills neural filaments
    const constMaxSegments = 18;
    const constPositions = new Float32Array(constMaxSegments * 6);
    const constGeo = new THREE.BufferGeometry();
    constGeo.setAttribute('position', new THREE.BufferAttribute(constPositions, 3));
    const constMat = new THREE.LineBasicMaterial({
      color: 0xd8bc8a,
      transparent: true,
      opacity: 0,
    });
    const constellationLines = new THREE.LineSegments(constGeo, constMat);
    rootGroup.add(constellationLines);

    // Fading Golden Cursor Trail
    const cursorTrailLen = 22;
    const cursorTrailArr = new Float32Array(cursorTrailLen * 3);
    const cursorTrailGeo = new THREE.BufferGeometry();
    cursorTrailGeo.setAttribute('position', new THREE.BufferAttribute(cursorTrailArr, 3));
    const cursorTrailMat = new THREE.PointsMaterial({
      color: 0xf0e5ce,
      size: 0.055,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const cursorTrailPoints = new THREE.Points(cursorTrailGeo, cursorTrailMat);
    scene.add(cursorTrailPoints);

    // 8. Interaction & Physics State
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(99, 99);
    const pointerPlanePos = new THREE.Vector3(0, 0, 0);
    let pointerActive = 0;
    let isDragging = false;
    let dragMoved = false;
    let lastClientX = 0;
    let lastClientY = 0;
    let rotVelX = 0;
    let rotVelY = 0;
    let userRotX = 0;
    let userRotY = 0;
    let lastInteractionTime = performance.now();

    let rippleProgress = 0;
    let rippleActive = false;
    let burstLevel = 0;
    let easterEggTimer = 0;

    // 2.6s Entrance Choreography State (skip if already seen in this session or docked)
    const introKey = 'celestial_core_intro_v1';
    const hasSeenIntro = !isHero || typeof sessionStorage === 'undefined' || sessionStorage.getItem(introKey) === '1';
    if (isHero && typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem(introKey, '1');
    }
    const introStart = hasSeenIntro ? performance.now() - 3000 : performance.now();

    const updatePointerWorld = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      pointerActive = 1.0;
      lastInteractionTime = performance.now();

      // Project onto z=0 plane in local root space
      const vec = new THREE.Vector3(pointerNDC.x, pointerNDC.y, 0.5).unproject(camera);
      const dir = vec.sub(camera.position).normalize();
      const dist = -camera.position.z / dir.z;
      const worldPt = camera.position.clone().add(dir.multiplyScalar(dist));
      pointerPlanePos.copy(worldPt);
      rootGroup.worldToLocal(pointerPlanePos);

      // Shift trail positions
      for (let i = cursorTrailLen - 1; i > 0; i--) {
        cursorTrailArr[i * 3] = cursorTrailArr[(i - 1) * 3];
        cursorTrailArr[i * 3 + 1] = cursorTrailArr[(i - 1) * 3 + 1];
        cursorTrailArr[i * 3 + 2] = cursorTrailArr[(i - 1) * 3 + 2];
      }
      cursorTrailArr[0] = worldPt.x;
      cursorTrailArr[1] = worldPt.y;
      cursorTrailArr[2] = worldPt.z + 0.15;
      cursorTrailGeo.attributes.position.needsUpdate = true;
      cursorTrailMat.opacity = 0.65;
    };

    const performRaycast = (clientX: number, clientY: number) => {
      if (!isHero) return;
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      raycaster.setFromCamera(pointerNDC, camera);
      const targets: THREE.Object3D[] = [centerHitMesh, ...nodeObjs.map((n) => n.hitMesh)];
      const hits = raycaster.intersectObjects(targets, false);

      if (hits.length > 0) {
        const hitData = hits[0].object.userData;
        if (hitData.type === 'node') {
          const hitNode = hitData.node as CelestialNodeInfo;
          if (hoveredNodeRef.current !== hitNode.id) {
            hoveredNodeRef.current = hitNode.id;
            setHoveredNode(hitNode);
            soundEngine.playHoverChime(hitNode.ringIndex);
            window.dispatchEvent(new CustomEvent('cosmic-cursor-planet', { detail: { active: true } }));
          }
          setTooltipPos({
            x: Math.min(82, Math.max(18, ((clientX - rect.left) / rect.width) * 100)),
            y: Math.min(82, Math.max(18, ((clientY - rect.top) / rect.height) * 100)),
          });
          renderer.domElement.style.cursor = 'pointer';
          return;
        }
        if (hitData.type === 'monogram') {
          if (hoveredNodeRef.current !== null) {
            hoveredNodeRef.current = null;
            setHoveredNode(null);
            window.dispatchEvent(new CustomEvent('cosmic-cursor-planet', { detail: { active: false } }));
          }
          renderer.domElement.style.cursor = 'pointer';
          return;
        }
      }

      if (hoveredNodeRef.current !== null) {
        hoveredNodeRef.current = null;
        setHoveredNode(null);
        window.dispatchEvent(new CustomEvent('cosmic-cursor-planet', { detail: { active: false } }));
      }
      renderer.domElement.style.cursor = isDragging ? 'grabbing' : 'grab';
    };

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragMoved = false;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      lastInteractionTime = performance.now();
      updatePointerWorld(e.clientX, e.clientY);
      renderer.domElement.style.cursor = 'grabbing';
    };

    const handlePointerMove = (e: PointerEvent) => {
      updatePointerWorld(e.clientX, e.clientY);
      if (isDragging) {
        const dx = e.clientX - lastClientX;
        const dy = e.clientY - lastClientY;
        if (Math.hypot(dx, dy) > 4) dragMoved = true;
        rotVelY = dx * 0.0052;
        rotVelX = dy * 0.0052;
        userRotY += rotVelY;
        userRotX += rotVelX;
        userRotX = Math.max(-0.95, Math.min(0.95, userRotX));
        lastClientX = e.clientX;
        lastClientY = e.clientY;
      } else {
        performRaycast(e.clientX, e.clientY);
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      const wasClick = !dragMoved;
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';

      if (wasClick && isHero) {
        updatePointerWorld(e.clientX, e.clientY);
        raycaster.setFromCamera(pointerNDC, camera);
        const targets: THREE.Object3D[] = [centerHitMesh, ...nodeObjs.map((n) => n.hitMesh)];
        const hits = raycaster.intersectObjects(targets, false);
        if (hits.length > 0) {
          const hitData = hits[0].object.userData;
          if (hitData.type === 'node') {
            const node = hitData.node as CelestialNodeInfo;
            rippleActive = true;
            rippleProgress = 0.01;
            burstLevel = 0.72;
            triggerNavigation(node.sectionId);
          } else if (hitData.type === 'monogram') {
            rippleActive = true;
            rippleProgress = 0.01;
            burstLevel = 1.35;
            easterEggTimer = 4.2;
            setEasterEggActive(true);
            soundEngine.playDiscoveryChord();
          }
        }
      }
    };

    const handlePointerLeave = () => {
      isDragging = false;
      pointerActive = 0;
      if (hoveredNodeRef.current !== null) {
        hoveredNodeRef.current = null;
        setHoveredNode(null);
        window.dispatchEvent(new CustomEvent('cosmic-cursor-planet', { detail: { active: false } }));
      }
      renderer.domElement.style.cursor = 'default';
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    domEl.addEventListener('pointerleave', handlePointerLeave);

    // ResizeObserver & Visibility / Intersection pausing
    let isInViewport = true;
    const resizeObs = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(64, entry.contentRect.width);
        const h = Math.max(64, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObs.observe(container);

    const intersectObs = new IntersectionObserver(
      (entries) => {
        isInViewport = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    intersectObs.observe(container);

    // Animation Loop
    let rafId = 0;
    let prevTime = performance.now();
    const tmpWorldNode = new THREE.Vector3();
    const tmpOrigin = new THREE.Vector3();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isInViewport || document.visibilityState === 'hidden') return;

      const now = performance.now();
      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;
      const elapsed = now / 1000;

      // Phased 2.6s Entrance Choreography
      const introSec = (now - introStart) / 1000;
      const pStars = THREE.MathUtils.clamp(introSec / 0.4, 0, 1);
      const pSpark = THREE.MathUtils.clamp((introSec - 0.35) / 0.45, 0, 1);
      const pSphere = THREE.MathUtils.clamp((introSec - 0.75) / 0.55, 0, 1);
      const pRings = THREE.MathUtils.clamp((introSec - 1.25) / 0.55, 0, 1);
      const pMono = THREE.MathUtils.clamp((introSec - 1.75) / 0.45, 0, 1);
      const pNodes = THREE.MathUtils.clamp((introSec - 2.15) / 0.45, 0, 1);

      starMat.opacity = pStars * 0.55;
      starField.rotation.y += dt * 0.015;
      starField.rotation.x += dt * 0.005;

      // Central Spark fade in then yield slightly as sphere expands
      sparkMat.opacity = pSpark * (1.0 - pSphere * 0.55);
      const sparkPulse = 0.8 + Math.sin(elapsed * 2.8) * 0.14;
      sparkMesh.scale.setScalar(pSpark * sparkPulse);

      coreMat.uniforms.uTime.value = elapsed;
      coreMat.uniforms.uOpacity.value = pSphere;
      coreMat.uniforms.uSphereScale.value = 0.15 + 0.85 * (1 - Math.pow(1 - pSphere, 3));
      meridianMat.opacity = pRings * 0.22;

      monogramMat.opacity = pMono * (easterEggTimer > 0 ? 0.35 : 0.96);
      const monoScale = (0.72 + 0.16 * pMono) * (1 + Math.sin(elapsed * 1.4) * 0.025);
      monogramSprite.scale.set(monoScale, monoScale, 1);

      // Handle Scroll Morph Target Transitions smoothly
      const desiredStage = stageRef.current;
      if (desiredStage !== activeTargetStage) {
        activePrevStage = activeTargetStage;
        activeTargetStage = desiredStage;
        (coreGeo.attributes.aPosPrev.array as Float32Array).set(morphTargets[activePrevStage]);
        (coreGeo.attributes.aPosNext.array as Float32Array).set(morphTargets[activeTargetStage]);
        coreGeo.attributes.aPosPrev.needsUpdate = true;
        coreGeo.attributes.aPosNext.needsUpdate = true;
        morphProgress = 0;
        soundEngine.playOrbitTick();
      }
      if (morphProgress < 1) {
        morphProgress = Math.min(1, morphProgress + dt * 1.35);
        coreMat.uniforms.uMorph.value = morphProgress;
      }

      // Pointer influence + gravitational ripple + Easter egg decay
      pointerActive = Math.max(0, pointerActive - dt * 0.35);
      coreMat.uniforms.uPointerActive.value = pointerActive;
      coreMat.uniforms.uPointer3D.value.lerp(pointerPlanePos, 0.16);
      cursorTrailMat.opacity = Math.max(0, cursorTrailMat.opacity - dt * 0.75);

      if (rippleActive) {
        rippleProgress += dt * 1.15;
        if (rippleProgress >= 1) {
          rippleActive = false;
          rippleProgress = 0;
        }
      }
      coreMat.uniforms.uRippleProgress.value = rippleProgress;

      if (easterEggTimer > 0) {
        easterEggTimer = Math.max(0, easterEggTimer - dt);
        if (easterEggTimer === 0) {
          setEasterEggActive(false);
        }
      }
      const targetBurst = easterEggTimer > 1.2 ? 0.88 : 0;
      burstLevel += (targetBurst - burstLevel) * Math.min(1, dt * 4.5);
      coreMat.uniforms.uBurst.value = burstLevel;

      // Drag inertia + smooth return to neutral orientation after inactivity
      if (!isDragging) {
        userRotY += rotVelY;
        userRotX += rotVelX;
        rotVelX *= 0.93;
        rotVelY *= 0.93;

        if (now - lastInteractionTime > 2600) {
          userRotX += (0 - userRotX) * dt * 1.15;
          userRotY += (0 - userRotY) * dt * 0.85;
        }
      }

      const parallaxX = pointerActive > 0 ? pointerNDC.y * -0.14 : 0;
      const parallaxY = pointerActive > 0 ? pointerNDC.x * 0.16 : 0;
      rootGroup.rotation.x += (userRotX + parallaxX - rootGroup.rotation.x) * Math.min(1, dt * 5.0);
      rootGroup.rotation.y += (userRotY + parallaxY - rootGroup.rotation.y) * Math.min(1, dt * 5.0);
      corePoints.rotation.y += dt * 0.08;

      // Rotate 5 Astrolabe Rings + tilt slightly toward cursor
      rings.forEach((ring, idx) => {
        const isRingHovered = hoveredNodeRef.current && CELESTIAL_NODES.find((n) => n.id === hoveredNodeRef.current)?.ringIndex === idx;
        const speedMult = isRingHovered ? 0.16 : 1.0;
        ring.currentSpeed += (ring.baseSpeed * speedMult - ring.currentSpeed) * Math.min(1, dt * 5.5);
        ring.group.rotation.z += ring.currentSpeed * dt;
        const targetTiltX = ring.tiltX + (pointerActive > 0 ? pointerNDC.y * 0.08 * (idx % 2 === 0 ? 1 : -1) : 0);
        ring.group.rotation.x += (targetTiltX - ring.group.rotation.x) * Math.min(1, dt * 4);
        ring.mat.opacity = pRings * ringConfigs[idx].opacity * (isRingHovered ? 1.35 : 1.0);
      });

      // Ambient orbiting planetoids & their particle trails
      for (const p of planetOrbiters) {
        p.angle += p.speed * dt;
        const rad = rings[p.ringIndex].radius;
        const px = Math.cos(p.angle) * rad;
        const py = Math.sin(p.angle) * rad;
        p.mesh.position.set(px, py, 0);
        p.mesh.rotation.y += dt * 0.9;

        for (let i = trailLength - 1; i > 0; i--) {
          p.trailPositions[i * 3] = p.trailPositions[(i - 1) * 3];
          p.trailPositions[i * 3 + 1] = p.trailPositions[(i - 1) * 3 + 1];
          p.trailPositions[i * 3 + 2] = p.trailPositions[(i - 1) * 3 + 2];
        }
        p.trailPositions[0] = px;
        p.trailPositions[1] = py;
        p.trailPositions[2] = 0;
        p.trailGeo.attributes.position.needsUpdate = true;
      }

      // 5 Interactive Navigation Nodes + Tether Line + Constellation Web
      let activeHoveredObj: NodeObj | null = null;
      for (const n of nodeObjs) {
        const isHovered = hoveredNodeRef.current === n.info.id;
        if (isHovered) activeHoveredObj = n;
        const ringRad = rings[n.info.ringIndex].radius;
        if (!isHovered) {
          n.angle += dt * (0.065 + n.info.ringIndex * 0.012);
        }
        const nx = Math.cos(n.angle) * ringRad;
        const ny = Math.sin(n.angle) * ringRad;
        n.mesh.position.set(nx, ny, 0);
        n.haloMesh.position.set(nx, ny, 0);
        n.hitMesh.position.set(nx, ny, 0);

        // Keep halo facing camera gently
        n.haloMesh.lookAt(camera.position);

        n.targetScale = isHovered ? 1.55 : 1.0;
        n.currentScale += (n.targetScale - n.currentScale) * Math.min(1, dt * 9);
        n.mesh.scale.setScalar(n.currentScale * pNodes);
        n.haloMesh.scale.setScalar((isHovered ? 1.75 : 1.0 + Math.sin(elapsed * 2.5 + n.info.ringIndex) * 0.08) * pNodes);

        const cMat = n.mesh.material as THREE.MeshStandardMaterial;
        const hMat = n.haloMesh.material as THREE.MeshBasicMaterial;
        cMat.opacity = pNodes;
        cMat.emissiveIntensity = isHovered ? 1.35 : 0.45;
        hMat.opacity = pNodes * (isHovered ? 0.92 : 0.35);
      }

      // Draw animated golden line between hovered node and core + constellation web
      if (activeHoveredObj) {
        activeHoveredObj.mesh.getWorldPosition(tmpWorldNode);
        rootGroup.getWorldPosition(tmpOrigin);
        tetherPositions[0] = tmpOrigin.x;
        tetherPositions[1] = tmpOrigin.y;
        tetherPositions[2] = tmpOrigin.z;
        tetherPositions[3] = tmpWorldNode.x;
        tetherPositions[4] = tmpWorldNode.y;
        tetherPositions[5] = tmpWorldNode.z;
        tetherGeo.attributes.position.needsUpdate = true;
        tetherMat.opacity = Math.min(0.88, tetherMat.opacity + dt * 5.0);

        // Build subtle constellation segments linking hovered node to nearby morph points
        const localNodePos = rootGroup.worldToLocal(tmpWorldNode.clone());
        const targetArr = morphTargets[activeTargetStage];
        let segIdx = 0;
        for (let i = 0; i < particleCount && segIdx < constMaxSegments; i += Math.max(1, Math.floor(particleCount / 140))) {
          const px = targetArr[i * 3];
          const py = targetArr[i * 3 + 1];
          const pz = targetArr[i * 3 + 2];
          const d = Math.hypot(px - localNodePos.x, py - localNodePos.y, pz - localNodePos.z);
          if (d < 1.35) {
            constPositions[segIdx * 6] = localNodePos.x;
            constPositions[segIdx * 6 + 1] = localNodePos.y;
            constPositions[segIdx * 6 + 2] = localNodePos.z;
            constPositions[segIdx * 6 + 3] = px;
            constPositions[segIdx * 6 + 4] = py;
            constPositions[segIdx * 6 + 5] = pz;
            segIdx++;
          }
        }
        for (let s = segIdx; s < constMaxSegments; s++) {
          constPositions[s * 6] = 0;
          constPositions[s * 6 + 1] = 0;
          constPositions[s * 6 + 2] = 0;
          constPositions[s * 6 + 3] = 0;
          constPositions[s * 6 + 4] = 0;
          constPositions[s * 6 + 5] = 0;
        }
        constGeo.attributes.position.needsUpdate = true;
        constMat.opacity = Math.min(0.42, constMat.opacity + dt * 3.5);
      } else {
        tetherMat.opacity = Math.max(0, tetherMat.opacity - dt * 5.0);
        constMat.opacity = Math.max(0, constMat.opacity - dt * 3.5);
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      intersectObs.disconnect();
      domEl.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      domEl.removeEventListener('pointerleave', handlePointerLeave);

      starGeo.dispose();
      starMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      monogramTex.dispose();
      monogramMat.dispose();
      sparkGeo.dispose();
      sparkMat.dispose();
      centerHitGeo.dispose();
      centerHitMat.dispose();
      meridianGeos.forEach((g) => g.dispose());
      meridianMat.dispose();
      astrolabeTex.dispose();
      rings.forEach((r) => {
        r.geo.dispose();
        r.mat.dispose();
      });
      planetGeos.forEach((g) => g.dispose());
      planetMats.forEach((m) => m.dispose());
      nodeCoreGeo.dispose();
      nodeHaloGeo.dispose();
      nodeHitGeo.dispose();
      nodeObjs.forEach((n) => {
        (n.mesh.material as THREE.Material).dispose();
        (n.haloMesh.material as THREE.Material).dispose();
        (n.hitMesh.material as THREE.Material).dispose();
      });
      tetherGeo.dispose();
      tetherMat.dispose();
      constGeo.dispose();
      constMat.dispose();
      cursorTrailGeo.dispose();
      cursorTrailMat.dispose();
      renderer.dispose();
    };
  }, [hasWebGL, reducedMotion, variant, dockCollapsed]);

  // Graceful Non-WebGL / Reduced-Motion Fallback
  if (reducedMotion || !hasWebGL) {
    if (variant === 'docked') return null;
    return (
      <div className={`relative flex flex-col items-center justify-center ${className}`}>
        <div
          className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full border border-[#C9AB75]/35 bg-[#080B12]/70 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center shadow-[0_0_60px_rgba(201,171,117,0.12)]"
        >
          <div className="absolute inset-3 rounded-full border border-[#D8BC8A]/25" />
          <div className="absolute inset-8 rounded-full border border-dashed border-[#717D94]/35" />
          <button
            type="button"
            onClick={() => {
              setEasterEggActive((prev) => !prev);
              soundEngine.playDiscoveryChord();
            }}
            className="relative z-10 w-20 h-20 rounded-full border border-[#C9AB75]/50 bg-[#151B29]/90 flex items-center justify-center font-serif text-2xl tracking-[0.2em] text-[#F0E5CE] hover:border-[#F0E5CE] transition-colors cursor-pointer"
            aria-label="Reveal Celestial Core curiosity message"
          >
            AG
          </button>
          <span className="mt-3 font-mono text-[10px] tracking-[0.26em] text-[#C9AB75] uppercase">
            THE CELESTIAL CORE
          </span>
          {easterEggActive && (
            <p className="mt-2 font-serif italic text-xs text-[#F0E5CE]">
              &ldquo;Every great idea begins with curiosity.&rdquo;
            </p>
          )}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 relative z-10">
            {CELESTIAL_NODES.map((node) => (
              <button
                key={node.id}
                type="button"
                onClick={() => triggerNavigation(node.sectionId)}
                className="px-2.5 py-1 rounded-full border border-[#C9AB75]/30 bg-[#151B29]/80 font-mono text-[9px] tracking-[0.18em] text-[#F0E5CE] hover:border-[#F0E5CE] hover:bg-[#C9AB75]/15 transition-colors cursor-pointer"
              >
                {node.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Docked Morph Lens (shows live GPU particle transforms across Hero -> About -> Projects -> Skills -> Journey -> Contact)
  if (variant === 'docked') {
    return (
      <div
        className={`fixed bottom-5 left-5 z-40 hidden xl:flex flex-col items-start gap-2 pointer-events-auto ${className}`}
      >
        {dockCollapsed ? (
          <button
            type="button"
            onClick={() => setDockCollapsed(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-full bg-[#080B12]/85 border border-[#C9AB75]/35 backdrop-blur-md text-[#F0E5CE] hover:border-[#D8BC8A] transition-colors cursor-pointer shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
            title="Expand Celestial Core Morph Lens"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C9AB75]" />
            <span className="font-mono text-[9px] tracking-[0.22em] text-[#D8BC8A] uppercase">
              {STAGE_TITLES[stage]}
            </span>
            <Maximize2 className="w-3 h-3 text-[#717D94]" />
          </button>
        ) : (
          <div className="relative w-44 h-44 rounded-full bg-[#080B12]/72 border border-[#C9AB75]/30 backdrop-blur-md shadow-[0_0_45px_rgba(8,11,18,0.85)] overflow-hidden group">
            <div ref={containerRef} className="w-full h-full" />
            <button
              type="button"
              onClick={() => setDockCollapsed(true)}
              className="absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full bg-[#151B29]/90 border border-[#C9AB75]/30 flex items-center justify-center text-[#D8BC8A] hover:text-[#F0E5CE] opacity-75 hover:opacity-100 transition-opacity cursor-pointer"
              aria-label="Minimize Celestial Core Morph Lens"
              title="Minimize"
            >
              <Minimize2 className="w-3 h-3" />
            </button>
            <div className="pointer-events-none absolute inset-x-0 bottom-2 text-center">
              <span className="px-2 py-0.5 rounded-full bg-[#080B12]/85 border border-[#C9AB75]/25 font-mono text-[8px] tracking-[0.2em] text-[#D8BC8A]">
                {STAGE_TITLES[stage]}
              </span>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Primary Hero Observatory Viewport
  return (
    <div className={`relative flex flex-col items-center justify-center pointer-events-auto ${className}`}>
      {/* Subtle Ambient Observatory Halo & Title */}
      <div className="flex items-center gap-2 mb-2 select-none">
        <span className="h-[1px] w-6 bg-[#C9AB75]/45" />
        <span className="font-mono text-[9px] tracking-[0.3em] text-[#D8BC8A] uppercase">
          THE CELESTIAL CORE
        </span>
        <span className="h-[1px] w-6 bg-[#C9AB75]/45" />
      </div>

      {/* Interactive WebGL Container */}
      <div className="relative w-[310px] h-[310px] sm:w-[390px] sm:h-[390px] xl:w-[440px] xl:h-[440px]">
        <div
          ref={containerRef}
          className="w-full h-full rounded-full focus:outline-none"
          aria-label="Interactive 3D Celestial Core with orbiting portfolio navigation nodes"
        />

        {/* Editorial Node Preview Card on Hover */}
        {hoveredNode && (
          <div
            style={{ left: `${tooltipPos.x}%`, top: `${tooltipPos.y}%` }}
            className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-[115%] w-56 p-3 rounded-sm bg-[#080B12]/92 border border-[#C9AB75]/45 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.75)] transition-all duration-150"
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#F0E5CE] font-semibold">
                {hoveredNode.label}
              </span>
              <span className="font-mono text-[8px] tracking-[0.18em] text-[#C9AB75] uppercase">
                {hoveredNode.subtitle}
              </span>
            </div>
            <p className="font-sans text-[11px] text-[#717D94] leading-snug">
              {hoveredNode.description}
            </p>
            <div className="mt-1.5 pt-1.5 border-t border-[#C9AB75]/15 font-mono text-[8px] tracking-[0.2em] text-[#D8BC8A] uppercase">
              Click to engage orbit →
            </div>
          </div>
        )}

        {/* Hidden Easter Egg Reveal Overlay */}
        {easterEggActive && (
          <div className="pointer-events-none absolute inset-x-4 bottom-6 z-30 flex justify-center">
            <div className="px-4 py-2 rounded-full bg-[#080B12]/90 border border-[#C9AB75]/55 backdrop-blur-md shadow-[0_0_28px_rgba(201,171,117,0.28)]">
              <p className="font-serif italic text-xs sm:text-sm text-[#F0E5CE] text-center tracking-wide">
                &ldquo;Every great idea begins with curiosity.&rdquo;
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Keyboard-Accessible Orbital Node Index & Sound Control */}
      <div className="mt-1 flex flex-wrap items-center justify-center gap-1.5 max-w-sm">
        {CELESTIAL_NODES.map((node) => {
          const active = hoveredNode?.id === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onMouseEnter={() => {
                hoveredNodeRef.current = node.id;
                setHoveredNode(node);
                setTooltipPos({ x: 50, y: 28 });
                soundEngine.playHoverChime(node.ringIndex);
              }}
              onMouseLeave={() => {
                if (hoveredNodeRef.current === node.id) {
                  hoveredNodeRef.current = null;
                  setHoveredNode(null);
                }
              }}
              onClick={() => triggerNavigation(node.sectionId)}
              className={`px-2.5 py-1 rounded-full border font-mono text-[9px] tracking-[0.18em] transition-all cursor-pointer ${
                active
                  ? 'border-[#F0E5CE] bg-[#C9AB75]/20 text-[#F0E5CE]'
                  : 'border-[#C9AB75]/25 bg-[#080B12]/70 text-[#D8BC8A] hover:border-[#C9AB75]/65 hover:text-[#F0E5CE]'
              }`}
            >
              {node.label}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => soundEngine.toggle()}
          className="ml-1 p-1.5 rounded-full border border-[#C9AB75]/25 bg-[#080B12]/70 text-[#D8BC8A] hover:border-[#C9AB75]/65 hover:text-[#F0E5CE] transition-colors cursor-pointer"
          aria-label={soundEnabled ? 'Mute Celestial Core sound' : 'Enable Celestial Core sound'}
          title={soundEnabled ? 'Sound On' : 'Sound Off (Default)'}
        >
          {soundEnabled ? <Volume2 className="w-3 h-3" /> : <VolumeX className="w-3 h-3" />}
        </button>
      </div>

      <span className="mt-2 font-mono text-[8.5px] tracking-[0.22em] text-[#717D94] uppercase text-center">
        DRAG TO ROTATE · CLICK NODES OR AG CORE
      </span>
    </div>
  );
};

export default CelestialCore;
