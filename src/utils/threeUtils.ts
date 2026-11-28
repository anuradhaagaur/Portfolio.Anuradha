import * as THREE from 'three';

export type PlanetTextureKind =
  | 'rocky'
  | 'obsidian'
  | 'biosphere'
  | 'gasband'
  | 'crystalline'
  | 'oceanic'
  | 'saturnian'
  | 'ice';

/**
 * Generates a radial atmospheric glow sprite texture (for the Sun corona and planet halos).
 */
export function createGlowSpriteTexture(
  innerColor = 'rgba(255, 240, 200, 1)',
  midColor = 'rgba(200, 184, 154, 0.48)',
  outerColor = 'rgba(10, 16, 36, 0)',
  size = 256
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const c = size / 2;
    const grad = ctx.createRadialGradient(c, c, 2, c, c, c);
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.28, midColor);
    grad.addColorStop(0.65, outerColor);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  return new THREE.CanvasTexture(canvas);
}

/**
 * Generates soft distant nebula cloud textures for deep-space depth.
 */
export function createNebulaTexture(
  primary = 'rgba(30, 58, 118, 0.28)',
  secondary = 'rgba(200, 184, 154, 0.14)',
  size = 512
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const blobs = [
      { x: size * 0.45, y: size * 0.45, r: size * 0.42, c: primary },
      { x: size * 0.58, y: size * 0.52, r: size * 0.34, c: secondary },
      { x: size * 0.36, y: size * 0.56, r: size * 0.28, c: primary },
    ];
    for (const b of blobs) {
      const grad = ctx.createRadialGradient(b.x, b.y, 4, b.x, b.y, b.r);
      grad.addColorStop(0, b.c);
      grad.addColorStop(0.6, b.c.replace(/[\d.]+\)$/, '0.06)'));
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }
  }

  return new THREE.CanvasTexture(canvas);
}

/**
 * Generates an animated-feel solar photosphere texture with granulation cells.
 */
export function createSunTexture(size = 512): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size / 2;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const w = canvas.width;
    const h = canvas.height;
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#fff2cf');
    grad.addColorStop(0.5, '#e2be7d');
    grad.addColorStop(1, '#c89b54');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Solar granulation cells & filaments
    for (let i = 0; i < 420; i += 1) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const r = 4 + Math.random() * 18;
      ctx.fillStyle =
        i % 3 === 0 ? 'rgba(255, 248, 224, 0.22)' : 'rgba(176, 114, 38, 0.16)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * Generates realistic procedural planetary surface + bump textures.
 */
export function createPlanetTexture(
  kind: PlanetTextureKind,
  primaryHex: string,
  secondaryHex: string,
  accentHex: string,
  width = 512,
  height = 256
): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const mapCanvas = document.createElement('canvas');
  mapCanvas.width = width;
  mapCanvas.height = height;
  const ctx = mapCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext('2d');

  if (ctx && bCtx) {
    const baseGrad = ctx.createLinearGradient(0, 0, 0, height);
    baseGrad.addColorStop(0, secondaryHex);
    baseGrad.addColorStop(0.5, primaryHex);
    baseGrad.addColorStop(1, secondaryHex);
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, width, height);

    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, width, height);

    if (kind === 'gasband' || kind === 'saturnian') {
      // Atmospheric horizontal storm bands
      const bandCount = kind === 'saturnian' ? 22 : 16;
      for (let i = 0; i < bandCount; i += 1) {
        const y = (i / bandCount) * height;
        const bh = height / bandCount;
        ctx.fillStyle =
          i % 2 === 0 ? `${accentHex}38` : `${secondaryHex}44`;
        ctx.fillRect(0, y, width, bh * (0.6 + Math.random() * 0.5));
      }
      // Subtle oval storm
      ctx.fillStyle = `${accentHex}55`;
      ctx.beginPath();
      ctx.ellipse(width * 0.62, height * 0.56, 28, 12, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === 'biosphere' || kind === 'oceanic') {
      // Continents / swirling cloud wisps
      for (let i = 0; i < 42; i += 1) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const rx = 18 + Math.random() * 55;
        const ry = 8 + Math.random() * 24;
        ctx.fillStyle = i % 3 === 0 ? `${accentHex}55` : 'rgba(244, 240, 232, 0.22)';
        ctx.beginPath();
        ctx.ellipse(x, y, rx, ry, (Math.random() - 0.5) * 0.6, 0, Math.PI * 2);
        ctx.fill();

        bCtx.fillStyle = i % 3 === 0 ? 'rgba(210, 210, 210, 0.35)' : 'rgba(130,130,130,0.2)';
        bCtx.beginPath();
        bCtx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
        bCtx.fill();
      }
    } else {
      // Rocky, obsidian, crystalline, or ice craters & geological fractures
      for (let i = 0; i < 85; i += 1) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const r = 3 + Math.random() * 22;
        ctx.fillStyle =
          i % 4 === 0 ? `${accentHex}45` : 'rgba(0, 0, 0, 0.16)';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();

        bCtx.strokeStyle = 'rgba(235,235,235,0.35)';
        bCtx.fillStyle = 'rgba(60,60,60,0.45)';
        bCtx.beginPath();
        bCtx.arc(x, y, r, 0, Math.PI * 2);
        bCtx.fill();
        bCtx.stroke();
      }

      if (kind === 'obsidian') {
        ctx.strokeStyle = `${accentHex}75`;
        ctx.lineWidth = 1.4;
        for (let v = 0; v < 18; v += 1) {
          ctx.beginPath();
          let vx = Math.random() * width;
          let vy = Math.random() * height;
          ctx.moveTo(vx, vy);
          for (let s = 0; s < 5; s += 1) {
            vx += (Math.random() - 0.5) * 65;
            vy += (Math.random() - 0.5) * 40;
            ctx.lineTo(vx, vy);
          }
          ctx.stroke();
        }
      }
    }
  }

  const map = new THREE.CanvasTexture(mapCanvas);
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  map.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapS = THREE.RepeatWrapping;
  return { map, bumpMap };
}

/**
 * Generates concentric radial planetary ring texture.
 */
export function createRingTexture(
  primaryHex = '#C8B89A',
  secondaryHex = '#6b7280',
  size = 512
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, size, 0);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(0.15, `${secondaryHex}55`);
    grad.addColorStop(0.32, `${primaryHex}cc`);
    grad.addColorStop(0.45, 'rgba(0,0,0,0.12)');
    grad.addColorStop(0.58, `${primaryHex}ee`);
    grad.addColorStop(0.82, `${secondaryHex}77`);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, 32);
  }

  return new THREE.CanvasTexture(canvas);
}

/**
 * Kept for compatibility if any module references createStoneTexture.
 */
export function createStoneTexture(width = 256, height = 256): THREE.CanvasTexture {
  return createPlanetTexture('rocky', '#242321', '#101010', '#C8B89A', width, height).bumpMap;
}
