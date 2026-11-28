import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ChevronDown, Download, Github, Mail, Sparkles } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { Magnetic } from './Magnetic';

interface HeroSectionProps {
  onExploreWork: () => void;
  reducedMotion?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWork,
  reducedMotion = false,
}) => {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between px-6 pt-28 pb-10 md:px-16 md:pt-32 md:pb-12"
    >
      {/* Top Spatial Coordinate Strip */}
      <div className="max-w-7xl w-full mx-auto flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full arch-glass font-mono text-[10px] md:text-xs tracking-[0.22em] text-silver">
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          <span>CHAMBER 00 // VOID ENTRANCE · PUNE, INDIA</span>
        </div>

        <div className="font-mono text-[10px] md:text-xs tracking-widest text-lavender-light/70">
          B.TECH CSE · NEWTON SCHOOL OF TECHNOLOGY, ADYPU
        </div>
      </div>

      {/* Central Architectural Title Composition */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-7xl w-full mx-auto my-auto py-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-9">
            <div className="inline-flex items-center gap-2.5 px-3 py-1 border-l-2 border-gold bg-void-navy/70 backdrop-blur-md mb-6">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span className="font-mono text-[10px] md:text-xs tracking-[0.3em] text-silver uppercase">
                AI SYSTEMS · FULL-STACK ENGINEERING · OPEN SOURCE
              </span>
            </div>

            <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl xl:text-[7.2rem] font-bold tracking-tight uppercase leading-[0.88] text-ivory drop-shadow-[0_14px_40px_rgba(0,0,0,0.95)]">
              <span className="block transition-transform duration-500 hover:translate-x-1">
                ANURADHA
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-ivory via-portal-electric to-gold">
                GAUR
              </span>
            </h1>

            <p className="mt-7 font-display text-lg sm:text-2xl text-silver tracking-tight max-w-3xl">
              {PROFILE.headline}
            </p>

            <p className="mt-4 font-sans text-sm sm:text-base md:text-lg text-ivory-muted max-w-2xl font-light leading-relaxed">
              {PROFILE.heroDescription}
            </p>

            {/* Primary Magnetic Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Magnetic>
                <button
                  type="button"
                  onClick={onExploreWork}
                  className="group px-6 py-3.5 rounded-sm border border-portal/70 bg-portal/15 hover:bg-portal hover:text-void font-mono text-xs tracking-widest text-portal-core font-semibold transition-all duration-300 inline-flex items-center gap-2.5 shadow-portal-sm"
                >
                  <span>EXPLORE MY WORK</span>
                  <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </button>
              </Magnetic>

              <Magnetic>
                <a
                  href={PROFILE.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 rounded-sm border border-silver/25 bg-void-navy/70 hover:border-ether-muted hover:text-ivory font-mono text-xs tracking-widest text-silver inline-flex items-center gap-2.5 transition-all"
                >
                  <Github className="w-4 h-4 text-ether-muted" />
                  <span>VIEW GITHUB</span>
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href="#contact"
                  className="px-5 py-3.5 rounded-sm border border-gold/35 bg-void-navy/60 hover:border-gold hover:bg-gold/10 font-mono text-xs tracking-widest text-gold-light inline-flex items-center gap-2.5 transition-all"
                >
                  <Mail className="w-4 h-4" />
                  <span>CONNECT WITH ME</span>
                </a>
              </Magnetic>

              {PROFILE.resumeAvailable && (
                <Magnetic>
                  <a
                    href={PROFILE.resumePath}
                    download
                    className="px-5 py-3.5 rounded-sm border border-lavender/30 bg-graphite/60 hover:border-ivory font-mono text-xs tracking-widest text-ivory inline-flex items-center gap-2.5 transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>DOWNLOAD RESUME</span>
                  </a>
                </Magnetic>
              )}
            </div>
          </div>

          {/* Asymmetric Architectural Telemetry Column */}
          <div className="lg:col-span-3 hidden lg:flex flex-col gap-3 p-4 rounded-sm arch-glass border-l-2 border-l-gold/60">
            <span className="font-mono text-[10px] tracking-widest text-gold uppercase">
              VERIFIED COORDINATES
            </span>
            <div className="space-y-2 font-mono text-[11px] text-silver-muted">
              <div className="flex justify-between gap-2 border-b border-lavender/10 pb-1.5">
                <span>STATUS</span>
                <span className="text-ivory">1ST YEAR B.TECH</span>
              </div>
              <div className="flex justify-between gap-2 border-b border-lavender/10 pb-1.5">
                <span>OSS TRACK</span>
                <span className="text-portal-electric">10 VERIFIED PRs</span>
              </div>
              <div className="flex justify-between gap-2">
                <span>GITHUB</span>
                <span className="text-ether-muted">@{PROFILE.contact.githubUsername}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Scroll Exploration Cue */}
      <div className="max-w-7xl w-full mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-lavender/15 pt-5">
        <a
          href="#about"
          className="inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-silver-muted hover:text-gold transition-colors"
        >
          <ChevronDown className="w-4 h-4 text-portal-electric animate-bounce" />
          <span>SCROLL TO NAVIGATE THE ARCHITECTURE</span>
        </a>
        <span className="font-mono text-[10px] tracking-widest text-silver-dim">
          PRESS SHIFT + I FOR BLUEPRINT WIREFRAME
        </span>
      </div>
    </section>
  );
};
