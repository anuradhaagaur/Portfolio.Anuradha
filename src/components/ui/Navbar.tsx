import React, { useState } from 'react';
import { Volume2, VolumeX, Eye, EyeOff, Menu, X, Compass } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import type { ChamberId } from '../../types/portfolio';

interface NavbarProps {
  currentChamber: ChamberId;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  blueprintMode: boolean;
  onToggleBlueprint: () => void;
}

const NAV_ITEMS: { label: string; href: string; chamber: ChamberId }[] = [
  { label: 'ABOUT', href: '#about', chamber: 'about' },
  { label: 'PROJECTS', href: '#projects', chamber: 'projects' },
  { label: 'GITHUB SYNC', href: '#github-sync', chamber: 'github-sync' },
  { label: 'OPEN SOURCE', href: '#opensource', chamber: 'opensource' },
  { label: 'ARSENAL', href: '#skills', chamber: 'skills' },
  { label: 'HONORS', href: '#achievements', chamber: 'achievements' },
  { label: 'EDUCATION', href: '#education', chamber: 'education' },
  { label: 'CONTACT', href: '#contact', chamber: 'contact' },
];

const CHAMBER_LABELS: Record<ChamberId, string> = {
  hero: '00 // VOID THRESHOLD',
  about: '01 // ROTATING ROTUNDA',
  fold: '02 // GEOMETRIC FOLD',
  projects: '03 // PROJECT PORTALS',
  'github-sync': '04 // LIVE REPO ARCHIVE',
  opensource: '05 // S&AI ENGINEERING LOG',
  skills: '06 // TECHNICAL ARSENAL',
  achievements: '07 // RECOGNITION GALLERY',
  education: '08 // ACADEMIC TIMELINE',
  beyond: '09 // BEYOND THE CODE',
  contact: '10 // ABYSS GATEWAY',
};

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
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 md:px-12 py-4 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Monogram & Active Chamber */}
        <a
          href="#hero"
          className="pointer-events-auto group flex items-center gap-3 px-3 py-1.5 rounded-full arch-glass focus:outline-none focus:ring-1 focus:ring-portal"
          aria-label="Return to Void Threshold"
        >
          <span className="w-7 h-7 rounded-full border border-gold/50 bg-void-navy flex items-center justify-center font-serif text-xs font-bold text-ivory group-hover:border-portal-electric transition-colors">
            AG
          </span>
          <span className="hidden sm:flex flex-col leading-none">
            <span className="font-serif text-[11px] tracking-[0.2em] text-ivory font-semibold">
              THE IMPOSSIBLE SPACE
            </span>
            <span className="font-mono text-[9px] tracking-widest text-portal-electric mt-0.5">
              {CHAMBER_LABELS[currentChamber]}
            </span>
          </span>
        </a>

        {/* Desktop Spatial Waypoints */}
        <nav
          aria-label="Primary Architectural Navigation"
          className="hidden xl:flex items-center gap-5 px-5 py-2 rounded-full arch-glass pointer-events-auto"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentChamber === item.chamber;
            return (
              <a
                key={item.chamber}
                href={item.href}
                className={`font-mono text-[10px] tracking-[0.18em] transition-colors focus:outline-none focus:text-gold ${
                  active
                    ? 'text-gold font-semibold drop-shadow-[0_0_8px_rgba(212,175,55,0.45)]'
                    : 'text-silver-muted hover:text-ivory'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Environment Controls */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleBlueprint}
            title="Toggle Escher Blueprint Wireframe Mode (Shift + I)"
            aria-pressed={blueprintMode}
            className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full arch-glass font-mono text-[10px] tracking-wider transition-colors ${
              blueprintMode ? 'text-ether-muted border-ether/50' : 'text-silver-muted hover:text-ivory'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span className="hidden md:inline">BLUEPRINT</span>
          </button>

          <button
            type="button"
            onClick={onToggleReducedMotion}
            title={reducedMotion ? 'Enable 3D Architectural Motion' : 'Enable Reduced Motion Mode'}
            aria-pressed={reducedMotion}
            className="p-2 rounded-full arch-glass text-silver-muted hover:text-ivory transition-colors"
            aria-label="Toggle reduced motion"
          >
            {reducedMotion ? <EyeOff className="w-3.5 h-3.5 text-gold" /> : <Eye className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={handleToggleSound}
            title={soundOn ? 'Mute Ambient Space Resonance' : 'Play Ambient Space Resonance'}
            aria-pressed={soundOn}
            className="p-2 rounded-full arch-glass text-silver-muted hover:text-ivory transition-colors"
            aria-label="Toggle ambient audio"
          >
            {soundOn ? (
              <Volume2 className="w-3.5 h-3.5 text-portal-electric" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="xl:hidden p-2 rounded-full arch-glass text-ivory"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Portal Drawer */}
      {mobileOpen && (
        <div className="xl:hidden pointer-events-auto mt-3 max-w-md ml-auto rounded-md arch-glass p-4 border border-portal/30 shadow-portal-lg">
          <div className="font-mono text-[10px] tracking-widest text-portal-electric mb-3">
            CHAMBER WAYPOINTS
          </div>
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.chamber}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-2 rounded font-mono text-[11px] tracking-wider border transition-colors ${
                  currentChamber === item.chamber
                    ? 'border-gold/50 bg-gold/10 text-gold'
                    : 'border-lavender/15 bg-void/40 text-ivory-muted hover:text-ivory'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
