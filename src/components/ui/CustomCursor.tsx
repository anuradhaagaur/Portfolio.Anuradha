import React, { useEffect, useState } from 'react';

interface CustomCursorProps {
  reducedMotion?: boolean;
}

type CursorMode = 'default' | 'text' | 'button' | 'project' | 'planet';

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  isStar: boolean;
  rotation: number;
  rotSpeed: number;
  colorType: 0 | 1 | 2; // 0: stardust white, 1: electric blue, 2: cosmic purple
}

interface ClickRipple {
  x: number;
  y: number;
  life: number;
  maxLife: number;
  maxRadius: number;
}

const MAX_PARTICLES = 76;

export const CustomCursor: React.FC<CustomCursorProps> = ({ reducedMotion = false }) => {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setEnabled(false);
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const canEnable = () => pointerQuery.matches && !motionQuery.matches;

    if (!canEnable()) {
      setEnabled(false);
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const handleMediaChange = () => {
      if (!canEnable()) {
        setEnabled(false);
        document.body.classList.remove('custom-cursor-active');
      }
    };

    pointerQuery.addEventListener('change', handleMediaChange);
    motionQuery.addEventListener('change', handleMediaChange);

    return () => {
      pointerQuery.removeEventListener('change', handleMediaChange);
      motionQuery.removeEventListener('change', handleMediaChange);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const canvas = document.getElementById('cosmic-cursor-canvas') as HTMLCanvasElement | null;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let viewW = window.innerWidth;
    let viewH = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      canvas.width = Math.floor(viewW * dpr);
      canvas.height = Math.floor(viewH * dpr);
      canvas.style.width = `${viewW}px`;
      canvas.style.height = `${viewH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Pointer & cursor physics state
    let visible = false;
    let targetX = -100;
    let targetY = -100;
    let starX = -100;
    let starY = -100;
    let ringX = -100;
    let ringY = -100;
    let magnetOffsetX = 0;
    let magnetOffsetY = 0;
    let lastEmitX = -100;
    let lastEmitY = -100;
    let velX = 0;
    let velY = 0;

    let mode: CursorMode = 'default';
    let canvasPlanetActive = false;
    let orbitAngle = 0;
    let ringScale = 1;
    let targetRingRadius = 12;
    let currentRingRadius = 12;

    const trailHistory: Array<{ x: number; y: number }> = [];
    const particles: DustParticle[] = [];
    const ripples: ClickRipple[] = [];

    let rafId = 0;
    let running = false;
    let prevTs = performance.now();

    const wake = () => {
      if (!running && document.visibilityState === 'visible') {
        running = true;
        prevTs = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    };

    const spawnParticle = (
      x: number,
      y: number,
      vx: number,
      vy: number,
      isStar: boolean,
      size: number,
      maxLife: number,
      colorType?: 0 | 1 | 2
    ) => {
      if (particles.length >= MAX_PARTICLES) {
        particles.shift();
      }
      const cType =
        colorType ?? (Math.random() < 0.34 ? 0 : Math.random() < 0.55 ? 1 : 2);
      particles.push({
        x,
        y,
        vx,
        vy,
        size,
        life: maxLife,
        maxLife,
        isStar,
        rotation: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 2.8,
        colorType: cType,
      });
    };

    const resolveModeFromElement = (el: HTMLElement | null) => {
      if (!el) {
        mode = canvasPlanetActive ? 'planet' : 'default';
        magnetOffsetX = 0;
        magnetOffsetY = 0;
        return;
      }

      if (canvasPlanetActive || el.closest('[data-cursor="planet"]')) {
        mode = 'planet';
        magnetOffsetX = 0;
        magnetOffsetY = 0;
        return;
      }

      const btnTarget = el.closest(
        'button, a, [role="button"], [data-magnetic]'
      ) as HTMLElement | null;
      if (btnTarget) {
        mode = 'button';
        const rect = btnTarget.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = cx - targetX;
        const dy = cy - targetY;
        const dist = Math.hypot(dx, dy) || 1;
        const pull = Math.min(5.5, dist * 0.14);
        magnetOffsetX = (dx / dist) * pull;
        magnetOffsetY = (dy / dist) * pull;
        return;
      }

      magnetOffsetX = 0;
      magnetOffsetY = 0;

      if (el.closest('[data-cursor="project"]')) {
        mode = 'project';
        return;
      }

      if (el.closest('input, textarea, select, p, h1, h2, h3, h4, span, li, code')) {
        mode = 'text';
        return;
      }

      mode = 'default';
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!visible) {
        visible = true;
        starX = e.clientX;
        starY = e.clientY;
        ringX = e.clientX;
        ringY = e.clientY;
        lastEmitX = e.clientX;
        lastEmitY = e.clientY;
      }

      velX = e.clientX - targetX;
      velY = e.clientY - targetY;
      targetX = e.clientX;
      targetY = e.clientY;

      resolveModeFromElement(e.target as HTMLElement | null);

      const moveDist = Math.hypot(targetX - lastEmitX, targetY - lastEmitY);
      if (moveDist > 5.5) {
        const count = moveDist > 26 ? 2 : 1;
        for (let i = 0; i < count; i++) {
          const jitterX = (Math.random() - 0.5) * 4;
          const jitterY = (Math.random() - 0.5) * 4;
          const isStar = Math.random() < 0.18;
          spawnParticle(
            targetX + jitterX,
            targetY + jitterY,
            -velX * 0.04 + (Math.random() - 0.5) * 18,
            -velY * 0.04 + (Math.random() - 0.5) * 18,
            isStar,
            isStar ? 1.8 + Math.random() * 1.4 : 0.9 + Math.random() * 1.3,
            0.38 + Math.random() * 0.28
          );
        }
        lastEmitX = targetX;
        lastEmitY = targetY;
      }

      wake();
    };

    const onMouseDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      visible = true;
      const cx = e.clientX;
      const cy = e.clientY;

      // Subtle circular cosmic ripple
      ripples.push({
        x: cx,
        y: cy,
        life: 0.42,
        maxLife: 0.42,
        maxRadius: mode === 'planet' ? 28 : 22,
      });

      // Brief, refined micro starburst
      const burstCount = 8;
      for (let i = 0; i < burstCount; i++) {
        const ang = (i / burstCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
        const speed = 36 + Math.random() * 34;
        spawnParticle(
          cx,
          cy,
          Math.cos(ang) * speed,
          Math.sin(ang) * speed,
          i % 2 === 0,
          i % 2 === 0 ? 2.1 : 1.3,
          0.34 + Math.random() * 0.12,
          i % 3 === 0 ? 0 : i % 3 === 1 ? 1 : 2
        );
      }

      ringScale = 0.84;
      wake();
    };

    const onMouseLeave = () => {
      visible = false;
    };

    const onTouchStart = () => {
      // Automatically deactivate on touch interaction
      setEnabled(false);
      document.body.classList.remove('custom-cursor-active');
    };

    const onPlanetEvent = (ev: Event) => {
      const detail = (ev as CustomEvent<{ active?: boolean }>).detail;
      canvasPlanetActive = Boolean(detail?.active);
      if (canvasPlanetActive) {
        mode = 'planet';
      } else if (mode === 'planet') {
        mode = 'default';
      }
      wake();
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        running = false;
        cancelAnimationFrame(rafId);
      } else if (visible) {
        wake();
      }
    };

    const drawFourPointStar = (
      x: number,
      y: number,
      radius: number,
      rotation: number,
      fillStyle: string
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.fillStyle = fillStyle;
      ctx.beginPath();
      const inner = radius * 0.24;
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? radius : inner;
        const a = (i * Math.PI) / 4;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const colorRgb = (type: 0 | 1 | 2) => {
      if (type === 0) return '248, 250, 252'; // Stardust White
      if (type === 1) return '125, 211, 252'; // Soft Electric Blue
      return '167, 139, 250'; // Cosmic Purple
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - prevTs) / 1000);
      prevTs = now;

      ctx.clearRect(0, 0, viewW, viewH);

      if (visible) {
        const goalStarX = targetX + magnetOffsetX * 0.55;
        const goalStarY = targetY + magnetOffsetY * 0.55;
        starX += (goalStarX - starX) * Math.min(1, dt * 32);
        starY += (goalStarY - starY) * Math.min(1, dt * 32);

        const goalRingX = targetX + magnetOffsetX;
        const goalRingY = targetY + magnetOffsetY;
        ringX += (goalRingX - ringX) * Math.min(1, dt * 13.5);
        ringY += (goalRingY - ringY) * Math.min(1, dt * 13.5);

        ringScale += (1 - ringScale) * Math.min(1, dt * 12);

        // Target outer orbital radius by interactive context
        if (mode === 'project') targetRingRadius = 22;
        else if (mode === 'planet') targetRingRadius = 20;
        else if (mode === 'button') targetRingRadius = 17;
        else if (mode === 'text') targetRingRadius = 10;
        else targetRingRadius = 12.5;

        currentRingRadius += (targetRingRadius - currentRingRadius) * Math.min(1, dt * 12);
        orbitAngle += dt * (mode === 'planet' ? 2.6 : mode === 'project' ? 1.2 : 0.65);

        // Track compact comet tail history
        trailHistory.unshift({ x: starX, y: starY });
        if (trailHistory.length > 9) trailHistory.pop();

        // 1. Comet-like smooth trailing ribbon behind movement
        if (trailHistory.length > 2) {
          for (let i = 1; i < trailHistory.length; i++) {
            const p0 = trailHistory[i - 1];
            const p1 = trailHistory[i];
            const t = 1 - i / trailHistory.length;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle =
              i % 2 === 0
                ? `rgba(125, 211, 252, ${t * 0.24})`
                : `rgba(167, 139, 250, ${t * 0.2})`;
            ctx.lineWidth = Math.max(0.6, t * 2.2);
            ctx.lineCap = 'round';
            ctx.stroke();
          }
        }
      }

      // 2. Cosmic Dust & Occasional Star Particle Trail
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.rotation += p.rotSpeed * dt;

        const alpha = Math.pow(p.life / p.maxLife, 1.35) * 0.78;
        const rgb = colorRgb(p.colorType);

        if (p.isStar) {
          drawFourPointStar(p.x, p.y, p.size * 1.45, p.rotation, `rgba(${rgb}, ${alpha})`);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
          ctx.fill();
        }
      }

      // 3. Click Cosmic Ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.life -= dt;
        if (r.life <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        const progress = 1 - r.life / r.maxLife;
        const eased = 1 - Math.pow(1 - progress, 3);
        const radius = 5 + eased * r.maxRadius;
        const alpha = (1 - progress) * 0.55;

        ctx.beginPath();
        ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(125, 211, 252, ${alpha})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(r.x, r.y, radius * 0.72, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(167, 139, 250, ${alpha * 0.7})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // 4. Cursor Star Core + Ambient Light-Following Glow + Outer Orbital Ring
      if (visible) {
        const effRadius = currentRingRadius * ringScale;
        const speed = Math.hypot(starX - ringX, starY - ringY);
        const isLightMode = mode === 'project';
        const isPlanet = mode === 'planet';
        const isButton = mode === 'button';
        const isMinimal = mode === 'text';

        // Soft ambient purple / electric-blue radial glow
        const glowRadius = isLightMode ? 48 : isPlanet ? 32 : isButton ? 26 : isMinimal ? 12 : 16;
        const glowAlpha = isLightMode ? 0.16 : isPlanet ? 0.24 : isButton ? 0.18 : isMinimal ? 0.08 : 0.12;
        const grad = ctx.createRadialGradient(ringX, ringY, 0, ringX, ringY, glowRadius);
        grad.addColorStop(0, `rgba(248, 250, 252, ${glowAlpha * 0.75})`);
        grad.addColorStop(0.4, `rgba(125, 211, 252, ${glowAlpha})`);
        grad.addColorStop(0.75, `rgba(167, 139, 250, ${glowAlpha * 0.65})`);
        grad.addColorStop(1, 'rgba(167, 139, 250, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ringX, ringY, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Outer Orbital Ring
        ctx.save();
        ctx.beginPath();
        ctx.arc(ringX, ringY, effRadius, 0, Math.PI * 2);
        const ringAlpha = isPlanet ? 0.75 : isProjectOrBtnAlpha(mode);
        ctx.strokeStyle =
          isPlanet || isButton
            ? `rgba(125, 211, 252, ${ringAlpha})`
            : isLightMode
              ? `rgba(167, 139, 250, ${ringAlpha})`
              : `rgba(248, 250, 252, ${ringAlpha})`;
        ctx.lineWidth = isLightMode || isPlanet ? 1.25 : 0.95;
        ctx.stroke();

        // Project card & Planet dual rotating orbital arcs
        if (isLightMode || isPlanet) {
          ctx.beginPath();
          ctx.arc(ringX, ringY, effRadius + 4, orbitAngle, orbitAngle + Math.PI * 0.45);
          ctx.strokeStyle = `rgba(125, 211, 252, ${isPlanet ? 0.7 : 0.48})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(
            ringX,
            ringY,
            effRadius + 4,
            orbitAngle + Math.PI,
            orbitAngle + Math.PI * 1.45
          );
          ctx.strokeStyle = `rgba(167, 139, 250, ${isPlanet ? 0.68 : 0.45})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }

        // Planet Hover: 3 Small Orbiting Particles + Subtle Interaction Indicator
        if (isPlanet) {
          for (let m = 0; m < 3; m++) {
            const ma = orbitAngle * 1.35 + (m * Math.PI * 2) / 3;
            const mx = ringX + Math.cos(ma) * (effRadius + 6);
            const my = ringY + Math.sin(ma) * (effRadius + 6);
            ctx.beginPath();
            ctx.arc(mx, my, m === 0 ? 1.8 : 1.35, 0, Math.PI * 2);
            ctx.fillStyle = m === 1 ? 'rgba(167, 139, 250, 0.95)' : 'rgba(248, 250, 252, 0.95)';
            ctx.fill();
          }

          ctx.font = '500 8px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillStyle = 'rgba(248, 250, 252, 0.78)';
          ctx.fillText('ORBIT', ringX + effRadius + 9, ringY + 3);
        }
        ctx.restore();

        // Glowing Central Star Core at Exact Pointer Position
        const starCoreSize = isPlanet ? 4.4 : isButton ? 3.8 : isMinimal ? 2.4 : 3.2;
        drawFourPointStar(
          starX,
          starY,
          starCoreSize + (speed > 2 ? 0.6 : 0),
          orbitAngle * 0.25,
          isPlanet ? 'rgba(248, 250, 252, 0.98)' : 'rgba(248, 250, 252, 0.94)'
        );

        ctx.beginPath();
        ctx.arc(starX, starY, isMinimal ? 1.1 : 1.45, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
      }

      // Pause idle loop cleanly when settled & no particles/ripples remain
      const settled =
        !visible ||
        (Math.abs(targetX - ringX) < 0.15 &&
          Math.abs(targetY - ringY) < 0.15 &&
          Math.abs(currentRingRadius - targetRingRadius) < 0.15 &&
          particles.length === 0 &&
          ripples.length === 0 &&
          mode !== 'planet' &&
          mode !== 'project');

      if (settled) {
        running = false;
        return;
      }

      rafId = requestAnimationFrame(loop);
    };

    const isProjectOrBtnAlpha = (m: CursorMode) => {
      if (m === 'project') return 0.62;
      if (m === 'button') return 0.56;
      if (m === 'text') return 0.2;
      return 0.34;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('touchstart', onTouchStart, { passive: true, once: true });
    window.addEventListener('cosmic-cursor-planet', onPlanetEvent);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('cosmic-cursor-planet', onPlanetEvent);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      id="cosmic-cursor-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[95]"
    />
  );
};
