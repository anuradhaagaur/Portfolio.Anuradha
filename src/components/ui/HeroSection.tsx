import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Compass, Download, Github, Globe2, Mail } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { Magnetic } from './Magnetic';

interface HeroSectionProps {
  onExploreWork: () => void;
  onOpenSolarExplorer?: () => void;
  introComplete?: boolean;
  reducedMotion?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWork,
  onOpenSolarExplorer,
  introComplete = true,
  reducedMotion = false,
}) => {
  const animateReveal = introComplete || reducedMotion;

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between px-6 pt-24 pb-8 md:px-14 md:pt-28 md:pb-10 overflow-hidden pointer-events-none"
    >
      {/* Top Cosmic Billing Strip */}
      <div className="max-w-7xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 border-b border-[#C8B89A]/20 pb-4 pointer-events-auto">
        <span className="font-mono text-[10px] tracking-[0.28em] text-[#C8B89A] uppercase">
          ANURADHA GAUR&apos;S UNIVERSE · THE OPENING SCENE
        </span>
        <span className="font-mono text-[10px] tracking-[0.24em] text-[#A5A19A] uppercase">
          DRAG SPACE TO ORBIT PLANETS · CLICK ANY WORLD TO NAVIGATE
        </span>
      </div>

      {/* Movie-Poster + Open Solar System Aperture */}
      <div className="max-w-7xl w-full mx-auto my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative">
        {/* Left: Oversized Full Name + Tagline + Credits */}
        <div className="lg:col-span-8 flex flex-col justify-between z-10 pointer-events-auto">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={animateReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 sm:p-9 rounded-sm bg-[#060913]/55 backdrop-blur-md border border-[#C8B89A]/18"
          >
            <p className="font-mono text-[10px] sm:text-xs tracking-[0.34em] text-[#C8B89A] uppercase mb-3">
              CENTRAL STAR · FEATURING
            </p>

            <h1 className="font-serif text-5xl sm:text-7xl xl:text-[6.2rem] font-normal tracking-[0.04em] text-[#F4F0E8] uppercase leading-[0.9]">
              <span className="block">ANURADHA</span>
              <span className="block text-[#C8B89A]">GAUR</span>
            </h1>

            <p className="mt-5 font-serif italic text-xl sm:text-3xl text-[#C8B89A] tracking-wide max-w-2xl">
              &ldquo;Building ideas. Creating experiences. Exploring possibilities.&rdquo;
            </p>

            <p className="mt-4 font-sans text-sm sm:text-base text-[#F4F0E8]/85 max-w-2xl font-light leading-relaxed">
              {PROFILE.heroDescription}
            </p>

            {/* Official Credits Block */}
            <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[#C8B89A]/20 font-mono">
              <div>
                <span className="text-[9px] tracking-[0.22em] text-[#A5A19A] block">DIRECTOR</span>
                <span className="text-[11px] text-[#F4F0E8] mt-1 block">ANURADHA GAUR</span>
              </div>
              <div>
                <span className="text-[9px] tracking-[0.22em] text-[#A5A19A] block">ROLE</span>
                <span className="text-[11px] text-[#F4F0E8] mt-1 block">CREATIVE DEVELOPER</span>
              </div>
              <div>
                <span className="text-[9px] tracking-[0.22em] text-[#A5A19A] block">GENRE</span>
                <span className="text-[11px] text-[#C8B89A] mt-1 block">TECHNOLOGY &times; CREATIVITY</span>
              </div>
              <div>
                <span className="text-[9px] tracking-[0.22em] text-[#A5A19A] block">LOCATION</span>
                <span className="text-[11px] text-[#F4F0E8] mt-1 block">INDIA</span>
              </div>
            </div>

            {/* Action Links */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Magnetic>
                <button
                  type="button"
                  onClick={onExploreWork}
                  className="px-6 py-3 rounded-sm bg-[#F4F0E8] text-[#060913] hover:bg-[#C8B89A] font-mono text-xs tracking-[0.2em] uppercase font-medium transition-colors inline-flex items-center gap-2"
                >
                  <span>EXPLORE PRODUCTIONS</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </Magnetic>

              {onOpenSolarExplorer && !reducedMotion && (
                <Magnetic>
                  <button
                    type="button"
                    onClick={onOpenSolarExplorer}
                    className="px-5 py-3 rounded-sm border border-[#C8B89A]/50 bg-[#0c1326]/80 hover:bg-[#C8B89A]/20 font-mono text-xs tracking-[0.18em] text-[#C8B89A] uppercase transition-colors inline-flex items-center gap-2"
                  >
                    <Globe2 className="w-4 h-4" />
                    <span>ORBIT SOLAR SYSTEM</span>
                  </button>
                </Magnetic>
              )}

              <Magnetic>
                <a
                  href={PROFILE.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-sm border border-[#C8B89A]/30 bg-[#060913]/75 hover:border-[#F4F0E8] font-mono text-xs tracking-[0.18em] text-[#F4F0E8] uppercase transition-colors inline-flex items-center gap-2"
                >
                  <Github className="w-4 h-4 text-[#C8B89A]" />
                  <span>GITHUB</span>
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href="#contact"
                  className="px-5 py-3 rounded-sm border border-[#242321] bg-[#171615]/85 hover:border-[#C8B89A]/60 font-mono text-xs tracking-[0.18em] text-[#F4F0E8] uppercase transition-colors inline-flex items-center gap-2"
                >
                  <Mail className="w-4 h-4 text-[#C8B89A]" />
                  <span>CONTACT</span>
                </a>
              </Magnetic>

              {PROFILE.resumeAvailable && (
                <Magnetic>
                  <a
                    href={PROFILE.resumePath}
                    download
                    className="px-5 py-3 rounded-sm border border-[#C8B89A]/35 font-mono text-xs tracking-[0.18em] text-[#F4F0E8] uppercase inline-flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>RESUME</span>
                  </a>
                </Magnetic>
              )}
            </div>
          </motion.div>
        </div>

        {/* Right: Transparent Cosmic Aperture Framing the Live 3D Solar System */}
        <div className="lg:col-span-4 hidden lg:flex flex-col items-center justify-center pointer-events-none">
          <div className="relative w-72 h-72 rounded-full border border-[#C8B89A]/25 flex flex-col items-center justify-center p-6 text-center">
            <div className="absolute inset-3 rounded-full border border-dashed border-[#C8B89A]/20 animate-spin-slow" />
            <Compass className="w-5 h-5 text-[#C8B89A] mb-2" />
            <span className="font-mono text-[10px] tracking-[0.24em] text-[#C8B89A] uppercase">
              LIVE 3D ORRERY
            </span>
            <p className="font-sans text-xs text-[#A5A19A] mt-2 leading-relaxed">
              8 planets &amp; 2 moons orbiting the central star. Drag empty space or select Orbit Solar System.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between border-t border-[#C8B89A]/20 pt-4 pointer-events-auto">
        <a
          href="#about"
          className="inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.26em] text-[#A5A19A] hover:text-[#C8B89A] uppercase transition-colors"
        >
          <ArrowDown className="w-3.5 h-3.5 text-[#C8B89A] animate-bounce" />
          <span>SCROLL TO TRAVERSE THE ORBITS</span>
        </a>
        <span className="hidden sm:inline font-mono text-[10px] tracking-[0.24em] text-[#A5A19A]/80 uppercase">
          B.TECH CSE · NEWTON SCHOOL OF TECHNOLOGY, ADYPU
        </span>
      </div>
    </section>
  );
};
