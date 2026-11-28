import React from 'react';

interface FoldingSectionProps {
  foldProgress: number;
  onSetFoldProgress: (value: number) => void;
}

export const FoldingSection: React.FC<FoldingSectionProps> = ({
  foldProgress,
  onSetFoldProgress,
}) => {
  const angleDeg = (foldProgress * 90).toFixed(0);

  return (
    <section
      id="fold"
      className="relative w-full py-16 px-6 md:px-14 border-y border-[#C8B89A]/15 bg-[#060913]/45 backdrop-blur-sm"
    >
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="font-mono text-[10px] tracking-[0.3em] text-[#C8B89A] uppercase block mb-2">
            REEL TRANSITION // SCENE SHIFT
          </span>
          <h3 className="font-serif text-2xl sm:text-4xl text-[#F4F0E8] font-normal">
            Entering <span className="italic text-[#C8B89A]">Featured Productions</span>
          </h3>
        </div>

        <div className="w-full md:w-80 p-4 rounded-sm bg-[#242321]/70 border border-[#C8B89A]/20">
          <div className="flex items-center justify-between font-mono text-[10px] text-[#A5A19A] mb-2">
            <span>CAMERA PERSPECTIVE</span>
            <span className="text-[#C8B89A]">{angleDeg}&deg;</span>
          </div>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={foldProgress}
            onChange={(e) => onSetFoldProgress(parseFloat(e.target.value))}
            aria-label="Adjust architectural perspective transition"
            className="w-full accent-[#C8B89A] cursor-pointer"
          />
        </div>
      </div>
    </section>
  );
};
