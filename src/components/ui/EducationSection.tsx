import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, CheckCircle2, GraduationCap } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../../data/education';
import { TiltFrame } from './TiltFrame';

export const EducationSection: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<string>(EDUCATION_TIMELINE[2].id);

  const activeStage =
    EDUCATION_TIMELINE.find((s) => s.id === activeStageId) ?? EDUCATION_TIMELINE[2];

  return (
    <section id="education" className="relative w-full px-6 py-28 md:px-16">
      <div className="max-w-7xl w-full mx-auto">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono text-xs tracking-[0.25em] text-ether-muted">
            CHAMBER 08 // INTERACTIVE ACADEMIC STAIRCASE
          </span>
          <div className="h-px w-20 bg-ether/50" />
        </div>

        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-ivory uppercase tracking-tight mb-4">
          ACADEMIC{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-ivory via-ether-muted to-portal-electric">
            PROGRESSION
          </span>
        </h2>
        <p className="max-w-2xl font-sans text-sm sm:text-base text-ivory-muted font-light mb-12">
          Ascend through each chronological stage to inspect academic milestones and connected accomplishments.
        </p>

        {/* Interactive Staircase Selector */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {EDUCATION_TIMELINE.map((stage, idx) => {
            const active = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStageId(stage.id)}
                style={{ marginTop: `${(2 - idx) * 0}px` }}
                className={`text-left p-5 rounded-sm border transition-all duration-300 ${
                  active
                    ? 'arch-glass border-gold shadow-gold-sm'
                    : 'bg-void-navy/50 border-lavender/15 hover:border-portal/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[10px] tracking-widest text-portal-electric">
                    {stage.stageOrder}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded font-mono text-[10px] ${
                      active ? 'bg-gold/20 text-gold-light' : 'bg-void/60 text-silver-dim'
                    }`}
                  >
                    {stage.status}
                  </span>
                </div>
                <div className="font-serif text-xl font-bold text-ivory">{stage.institution}</div>
                <div className="font-sans text-xs text-silver-muted mt-1">{stage.degreeOrLevel}</div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Architectural Chamber */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <TiltFrame maxTilt={2.5} glowColor="rgba(96, 165, 250, 0.16)">
              <div className="p-6 sm:p-9 rounded-sm arch-glass border border-ether/35 grid grid-cols-1 lg:grid-cols-12 gap-7">
                <div className="lg:col-span-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-full border border-gold/50 bg-void flex items-center justify-center">
                      <GraduationCap className="w-4 h-4 text-gold" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] tracking-widest text-portal-electric block">
                        {activeStage.stageOrder}
                      </span>
                      <span className="font-mono text-[10px] text-gold-light">
                        {activeStage.status}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-4xl font-bold text-ivory">
                    {activeStage.institution}
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-ether-muted font-medium mt-1">
                    {activeStage.degreeOrLevel}
                    {activeStage.location ? ` · ${activeStage.location}` : ''}
                  </p>

                  {activeStage.periodNote && (
                    <p className="font-mono text-[11px] text-silver-dim mt-2">
                      {activeStage.periodNote}
                    </p>
                  )}

                  <ul className="mt-5 space-y-2.5 text-sm text-ivory-muted font-light">
                    {activeStage.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <BookOpen className="w-4 h-4 text-portal-electric mt-0.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-6 p-5 rounded-sm bg-void/70 border border-lavender/15">
                  <span className="font-mono text-[10px] tracking-widest text-gold-light uppercase block mb-3">
                    LINKED STAGE ACHIEVEMENTS
                  </span>
                  <ul className="space-y-2.5">
                    {activeStage.linkedAchievementTitles.map((title) => (
                      <li
                        key={title}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-ivory-warm/90 font-light"
                      >
                        <CheckCircle2 className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                        <span>{title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TiltFrame>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
