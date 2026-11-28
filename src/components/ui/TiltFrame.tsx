import React, { useRef, useState } from 'react';

interface TiltFrameProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glowColor?: string;
}

export const TiltFrame: React.FC<TiltFrameProps> = ({
  children,
  className = '',
  maxTilt = 6,
  glowColor = 'rgba(168, 85, 247, 0.22)',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ rx: 0, ry: 0, px: 50, py: 50, hovering: false });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setState({
      rx: (0.5 - ny) * maxTilt * 2,
      ry: (nx - 0.5) * maxTilt * 2,
      px: nx * 100,
      py: ny * 100,
      hovering: true,
    });
  };

  const onLeave = () => {
    setState((prev) => ({ ...prev, rx: 0, ry: 0, hovering: false }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        transform: `perspective(1100px) rotateX(${state.rx}deg) rotateY(${state.ry}deg)`,
        transition: state.hovering
          ? 'transform 0.1s ease-out'
          : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`relative ${className}`}
    >
      {/* Cursor-reactive subtle specular illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: state.hovering ? 1 : 0,
          background: `radial-gradient(420px circle at ${state.px}% ${state.py}%, ${glowColor}, transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
};
