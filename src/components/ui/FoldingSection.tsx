import React from 'react';
import { Box, Play, RotateCcw, Zap } from 'lucide-react';

interface FoldingSectionProps {
  foldProgress: number;
  onSetFoldProgress: (value: number) => void;
}

export const FoldingSection: React.FC<FoldingSectionProps> = ({
  foldProgress,
  onSetFoldProgress,
}) => {
  const isFolded = foldProgress >= 0.65;
  const angleDeg = (foldProgress * 90).toFixed(1);
  const fluxScale = (1 + foldProgress * 2.5).toFixed(2);

  return (
    <section
      id="fold"
      className="relative min-h-[85vh] w-full flex items-center justify-center px-6 py-24 md:px-16"
    >
      <div className="max-w-4xl w-full mx-auto flex flex-col items-center text-center gap-7">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-portal/45 bg-portal/10 text-portal-electric font-mono text-xs tracking-[0.22em]">
          <Zap className="w-3.5 h-3.5 text-gold" />
          <span>CHAMBER 02 // DIMENSIONAL FOLD TRANSITION</span>
        </div>

        <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold text-ivory tracking-tight uppercase leading-[0.95]">
          FOLDING INTO THE{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-portal-electric via-ether-muted to-gold">
            PROJECT REALM
          </span>
        </h2>

        <p className="max-w-2xl font-sans text-sm sm:text-base md:text-lg text-ivory-muted font-light leading-relaxed">
          As you cross from About into Projects, the four monolithic stone walls pivot 90&deg; inward along orthogonal hinges, expanding the portal core into the project gateways beyond.
        </p>

        {/* Interactive Origami Tesseract Scrubber */}
        <div className="w-full max-w-xl p-6 sm:p-7 rounded-sm arch-glass border border-portal/35 shadow-portal-lg text-left">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-lavender/15">
            <div className="flex items-center gap-2">
              <Box className="w-4 h-4 text-gold" />
              <span className="font-mono text-xs tracking-wider text-ivory font-semibold">
                ORIGAMI TESSERACT CONTROLLER
              </span>
            </div>
            <span className="font-mono text-[10px] tracking-widest px-2.5 py-0.5 rounded bg-portal/20 text-portal-core">
              {isFolded ? 'FOLDED · PROJECT DIMENSION' : 'UNFOLDED · ROTUNDA'}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 my-5 font-mono text-xs">
            <div className="p-3 rounded bg-void/70 border border-lavender/10">
              <span className="text-silver-dim text-[10px] block">HINGE ANGLE</span>
              <span className="text-portal-electric font-bold text-sm sm:text-base mt-0.5 block">
                {angleDeg}&deg; / 90&deg;
              </span>
            </div>
            <div className="p-3 rounded bg-void/70 border border-lavender/10">
              <span className="text-silver-dim text-[10px] block">PORTAL FLUX</span>
              <span className="text-gold-light font-bold text-sm sm:text-base mt-0.5 block">
                {fluxScale}x
              </span>
            </div>
            <div className="p-3 rounded bg-void/70 border border-lavender/10">
              <span className="text-silver-dim text-[10px] block">SYNC MODE</span>
              <span className="text-ether-muted font-bold text-sm sm:text-base mt-0.5 block">
                SCROLL + SCRUB
              </span>
            </div>
          </div>

          <label className="block">
            <span className="sr-only">Architectural fold progress</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={foldProgress}
              onChange={(e) => onSetFoldProgress(parseFloat(e.target.value))}
              className="w-full accent-purple-500 cursor-pointer"
            />
          </label>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onSetFoldProgress(isFolded ? 0 : 1)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-portal/50 bg-portal/15 hover:bg-portal hover:text-void font-mono text-xs tracking-wider text-portal-core transition-colors"
            >
              {isFolded ? <RotateCcw className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isFolded ? 'RESET CHAMBER' : 'BREACH PORTAL'}</span>
            </button>

            <a
              href="#projects"
              className="font-mono text-xs tracking-widest text-gold-light hover:text-gold transition-colors"
            >
              ENTER PROJECT PORTALS &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
