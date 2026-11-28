import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Cpu, GraduationCap, MapPin, Target } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex items-center px-6 py-28 md:px-16"
    >
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Editorial Spread */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7 flex flex-col gap-7"
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs tracking-[0.25em] text-portal-electric">
              CHAMBER 01 // THE ROTATING ROTUNDA
            </span>
            <div className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-portal/60 to-transparent" />
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-ivory tracking-tight uppercase leading-[1.02]">
            ARCHITECTING FROM{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-portal-electric via-ether-muted to-gold">
              FIRST PRINCIPLES
            </span>
          </h2>

          {/* Polished 4-sentence undergraduate introduction */}
          <div className="arch-glass p-6 sm:p-8 rounded-sm border-l-2 border-l-portal flex flex-col gap-4 text-ivory-warm/90 text-base md:text-[17px] font-light leading-relaxed">
            {PROFILE.aboutParagraphs.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>

          {/* Academic & Objective Plaques */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-sm arch-glass flex items-start gap-3.5">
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

            <div className="p-4 rounded-sm arch-glass flex items-start gap-3.5">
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

        {/* Right Asymmetric Architectural Spec Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="lg:col-span-5 flex flex-col gap-5 lg:mt-16"
        >
          <div className="p-6 rounded-sm arch-glass border border-lavender/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-portal/10 blur-2xl pointer-events-none" />
            <div className="flex items-center gap-2.5 mb-4">
              <Cpu className="w-4 h-4 text-portal-electric" />
              <span className="font-mono text-xs tracking-widest text-ivory uppercase font-semibold">
                TECHNICAL FOCUS
              </span>
            </div>
            <ul className="space-y-3 text-sm text-ivory-muted font-light">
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

          <div className="p-6 rounded-sm arch-glass border border-lavender/20">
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

          <div className="p-4 rounded-sm border border-gold/25 bg-gold/5 flex items-center gap-3">
            <Compass className="w-4 h-4 text-gold shrink-0" />
            <span className="font-mono text-[11px] text-gold-light">
              Keep scrolling to trigger the Origami Space Fold into Projects.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
