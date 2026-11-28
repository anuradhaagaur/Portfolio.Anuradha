import React, { useState } from 'react';
import { Compass, Eye, EyeOff, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import type { ChamberId } from '../../types/portfolio';

interface NavbarProps {
  currentChamber: ChamberId;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  blueprintMode: boolean;
  onToggleBlueprint: () => void;
}

const NAV_ITEMS: { label: string; href: string; chambers: ChamberId[] }[] = [
  { label: 'Home', href: '#hero', chambers: ['hero'] },
  { label: 'About', href: '#about', chambers: ['about', 'fold'] },
  { label: 'Projects', href: '#projects', chambers: ['projects', 'github-sync', 'opensource'] },
  { label: 'Skills', href: '#skills', chambers: ['skills'] },
  { label: 'Achievements', href: '#achievements', chambers: ['achievements', 'education', 'beyond'] },
  { label: 'Contact', href: '#contact', chambers: ['contact'] },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentChamber,
  reducedMotion,
  onToggleReducedMotion,
  blueprintMode,
  onToggleBlueprint,
}) => {
  const [soundOn, setSoundOn] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleToggleSound = () => {
    setSoundOn(soundEngine.toggle());
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-5 sm:px-10 md:px-14 py-4 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Minimal Production Mark */}
        <a
          href="#hero"
          className="pointer-events-auto group flex items-center gap-3 px-3.5 py-2 rounded-full bg-[#101010]/75 backdrop-blur-md border border-[#C8B89A]/20 hover:border-[#C8B89A]/50 transition-colors focus:outline-none"
          aria-label="Home — The Cinema Universe"
        >
          <span className="font-serif text-sm tracking-[0.18em] text-[#F4F0E8] font-medium">
            ANURADHA GAUR
          </span>
          <span className="hidden sm:inline font-mono text-[9px] tracking-[0.22em] text-[#C8B89A] uppercase">
            // CINEMA UNIVERSE
          </span>
        </a>

        {/* Minimal 6-Link Editorial Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 px-7 py-2.5 rounded-full bg-[#101010]/75 backdrop-blur-md border border-[#C8B89A]/18 pointer-events-auto"
        >
          {NAV_ITEMS.map((item) => {
            const active = item.chambers.includes(currentChamber);
            return (
              <a
                key={item.label}
                href={item.href}
                className={`relative font-mono text-[11px] tracking-[0.18em] uppercase transition-colors focus:outline-none ${
                  active ? 'text-[#C8B89A]' : 'text-[#A5A19A] hover:text-[#F4F0E8]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute -bottom-1.5 left-0 right-0 h-px bg-[#C8B89A]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Subtle Utility Controls */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleBlueprint}
            title="Toggle Director's Wireframe Slate (Shift + I)"
            aria-pressed={blueprintMode}
            className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-full bg-[#101010]/75 backdrop-blur-md border transition-colors font-mono text-[10px] tracking-wider ${
              blueprintMode
                ? 'border-[#C8B89A] text-[#C8B89A]'
                : 'border-[#C8B89A]/20 text-[#A5A19A] hover:text-[#F4F0E8]'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleReducedMotion}
            title={reducedMotion ? 'Enable Cinematic Motion' : 'Enable Reduced Motion'}
            aria-pressed={reducedMotion}
            aria-label="Toggle reduced motion"
            className="p-2 rounded-full bg-[#101010]/75 backdrop-blur-md border border-[#C8B89A]/20 text-[#A5A19A] hover:text-[#F4F0E8] transition-colors"
          >
            {reducedMotion ? (
              <EyeOff className="w-3.5 h-3.5 text-[#C8B89A]" />
            ) : (
              <Eye className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={handleToggleSound}
            title={soundOn ? 'Mute Ambient Score' : 'Play Subtle Ambient Score'}
            aria-pressed={soundOn}
            aria-label="Toggle ambient audio"
            className="p-2 rounded-full bg-[#101010]/75 backdrop-blur-md border border-[#C8B89A]/20 text-[#A5A19A] hover:text-[#F4F0E8] transition-colors"
          >
            {soundOn ? (
              <Volume2 className="w-3.5 h-3.5 text-[#C8B89A]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded-full bg-[#101010]/85 backdrop-blur-md border border-[#C8B89A]/25 text-[#F4F0E8]"
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden pointer-events-auto mt-3 max-w-xs ml-auto rounded-sm bg-[#101010]/95 backdrop-blur-xl p-5 border border-[#C8B89A]/30 shadow-cinema-frame">
          <div className="font-mono text-[10px] tracking-[0.25em] text-[#C8B89A] uppercase mb-3">
            CHAPTER INDEX
          </div>
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = item.chambers.includes(currentChamber);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2 rounded-sm font-mono text-xs tracking-widest uppercase transition-colors ${
                    active
                      ? 'bg-[#242321] text-[#C8B89A] border-l-2 border-[#C8B89A]'
                      : 'text-[#A5A19A] hover:text-[#F4F0E8]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="mt-2 pt-2 border-t border-[#242321] flex flex-col gap-1">
              <a
                href="#github-sync"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-1.5 font-mono text-[10px] text-[#A5A19A] hover:text-[#C8B89A]"
              >
                LIVE GITHUB SYNC
              </a>
              <a
                href="#opensource"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-1.5 font-mono text-[10px] text-[#A5A19A] hover:text-[#C8B89A]"
              >
                S&AI OPEN SOURCE LOG
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
