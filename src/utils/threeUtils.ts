import * as THREE from 'three';

/**
 * Generates a procedural chiseled stone bump map using HTML5 canvas noise.
 */
export function createStoneTexture(width = 512, height = 512): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#1b1d2b';
    ctx.fillRect(0, 0, width, height);

    const imgData = ctx.getImageData(0, 0, width, height);
    const data = imgData.data;

    for (let i = 0; i < data.length; i += 4) {
      const grain = (Math.random() - 0.5) * 44;
      const base = 36 + grain;
      data[i] = Math.max(0, Math.min(255, base));
      data[i + 1] = Math.max(0, Math.min(255, base + 2));
      data[i + 2] = Math.max(0, Math.min(255, base + 10));
      data[i + 3] = 255;
    }
    ctx.putImageData(imgData, 0, 0);

    // Subtle architectural panel joints
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.lineWidth = 2;
    for (let y = 64; y < height; y += 128) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    for (let x = 128; x < width; x += 256) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

/**
 * Generates a radial atmospheric glow sprite texture for portal apertures.
 */
export function createPortalGlowTexture(size = 256): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const center = size / 2;
    const grad = ctx.createRadialGradient(center, center, 2, center, center, center);
    grad.addColorStop(0, 'rgba(233, 213, 255, 0.95)');
    grad.addColorStop(0.25, 'rgba(168, 85, 247, 0.65)');
    grad.addColorStop(0.55, 'rgba(59, 130, 246, 0.25)');
    grad.addColorStop(1, 'rgba(5, 5, 7, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  return new THREE.CanvasTexture(canvas);
}
