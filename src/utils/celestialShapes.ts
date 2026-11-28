import * as THREE from 'three';

export type MorphStage =
  | 'hero'
  | 'about'
  | 'projects'
  | 'skills'
  | 'journey'
  | 'contact';

/**
 * Generates an astrolabe marking ring texture in Antique Gold (#C9AB75).
 */
export function createAstrolabeRingTexture(size = 512): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;
    const r = size * 0.46;

    ctx.clearRect(0, 0, size, size);
    ctx.strokeStyle = 'rgba(201, 171, 117, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(240, 229, 206, 0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
    ctx.stroke();

    // Degree tick marks like a luxury astronomical timepiece
    for (let deg = 0; deg < 360; deg += 5) {
      const rad = (deg * Math.PI) / 180;
      const major = deg % 30 === 0;
      const mid = deg % 15 === 0;
      const inner = major ? r * 0.87 : mid ? r * 0.91 : r * 0.94;
      ctx.strokeStyle = major
        ? 'rgba(216, 188, 138, 0.85)'
        : 'rgba(113, 125, 148, 0.45)';
      ctx.lineWidth = major ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(rad) * inner, cy + Math.sin(rad) * inner);
      ctx.lineTo(cx + Math.cos(rad) * r, cy + Math.sin(rad) * r);
      ctx.stroke();
    }
  }

  return new THREE.CanvasTexture(canvas);
}

/**
 * Generates a brushed antique-gold metallic texture for the floating AG monogram.
 */
export function createMonogramTexture(size = 256): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, size, size);

    const cx = size / 2;
    const cy = size / 2;

    // Subtle circular watch dial bezel
    const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, size * 0.42);
    grad.addColorStop(0, 'rgba(216, 188, 138, 0.22)');
    grad.addColorStop(0.7, 'rgba(21, 27, 41, 0.55)');
    grad.addColorStop(1, 'rgba(8, 11, 18, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.42, 0, Math.PI * 2);
    ctx.fill();

    // Metallic serif AG monogram
    const textGrad = ctx.createLinearGradient(0, size * 0.3, size, size * 0.7);
    textGrad.addColorStop(0, '#F0E5CE');
    textGrad.addColorStop(0.5, '#D8BC8A');
    textGrad.addColorStop(1, '#C9AB75');

    ctx.fillStyle = textGrad;
    ctx.font = '600 84px "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('AG', cx, cy + 4);

    // Fine equatorial crosshair
    ctx.strokeStyle = 'rgba(201, 171, 117, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.34, 0, Math.PI * 2);
    ctx.stroke();
  }

  return new THREE.CanvasTexture(canvas);
}

/**
 * Generates precomputed 3D particle target buffers for smooth GPU morphing across sections.
 */
