import React, { useState } from 'react';
import { ExternalLink, Layers, Network } from 'lucide-react';
import { SKILL_CATEGORIES, TECHNICAL_SKILLS } from '../../data/skills';
import type { SkillCategoryId, TechnicalSkill } from '../../types/portfolio';

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | SkillCategoryId>('all');
  const [selectedSkill, setSelectedSkill] = useState<TechnicalSkill>(TECHNICAL_SKILLS[0]);

  const visibleSkills =
    activeCategory === 'all'
      ? TECHNICAL_SKILLS
      : TECHNICAL_SKILLS.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="relative w-full px-6 py-28 md:px-16">
      <div className="max-w-7xl w-full mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs tracking-[0.25em] text-portal-electric">
                CHAMBER 06 // EVIDENCE-BACKED TECHNICAL ARSENAL
              </span>
              <div className="h-px w-20 bg-portal/50" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-ivory uppercase tracking-tight">
              VERIFIED{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-portal-electric via-ether-muted to-gold">
                CAPABILITIES
              </span>
            </h2>
            <p className="mt-3 max-w-2xl font-sans text-sm sm:text-base text-ivory-muted font-light">
              Every technology below is backed by verifiable repositories, source files, or open-source pull requests—no fabricated proficiency percentages. Select any skill node to trace its applied evidence.
            </p>
          </div>
        </div>

        {/* Category Selector */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-3.5 py-1.5 rounded-sm font-mono text-[11px] tracking-wider border transition-colors ${
              activeCategory === 'all'
                ? 'border-portal bg-portal/20 text-portal-core'
                : 'border-lavender/15 bg-void/50 text-silver-muted hover:text-ivory'
            }`}
          >
            ALL CATEGORIES ({TECHNICAL_SKILLS.length})
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActiveCategory(cat.id);
                const first = TECHNICAL_SKILLS.find((s) => s.category === cat.id);
                if (first) setSelectedSkill(first);
              }}
              className={`px-3.5 py-1.5 rounded-sm font-mono text-[11px] tracking-wider border transition-colors ${
                activeCategory === cat.id
                  ? 'border-gold bg-gold/15 text-gold-light'
                  : 'border-lavender/15 bg-void/50 text-silver-muted hover:text-ivory'
              }`}
            >
              {cat.code}. {cat.label.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Interactive Constellation + Evidence Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left: Skill Nodes Matrix */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {visibleSkills.map((skill) => {
              const isSelected = selectedSkill.id === skill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setSelectedSkill(skill)}
                  className={`text-left p-4 rounded-sm border transition-all ${
                    isSelected
                      ? 'border-gold bg-gold/10 shadow-gold-sm'
                      : 'border-lavender/15 arch-glass hover:border-portal/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-[10px] tracking-widest text-portal-electric uppercase">
                      {skill.categoryLabel}
                    </span>
                    <span className="font-mono text-[10px] text-silver-dim">
                      {skill.evidence.length} {skill.evidence.length === 1 ? 'PROOF' : 'PROOFS'}
                    </span>
                  </div>
                  <div className="font-serif text-lg font-bold text-ivory">{skill.name}</div>
                  <p className="text-xs text-silver-muted font-light mt-1 line-clamp-2">
                    {skill.application}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Linked Project & Code Evidence Panel */}
          <div className="lg:col-span-5 p-6 sm:p-7 rounded-sm arch-glass border border-gold/30 lg:sticky lg:top-24">
            <div className="flex items-center gap-2 mb-2">
              <Network className="w-4 h-4 text-gold" />
              <span className="font-mono text-[11px] tracking-widest text-gold-light uppercase">
                SKILL-TO-PROJECT EVIDENCE
              </span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ivory">
              {selectedSkill.name}
            </h3>
            <span className="font-mono text-xs text-portal-electric block mt-0.5 mb-4">
              Category: {selectedSkill.categoryLabel}
            </span>

            <p className="text-sm text-ivory-muted font-light leading-relaxed mb-6">
              {selectedSkill.application}
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-silver-dim uppercase">
                <Layers className="w-3.5 h-3.5" />
                <span>VERIFIED REPOSITORY & PR LINKS</span>
              </div>

              {selectedSkill.evidence.map((ev) => (
                <a
                  key={ev.url + ev.label}
                  href={ev.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-3.5 rounded bg-void/70 border border-lavender/15 hover:border-portal transition-colors group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sans text-sm font-semibold text-ivory group-hover:text-portal-electric transition-colors">
                      {ev.label}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-silver-dim group-hover:text-gold shrink-0" />
                  </div>
                  <span className="font-mono text-[10px] text-ether-muted block mt-0.5">
                    {ev.repoOrPr}
                  </span>
                  <p className="text-xs text-silver-muted font-light mt-1">{ev.detail}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
