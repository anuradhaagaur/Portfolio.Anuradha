import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Cpu, GraduationCap, MapPin, Target } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { TiltFrame } from './TiltFrame';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex items-center px-6 py-28 md:px-16 overflow-hidden"
    >
      {/* Floating Architectural Room Perimeter Frame */}
      <div className="max-w-7xl w-full mx-auto relative">
        <div
          aria-hidden="true"
          className="hidden lg:block absolute -inset-6 border border-lavender/10 rounded-sm pointer-events-none"
        >
          <span className="absolute -top-2.5 left-8 px-2 bg-void font-mono text-[9px] tracking-[0.3em] text-silver-dim">
            SUSPENDED GALLERY · ELEVATION +14.0M
          </span>
          <span className="absolute -bottom-2.5 right-8 px-2 bg-void font-mono text-[9px] tracking-[0.3em] text-gold-dim">
            CHAMBER 01 // PERSPECTIVE LOCK
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Suspended Glass Monolith Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-7 flex flex-col gap-7"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.25em] text-portal-electric">
                CHAMBER 01 // THE FLOATING ARCHITECTURAL ROOM
              </span>
              <div className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-portal/60 to-transparent" />
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-ivory tracking-tight uppercase leading-[1.02]">
              ARCHITECTING FROM{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-portal-electric via-ether-muted to-gold">
                FIRST PRINCIPLES
              </span>
            </h2>

            {/* Suspended Glass Surface */}
            <TiltFrame
              maxTilt={3.5}
              glowColor="rgba(168, 85, 247, 0.18)"
              className="rounded-sm"
            >
              <div className="relative arch-glass p-6 sm:p-9 rounded-sm border border-lavender/25 border-l-2 border-l-gold shadow-[0_35px_80px_-25px_rgba(0,0,0,0.9)] flex flex-col gap-4 text-ivory-warm/95 text-base md:text-[17px] font-light leading-relaxed">
                <div className="flex items-center justify-between font-mono text-[10px] text-silver-dim border-b border-lavender/10 pb-3 mb-1">
                  <span>EDITORIAL DOSSIER // ANURADHA GAUR</span>
                  <span className="text-gold-light">B.TECH CSE · FIRST YEAR</span>
                </div>
                {PROFILE.aboutParagraphs.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>
            </TiltFrame>

            {/* Offset Floating Metadata Plaques */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:pr-10">
              <div className="p-4 rounded-sm arch-glass border border-gold/20 flex items-start gap-3.5 transform lg:-translate-y-1">
                <GraduationCap className="w-5 h-5 text-gold mt-0.5 shrink-0" />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-silver-dim block">
                    DEGREE & INSTITUTION
                  </span>
                  <span className="font-sans text-sm font-semibold text-ivory block mt-1">
                    {PROFILE.educationSummary.degree}
                  </span>
                  <span className="font-sans text-xs text-silver-muted block">
                    {PROFILE.educationSummary.institution} · {PROFILE.educationSummary.academicYear}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-sm arch-glass border border-ether/20 flex items-start gap-3.5 transform lg:translate-y-2">
                <MapPin className="w-5 h-5 text-ether-muted mt-0.5 shrink-0" />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-silver-dim block">
                    LOCATION & OBJECTIVE
                  </span>
                  <span className="font-sans text-sm font-semibold text-ivory block mt-1">
                    {PROFILE.educationSummary.location}
                  </span>
                  <span className="font-sans text-xs text-portal-electric block">
                    Open to Software & AI Engineering Internships
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Suspended Depth Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.12 }}
            className="lg:col-span-5 flex flex-col gap-5 lg:pl-4"
          >
            <TiltFrame maxTilt={4} glowColor="rgba(96, 165, 250, 0.16)">
              <div className="p-6 rounded-sm arch-glass border border-lavender/20 relative overflow-hidden">
                <div className="flex items-center gap-2.5 mb-4">
                  <Cpu className="w-4 h-4 text-portal-electric" />
                  <span className="font-mono text-xs tracking-widest text-ivory uppercase font-semibold">
                    TECHNICAL FOCUS
                  </span>
                </div>
                <ul className="space-y-3.5 text-sm text-ivory-muted font-light">
                  <li className="flex items-start gap-2.5">
                    <span className="text-gold font-mono text-xs mt-0.5">01</span>
                    <span>
                      <strong className="text-ivory font-medium">Artificial Intelligence & LLMs:</strong> Prompt evaluation, in-browser Transformers.js inference, and explainable scoring engines.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-gold font-mono text-xs mt-0.5">02</span>
                    <span>
                      <strong className="text-ivory font-medium">Software Engineering:</strong> TypeScript, React, Python verification tooling, and PostgreSQL / Prisma data models.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-gold font-mono text-xs mt-0.5">03</span>
                    <span>
                      <strong className="text-ivory font-medium">Automation & Pipelines:</strong> n8n workflow orchestration, SerpApi enrichment, and GitHub Actions automation.
                    </span>
                  </li>
                </ul>
              </div>
            </TiltFrame>

            <TiltFrame maxTilt={4} glowColor="rgba(212, 175, 55, 0.15)">
              <div className="p-6 rounded-sm arch-glass border border-lavender/20 lg:translate-x-4">
                <div className="flex items-center gap-2.5 mb-3">
                  <Target className="w-4 h-4 text-gold" />
                  <span className="font-mono text-xs tracking-widest text-ivory uppercase font-semibold">
                    APPROACH TO PROBLEM-SOLVING
                  </span>
                </div>
                <p className="text-sm text-ivory-muted font-light leading-relaxed">
                  Every project begins by isolating ambiguity—whether conflicting EV charger reports, food shelf-life trade-offs, or undocumented test specs—and structuring it into transparent models, reproducible verification scripts, and clear interfaces.
                </p>
              </div>
            </TiltFrame>

            <div className="p-4 rounded-sm border border-gold/25 bg-gold/5 flex items-center gap-3">
              <Compass className="w-4 h-4 text-gold shrink-0" />
              <span className="font-mono text-[11px] text-gold-light">
                Continue scrolling to trigger the Origami Space Fold into Projects.
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