export function generateMorphTargets(count: number): Record<MorphStage, Float32Array> {
  const hero = new Float32Array(count * 3);
  const about = new Float32Array(count * 3);
  const projects = new Float32Array(count * 3);
  const skills = new Float32Array(count * 3);
  const journey = new Float32Array(count * 3);
  const contact = new Float32Array(count * 3);

  // Sample points along an "AG" vector glyph mask using offscreen canvas
  const agPoints: [number, number][] = [];
  if (typeof document !== 'undefined') {
    const c = document.createElement('canvas');
    c.width = 180;
    c.height = 110;
    const ctx = c.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 78px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('AG', c.width / 2, c.height / 2 + 3);
      const data = ctx.getImageData(0, 0, c.width, c.height).data;
      for (let y = 0; y < c.height; y += 2) {
        for (let x = 0; x < c.width; x += 2) {
          if (data[(y * c.width + x) * 4] > 120) {
            agPoints.push([(x / c.width - 0.5) * 3.1, (0.5 - y / c.height) * 1.9]);
          }
        }
      }
    }
  }

  // Cluster centers for Projects (planetary clusters) and Skills (3D neural nodes)
  const clusterCenters = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(1.45, 0.45, 0.3),
    new THREE.Vector3(-1.35, -0.35, 0.6),
    new THREE.Vector3(0.55, -1.15, -0.7),
    new THREE.Vector3(-0.75, 1.05, -0.6),
  ];

  const neuralNodes: THREE.Vector3[] = [];
  for (let n = 0; n < 14; n += 1) {
    const phi = Math.acos(1 - (2 * (n + 0.5)) / 14);
    const theta = Math.PI * (1 + Math.sqrt(5)) * n;
    const r = 1.45;
    neuralNodes.push(
      new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      )
    );
  }

  for (let i = 0; i < count; i += 1) {
    const i3 = i * 3;
    const t = i / count;

    // 1. Hero: Fibonacci Golden Celestial Sphere with dense inner core
    const phi = Math.acos(1 - 2 * t);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const shellRadius = i % 5 === 0 ? 0.55 + (i % 7) * 0.08 : 1.38 + Math.sin(i * 0.7) * 0.14;
    hero[i3] = shellRadius * Math.sin(phi) * Math.cos(theta);
    hero[i3 + 1] = shellRadius * Math.sin(phi) * Math.sin(theta);
    hero[i3 + 2] = shellRadius * Math.cos(phi);

    // 2. About: "AG" Monogram Constellation + Subtle Halo
    if (agPoints.length > 0 && i % 6 !== 0) {
      const pt = agPoints[i % agPoints.length];
      about[i3] = pt[0] + (Math.random() - 0.5) * 0.05;
      about[i3 + 1] = pt[1] + (Math.random() - 0.5) * 0.05;
      about[i3 + 2] = (Math.random() - 0.5) * 0.22;
    } else {
      const ang = t * Math.PI * 2;
      about[i3] = Math.cos(ang) * 1.7;
      about[i3 + 1] = Math.sin(ang) * 1.7;
      about[i3 + 2] = (Math.random() - 0.5) * 0.2;
    }

    // 3. Projects: Interconnected Planetary System Clusters
    const cIdx = i % clusterCenters.length;
    const center = clusterCenters[cIdx];
    const subR = cIdx === 0 ? 0.55 : 0.34;
    const sPhi = Math.acos(1 - 2 * ((i * 0.618) % 1));
    const sTheta = (i * 2.399) % (Math.PI * 2);
    projects[i3] = center.x + subR * Math.sin(sPhi) * Math.cos(sTheta);
    projects[i3 + 1] = center.y + subR * Math.sin(sPhi) * Math.sin(sTheta);
    projects[i3 + 2] = center.z + subR * Math.cos(sPhi);

    // 4. Skills: 3D Neural Network (nodes + synaptic filaments)
    const nA = neuralNodes[i % neuralNodes.length];
    const nB = neuralNodes[(i + 5) % neuralNodes.length];
    const mix = (i % 19) / 19;
    skills[i3] = THREE.MathUtils.lerp(nA.x, nB.x, mix) + (Math.random() - 0.5) * 0.07;
    skills[i3 + 1] = THREE.MathUtils.lerp(nA.y, nB.y, mix) + (Math.random() - 0.5) * 0.07;
    skills[i3 + 2] = THREE.MathUtils.lerp(nA.z, nB.z, mix) + (Math.random() - 0.5) * 0.07;

    // 5. Journey: Logarithmic Spiral Galaxy
    const arms = 3;
    const arm = i % arms;
    const radius = Math.pow(t, 0.72) * 1.95;
    const spin = radius * 3.1 + (arm * Math.PI * 2) / arms;
    journey[i3] = Math.cos(spin) * radius + (Math.random() - 0.5) * 0.14;
    journey[i3 + 1] = (Math.random() - 0.5) * (0.28 - radius * 0.1);
    journey[i3 + 2] = Math.sin(spin) * radius + (Math.random() - 0.5) * 0.14;

    // 6. Contact: Golden Lemniscate Infinity Symbol (∞)
    const infT = t * Math.PI * 2;
    const denom = 1 + Math.sin(infT) * Math.sin(infT);
    const scale = 1.65;
    contact[i3] = (scale * Math.cos(infT)) / denom + (Math.random() - 0.5) * 0.08;
    contact[i3 + 1] = (scale * Math.sin(infT) * Math.cos(infT)) / denom + (Math.random() - 0.5) * 0.08;
    contact[i3 + 2] = Math.sin(infT * 2) * 0.28 + (Math.random() - 0.5) * 0.08;
  }

  return { hero, about, projects, skills, journey, contact };
}
