import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, CheckCircle2, GraduationCap } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../../data/education';

export const EducationSection: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<string>(EDUCATION_TIMELINE[2].id);
  const activeStage =
    EDUCATION_TIMELINE.find((s) => s.id === activeStageId) ?? EDUCATION_TIMELINE[2];

  return (
    <section
      id="education"
      className="relative w-full px-6 py-24 md:px-14 border-t border-[#C8B89A]/15"
    >
      <div className="max-w-7xl w-full mx-auto">
        <span className="font-mono text-[11px] tracking-[0.28em] text-[#C8B89A] uppercase block mb-2">
          CHRONOLOGY // ACADEMIC PROGRESSION
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#F4F0E8] uppercase tracking-tight mb-4">
          EDUCATION <span className="italic text-[#C8B89A]">TIMELINE</span>
        </h2>
        <p className="max-w-2xl font-sans text-sm sm:text-base text-[#A5A19A] font-light mb-10">
          Select a chronological stage to explore academic credentials and linked milestones.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {EDUCATION_TIMELINE.map((stage) => {
            const active = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStageId(stage.id)}
                className={`text-left p-5 rounded-sm border transition-all ${
                  active
                    ? 'bg-[#242321] border-[#C8B89A]'
                    : 'bg-[#171615] border-[#242321] hover:border-[#C8B89A]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2 font-mono text-[10px]">
                  <span className="text-[#C8B89A]">{stage.stageOrder}</span>
                  <span className="text-[#A5A19A]">{stage.status}</span>
                </div>
                <div className="font-serif text-xl text-[#F4F0E8]">{stage.institution}</div>
                <div className="font-sans text-xs text-[#A5A19A] mt-1">{stage.degreeOrLevel}</div>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
            className="p-6 sm:p-9 rounded-sm bg-[#171615] border border-[#C8B89A]/25 grid grid-cols-1 lg:grid-cols-12 gap-7"
          >
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-full border border-[#C8B89A]/45 bg-[#101010] flex items-center justify-center">
                  <GraduationCap className="w-4 h-4 text-[#C8B89A]" />
                </div>
                <div className="font-mono text-[10px]">
                  <span className="text-[#C8B89A] block">{activeStage.stageOrder}</span>
                  <span className="text-[#A5A19A]">{activeStage.status}</span>
                </div>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#F4F0E8]">
                {activeStage.institution}
              </h3>
              <p className="font-sans text-sm sm:text-base text-[#C8B89A] mt-1">
                {activeStage.degreeOrLevel}
                {activeStage.location ? ` · ${activeStage.location}` : ''}
              </p>

              {activeStage.periodNote && (
                <p className="font-mono text-[11px] text-[#A5A19A] mt-2">
                  {activeStage.periodNote}
                </p>
              )}

              <ul className="mt-5 space-y-2.5 text-sm text-[#A5A19A] font-light">
                {activeStage.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <BookOpen className="w-4 h-4 text-[#C8B89A] mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 p-5 rounded-sm bg-[#101010] border border-[#242321]">
              <span className="font-mono text-[10px] tracking-widest text-[#C8B89A] uppercase block mb-3">
                LINKED ACHIEVEMENTS
              </span>
              <ul className="space-y-2.5">
                {activeStage.linkedAchievementTitles.map((title) => (
                  <li
                    key={title}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F4F0E8]/90 font-light"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C8B89A] mt-0.5 shrink-0" />
                    <span>{title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
