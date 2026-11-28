import React from 'react';

export const FallbackCanvas: React.FC = () => {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#101010]"
      aria-hidden="true"
    >
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[780px] h-[780px] rounded-full bg-[#C8B89A]/[0.05] blur-[160px]" />
      <div className="absolute bottom-0 right-0 w-[520px] h-[520px] rounded-full bg-[#242321]/60 blur-[140px]" />
    </div>
  );
};
