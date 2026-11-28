import React from 'react';
import { BookOpen, CheckCircle2, GraduationCap } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../../data/education';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="relative w-full px-6 py-28 md:px-16">
      <div className="max-w-7xl w-full mx-auto">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono text-xs tracking-[0.25em] text-ether-muted">
            CHAMBER 08 // CHRONOLOGICAL EDUCATION ARCHITECTURE
          </span>
          <div className="h-px w-20 bg-ether/50" />
        </div>

        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-ivory uppercase tracking-tight mb-4">
          ACADEMIC{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-ivory via-ether-muted to-portal-electric">
            PROGRESSION
          </span>
        </h2>
        <p className="max-w-2xl font-sans text-sm sm:text-base text-ivory-muted font-light mb-14">
          Educational milestones presented in chronological sequence, linking each institution with the honors and engineering projects pursued during that stage.
        </p>

        <div className="relative space-y-8 before:hidden md:before:block before:absolute before:left-8 before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-portal/60 before:via-ether/50 before:to-gold/60">
          {EDUCATION_TIMELINE.map((stage) => (
            <article
              key={stage.id}
              className="relative md:pl-20"
            >
              {/* Timeline Node Marker */}
              <div className="hidden md:flex absolute left-4 top-7 w-8 h-8 rounded-full arch-glass border border-gold/50 items-center justify-center">
                <GraduationCap className="w-4 h-4 text-gold" />
              </div>

              <div className="p-6 sm:p-8 rounded-sm arch-glass arch-glass-hover grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="font-mono text-[10px] tracking-widest text-portal-electric">
                      {stage.stageOrder}
                    </span>
                    <span className="px-2.5 py-0.5 rounded font-mono text-[10px] border border-gold/35 bg-gold/10 text-gold-light">
                      {stage.status}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ivory">
                    {stage.institution}
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-ether-muted font-medium mt-1">
                    {stage.degreeOrLevel}
                    {stage.location ? ` · ${stage.location}` : ''}
                  </p>

                  {stage.periodNote && (
                    <p className="font-mono text-[11px] text-silver-dim mt-2">
                      {stage.periodNote}
                    </p>
                  )}

                  <ul className="mt-4 space-y-2 text-sm text-ivory-muted font-light">
                    {stage.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <BookOpen className="w-4 h-4 text-portal-electric mt-0.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-6 p-4 sm:p-5 rounded bg-void/60 border border-lavender/15">
                  <span className="font-mono text-[10px] tracking-widest text-gold-light uppercase block mb-3">
                    LINKED STAGE ACHIEVEMENTS
                  </span>
                  <ul className="space-y-2">
                    {stage.linkedAchievementTitles.map((title) => (
                      <li
                        key={title}
                        className="flex items-start gap-2 text-xs sm:text-sm text-ivory-warm/90 font-light"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold mt-0.5 shrink-0" />
                        <span>{title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
