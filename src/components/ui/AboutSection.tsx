import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Cpu, GitPullRequest, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { TiltFrame } from './TiltFrame';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex items-center px-6 py-28 md:px-14 pointer-events-none"
    >
      <div className="max-w-7xl w-full mx-auto">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75 }}
          className="mb-12 pointer-events-auto"
        >
          <span className="font-mono text-[11px] tracking-[0.3em] text-[#C8B89A] uppercase block mb-3">
            DOCUMENTARY INTRODUCTION
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal text-[#F4F0E8] tracking-tight uppercase leading-[0.95]">
            CHAPTER 01 —{' '}
            <span className="italic text-[#C8B89A]">THE STORY SO FAR</span>
          </h2>
        </motion.div>

        {/* Documentary Spread: Architectural Dossier + Editorial Monologue */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Editorial Telemetry & Academic Dossier */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-4 pointer-events-auto"
          >
            <TiltFrame maxTilt={3} glowColor="rgba(200, 184, 154, 0.14)">
              <div className="p-6 sm:p-7 rounded-sm arch-glass border border-[#C8B89A]/25 space-y-5">
                <div className="flex items-center justify-between border-b border-[#C8B89A]/15 pb-3 font-mono text-[10px]">
                  <span className="text-[#C8B89A] tracking-[0.22em]">DIRECTOR DOSSIER</span>
                  <span className="text-[#A5A19A]">TERRANE ORIGIN</span>
                </div>

                <div>
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#A5A19A] block">
                    NAME
                  </span>
                  <span className="font-serif text-2xl sm:text-3xl text-[#F4F0E8] tracking-wide block mt-1">
                    {PROFILE.displayName}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#C8B89A]/15">
                  <div className="flex items-start gap-2.5">
                    <GraduationCap className="w-4 h-4 text-[#C8B89A] mt-0.5 shrink-0" />
                    <div>
                      <span className="font-mono text-[9px] tracking-[0.2em] text-[#A5A19A] block">
                        INSTITUTION
                      </span>
                      <span className="font-sans text-xs text-[#F4F0E8] block mt-0.5">
                        {PROFILE.educationSummary.institution}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#C8B89A] mt-0.5 shrink-0" />
                    <div>
                      <span className="font-mono text-[9px] tracking-[0.2em] text-[#A5A19A] block">
                        LOCATION
                      </span>
                      <span className="font-sans text-xs text-[#F4F0E8] block mt-0.5">
                        {PROFILE.educationSummary.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-sm bg-[#060913]/75 border border-[#C8B89A]/15 font-mono">
                  <span className="text-[9px] tracking-[0.2em] text-[#A5A19A] block">
                    DEGREE &amp; ACADEMIC YEAR
                  </span>
                  <span className="text-xs text-[#F4F0E8] block mt-1">
                    {PROFILE.educationSummary.degree}
                  </span>
                  <span className="text-[11px] text-[#C8B89A] block mt-0.5">
                    {PROFILE.educationSummary.academicYear} Undergraduate
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 font-mono">
                  <div className="p-3 rounded-sm bg-[#060913]/75 border border-[#C8B89A]/15">
                    <GitPullRequest className="w-4 h-4 text-[#C8B89A] mb-1.5" />
                    <span className="text-sm text-[#F4F0E8] block">10 PRs</span>
                    <span className="text-[9px] text-[#A5A19A]">S-AI-PROJECTS</span>
                  </div>
                  <div className="p-3 rounded-sm bg-[#060913]/75 border border-[#C8B89A]/15">
                    <Cpu className="w-4 h-4 text-[#C8B89A] mb-1.5" />
                    <span className="text-sm text-[#F4F0E8] block">AI &amp; SWE</span>
                    <span className="text-[9px] text-[#A5A19A]">INTERNSHIP TARGET</span>
                  </div>
                </div>
              </div>
            </TiltFrame>
          </motion.div>

          {/* Right: Documentary Narration & Focus */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col gap-7 pointer-events-auto"
          >
            <div className="p-7 sm:p-10 rounded-sm arch-glass border border-[#C8B89A]/20 border-l-2 border-l-[#C8B89A] space-y-5 text-[#F4F0E8]/90 text-base sm:text-[17px] font-light leading-relaxed shadow-cinema-frame">
              <div className="border-b border-[#C8B89A]/20 pb-5">
                <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#F4F0E8] tracking-wide uppercase">
                  {PROFILE.aboutTitle}
                </h3>
                <p className="mt-2 font-serif italic text-lg sm:text-xl text-[#C8B89A]">
                  {PROFILE.aboutLead}
                </p>
              </div>

              {PROFILE.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}

              <div className="pt-4 border-t border-[#C8B89A]/20 space-y-2">
                <p className="font-sans text-base sm:text-lg font-semibold text-[#F4F0E8]">
                  {PROFILE.aboutClosingBold}
                </p>
                <p className="font-serif italic text-lg text-[#C8B89A]">
                  {PROFILE.aboutClosingItalic}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono">
              <div className="p-4 rounded-sm arch-glass border border-[#C8B89A]/15">
                <span className="text-[9px] tracking-[0.22em] text-[#C8B89A] block">
                  FOCUS 01
                </span>
                <span className="text-xs text-[#F4F0E8] mt-1 block">
                  AI &amp; Decision Systems
                </span>
              </div>
              <div className="p-4 rounded-sm arch-glass border border-[#C8B89A]/15">
                <span className="text-[9px] tracking-[0.22em] text-[#C8B89A] block">
                  FOCUS 02
                </span>
                <span className="text-xs text-[#F4F0E8] mt-1 block">
                  Full-Stack Engineering
                </span>
              </div>
              <div className="p-4 rounded-sm arch-glass border border-[#C8B89A]/15">
                <span className="text-[9px] tracking-[0.22em] text-[#C8B89A] block">
                  OBJECTIVE
                </span>
                <span className="text-xs text-[#F4F0E8] mt-1 block">
                  SWE &amp; AI Internships
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-sm bg-[#060913]/60 border border-[#C8B89A]/20 flex items-center gap-3 font-mono text-[11px] text-[#C8B89A]">
              <Compass className="w-4 h-4 shrink-0" />
              <span>Click any planet in the 3D Solar System to jump directly to its chapter.</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
