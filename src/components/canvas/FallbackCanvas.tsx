import React from 'react';

export const FallbackCanvas: React.FC = () => {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-gradient-to-b from-[#060913] via-[#0b1124] to-[#06080f]"
      aria-hidden="true"
    >
      {/* Distant Nebula Glow */}
      <div className="absolute -top-32 right-1/4 w-[680px] h-[680px] rounded-full bg-[#1d2d5c]/30 blur-[160px]" />
      <div className="absolute bottom-0 left-1/5 w-[560px] h-[560px] rounded-full bg-[#C8B89A]/10 blur-[150px]" />

      {/* Graceful SVG Solar System Backdrop */}
      <svg
        className="absolute inset-0 w-full h-full opacity-35"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="fallbackSun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff4d6" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#C8B89A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#060913" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="600" cy="400" r="110" fill="url(#fallbackSun)" />
        <circle cx="600" cy="400" r="26" fill="#f3d69b" />

        {[140, 210, 290, 380, 470].map((r, idx) => (
          <ellipse
            key={r}
            cx="600"
            cy="400"
            rx={r * 1.35}
            ry={r * 0.56}
            fill="none"
            stroke="#C8B89A"
            strokeOpacity={0.22 - idx * 0.025}
            strokeWidth="1"
          />
        ))}
      </svg>
    </div>
  );
};
