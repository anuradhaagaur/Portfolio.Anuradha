import React from 'react';
import { Compass, Globe2, X } from 'lucide-react';
import { SOLAR_BODIES } from '../../data/solarSystem';
import type { ChamberId } from '../../types/portfolio';

interface SolarNavigatorHUDProps {
  explorerMode: boolean;
  onToggleExplorer: () => void;
  onSelectPlanet: (targetSection: ChamberId, projectId?: string) => void;
  reducedMotion?: boolean;
}

export const SolarNavigatorHUD: React.FC<SolarNavigatorHUDProps> = ({
  explorerMode,
  onToggleExplorer,
  onSelectPlanet,
  reducedMotion = false,
}) => {
  if (reducedMotion) return null;

  return (
    <>
      {/* Persistent Bottom-Right Toggle Pill */}
      <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleExplorer}
          aria-pressed={explorerMode}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full backdrop-blur-md border font-mono text-[11px] tracking-[0.18em] uppercase transition-all shadow-cinema-frame ${
            explorerMode
              ? 'bg-[#F4F0E8] text-[#060913] border-[#F4F0E8] font-medium'
              : 'bg-[#080d1c]/85 text-[#C8B89A] border-[#C8B89A]/35 hover:border-[#F4F0E8] hover:text-[#F4F0E8]'
          }`}
        >
          {explorerMode ? <X className="w-3.5 h-3.5" /> : <Globe2 className="w-3.5 h-3.5" />}
          <span>{explorerMode ? 'RETURN TO PORTFOLIO' : 'EXPLORE 3D UNIVERSE'}</span>
        </button>
      </div>

      {/* Explorer Mode Guided Planet Dock */}
      {explorerMode && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-40 w-[94vw] max-w-4xl px-4 py-3 rounded-sm bg-[#060913]/85 backdrop-blur-md border border-[#C8B89A]/30 shadow-cinema-frame">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#C8B89A] uppercase">
              <Compass className="w-3.5 h-3.5" />
              <span>ANURADHA&apos;S UNIVERSE · DRAG TO ROTATE · SCROLL TO ZOOM · CLICK PLANET</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => onSelectPlanet('hero')}
              className="px-2.5 py-1 rounded-sm bg-[#C8B89A]/15 border border-[#C8B89A]/40 font-mono text-[10px] text-[#F4F0E8] hover:bg-[#C8B89A] hover:text-[#060913] transition-colors"
            >
              SUN · ANURADHA
            </button>
            {SOLAR_BODIES.map((b) => (
              <button
                key={b.id}
                type="button"
                data-cursor="planet"
                onClick={() => onSelectPlanet(b.targetSection, b.projectId)}
                className="px-2.5 py-1 rounded-sm bg-[#0c1326]/90 border border-[#C8B89A]/25 font-mono text-[10px] text-[#A5A19A] hover:text-[#F4F0E8] hover:border-[#C8B89A] transition-colors"
              >
                {b.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
};
