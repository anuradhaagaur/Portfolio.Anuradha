import React from 'react';

export const FallbackCanvas: React.FC = () => {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-gradient-to-b from-[#050507] via-[#080c17] to-[#050507]"
      aria-hidden="true"
    >
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[780px] h-[780px] rounded-full bg-portal/10 blur-[140px]" />
      <div className="absolute top-1/3 -left-32 w-[520px] h-[520px] rounded-full bg-ether/10 blur-[130px]" />
      <div className="absolute bottom-0 right-0 w-[480px] h-[480px] rounded-full bg-gold/5 blur-[130px]" />
      <svg
        className="absolute inset-0 w-full h-full opacity-15"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="archStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#d4af37" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <polygon points="600,70 980,690 220,690" fill="none" stroke="url(#archStroke)" strokeWidth="1" />
        <polygon points="600,160 880,630 320,630" fill="none" stroke="url(#archStroke)" strokeWidth="0.8" />
        <circle cx="600" cy="430" r="190" fill="none" stroke="#9d93b8" strokeOpacity="0.25" strokeWidth="1" />
      </svg>
    </div>
  );
};
