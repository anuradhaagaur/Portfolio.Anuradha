import React from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../../data/profile';
import { TiltFrame } from './TiltFrame';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex items-center px-6 py-28 md:px-14"
    >
      <div className="max-w-7xl w-full mx-auto">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75 }}
          className="mb-12"
        >
          <span className="font-mono text-[11px] tracking-[0.3em] text-[#C8B89A] uppercase block mb-3">
            DOCUMENTARY INTRODUCTION
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal text-[#F4F0E8] tracking-tight uppercase leading-[0.95]">
            CHAPTER 01 —{' '}
            <span className="italic text-[#C8B89A]">THE STORY SO FAR</span>
          </h2>
        </motion.div>

        {/* Documentary Spread: Secondary Portrait Crop + Editorial Monologue */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Secondary Editorial Crop with Subtle Parallax & Annotations */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <TiltFrame maxTilt={3} glowColor="rgba(200, 184, 154, 0.14)">
              <div className="relative aspect-[4/5] rounded-sm overflow-hidden border border-[#C8B89A]/25 bg-[#242321] shadow-cinema-frame">
                <img
                  src="/assets/anuradha-portrait.jpg"
                  alt="Anuradha Gaur — Documentary Frame"
                  loading="lazy"
                  className="w-full h-full object-cover object-[50%_26%] scale-[1.12] transition-transform duration-700 hover:scale-[1.16]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101010]/70 via-transparent to-transparent pointer-events-none"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[9px] tracking-[0.22em] text-[#F4F0E8] uppercase">
                  <span>SCENE 01 // PUNE, INDIA</span>
                  <span className="text-[#C8B89A]">FIRST YEAR B.TECH</span>
                </div>
              </div>
            </TiltFrame>

            {/* Floating Film Annotations */}
            <div className="mt-4 grid grid-cols-2 gap-3 font-mono">
              <div className="p-3.5 rounded-sm bg-[#242321]/75 border border-[#C8B89A]/20">
                <span className="text-[9px] tracking-[0.22em] text-[#A5A19A] block">
                  INSTITUTION
                </span>
                <span className="text-xs text-[#F4F0E8] mt-1 block">
                  {PROFILE.educationSummary.institution}
                </span>
              </div>
              <div className="p-3.5 rounded-sm bg-[#242321]/75 border border-[#C8B89A]/20">
                <span className="text-[9px] tracking-[0.22em] text-[#A5A19A] block">
                  PROGRAM
                </span>
                <span className="text-xs text-[#C8B89A] mt-1 block">
                  {PROFILE.educationSummary.degree}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Documentary Narration & Focus */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col gap-7"
          >
            <div className="p-7 sm:p-10 rounded-sm bg-[#171615]/90 border border-[#C8B89A]/20 border-l-2 border-l-[#C8B89A] space-y-5 text-[#F4F0E8]/90 text-base sm:text-lg font-light leading-relaxed shadow-cinema-frame">
              {PROFILE.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono">
              <div className="p-4 rounded-sm bg-[#242321]/55 border border-[#C8B89A]/15">
                <span className="text-[9px] tracking-[0.22em] text-[#C8B89A] block">
                  FOCUS 01
                </span>
                <span className="text-xs text-[#F4F0E8] mt-1 block">
                  AI &amp; Decision Systems
                </span>
              </div>
              <div className="p-4 rounded-sm bg-[#242321]/55 border border-[#C8B89A]/15">
                <span className="text-[9px] tracking-[0.22em] text-[#C8B89A] block">
                  FOCUS 02
                </span>
                <span className="text-xs text-[#F4F0E8] mt-1 block">
                  Full-Stack Engineering
                </span>
              </div>
              <div className="p-4 rounded-sm bg-[#242321]/55 border border-[#C8B89A]/15">
                <span className="text-[9px] tracking-[0.22em] text-[#C8B89A] block">
                  OBJECTIVE
                </span>
                <span className="text-xs text-[#F4F0E8] mt-1 block">
                  SWE &amp; AI Internships
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
