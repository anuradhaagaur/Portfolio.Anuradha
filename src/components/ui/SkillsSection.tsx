import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Layers, Network } from 'lucide-react';
import { SKILL_CATEGORIES, TECHNICAL_SKILLS } from '../../data/skills';
import type { SkillCategoryId, TechnicalSkill } from '../../types/portfolio';

const NODE_POSITIONS: Record<string, { x: number; y: number }> = {
  typescript: { x: 140, y: 95 },
  javascript: { x: 255, y: 65 },
  python: { x: 115, y: 215 },
  'html-css': { x: 225, y: 175 },
  react: { x: 380, y: 95 },
  tailwind: { x: 495, y: 70 },
  threejs: { x: 355, y: 205 },
  'motion-viz': { x: 485, y: 185 },
  'supabase-sql': { x: 165, y: 325 },
  'express-prisma': { x: 295, y: 315 },
  'llm-inference': { x: 625, y: 115 },
  'in-browser-ml': { x: 645, y: 230 },
  mcda: { x: 545, y: 300 },
  'n8n-serpapi': { x: 425, y: 335 },
  'github-rest-actions': { x: 655, y: 345 },
  'vite-testing': { x: 255, y: 380 },
  'git-prs': { x: 490, y: 390 },
};

const TARGET_HUBS: { id: string; label: string; x: number; y: number }[] = [
  { id: 'suraag-ai', label: 'SURAAG AI', x: 380, y: 255 },
  { id: 'aavran-ai', label: 'AAVRAN AI', x: 230, y: 255 },
  { id: 'exercism', label: 'S&AI PRs', x: 120, y: 145 },
  { id: 'groq-lab', label: 'GROQ LAB', x: 615, y: 172 },
  { id: 'matrix-of-language', label: 'MATRIX LLM', x: 565, y: 245 },
  { id: 'travelmind-ai', label: 'TRAVELMIND', x: 430, y: 280 },
  { id: 'tokenverse', label: 'TOKENVERSE', x: 310, y: 140 },
];

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | SkillCategoryId>('all');
  const [activeSkill, setActiveSkill] = useState<TechnicalSkill>(TECHNICAL_SKILLS[0]);

  const visibleSkills = useMemo(
    () =>
      activeCategory === 'all'
        ? TECHNICAL_SKILLS
        : TECHNICAL_SKILLS.filter((s) => s.category === activeCategory),
    [activeCategory]
  );

  const activePos = NODE_POSITIONS[activeSkill.id] ?? { x: 380, y: 210 };
  const connectedHubs = TARGET_HUBS.filter((h) => activeSkill.linkedProjectIds.includes(h.id));

  return (
    <section id="skills" className="relative w-full px-6 py-28 md:px-14 border-t border-[#C8B89A]/15">
      <div className="max-w-7xl w-full mx-auto">
        <div className="mb-10">
          <span className="font-mono text-[11px] tracking-[0.3em] text-[#C8B89A] uppercase block mb-3">
            TECHNICAL CRAFT &amp; PRODUCTION TOOLING
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal text-[#F4F0E8] uppercase tracking-tight leading-[0.95]">
            CHAPTER 03 — <span className="italic text-[#C8B89A]">BEHIND THE SCENES</span>
          </h2>
          <p className="mt-4 max-w-2xl font-sans text-sm sm:text-base text-[#A5A19A] font-light">
            Hover or select any technology node to illuminate its applied production credits across repositories and open-source pull requests.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-3.5 py-1.5 rounded-sm font-mono text-[10px] tracking-wider border transition-colors ${
              activeCategory === 'all'
                ? 'border-[#C8B89A] bg-[#242321] text-[#F4F0E8]'
                : 'border-[#242321] bg-[#171615] text-[#A5A19A] hover:text-[#F4F0E8]'
            }`}
          >
            ALL CLUSTERS ({TECHNICAL_SKILLS.length})
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActiveCategory(cat.id);
                const first = TECHNICAL_SKILLS.find((s) => s.category === cat.id);
                if (first) setActiveSkill(first);
              }}
              className={`px-3.5 py-1.5 rounded-sm font-mono text-[10px] tracking-wider border transition-colors ${
                activeCategory === cat.id
                  ? 'border-[#C8B89A] bg-[#242321] text-[#C8B89A]'
                  : 'border-[#242321] bg-[#171615] text-[#A5A19A] hover:text-[#F4F0E8]'
              }`}
            >
              {cat.code}. {cat.label.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Interactive Cluster Graph */}
          <div className="lg:col-span-7 rounded-sm bg-[#171615] border border-[#C8B89A]/20 p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3 font-mono text-[10px]">
              <span className="tracking-widest text-[#A5A19A] uppercase">
                INTERACTIVE TECHNOLOGY CLUSTER
              </span>
              <span className="text-[#C8B89A]">{activeSkill.name.toUpperCase()}</span>
            </div>

            <div className="relative w-full overflow-hidden rounded-sm bg-[#101010] border border-[#242321]">
              <svg viewBox="0 0 760 430" className="w-full h-auto block">
                <circle
                  cx="380"
                  cy="215"
                  r="175"
                  fill="none"
                  stroke="#C8B89A"
                  strokeOpacity="0.1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="380"
                  cy="215"
                  r="95"
                  fill="none"
                  stroke="#A5A19A"
                  strokeOpacity="0.1"
                />

                {connectedHubs.map((hub) => (
                  <g key={hub.id}>
                    <motion.path
                      key={`${activeSkill.id}-${hub.id}`}
                      initial={{ opacity: 0.15 }}
                      animate={{ opacity: 0.9 }}
                      transition={{ duration: 0.35 }}
                      d={`M ${activePos.x} ${activePos.y} L ${hub.x} ${hub.y}`}
                      fill="none"
                      stroke="#C8B89A"
                      strokeWidth="1.5"
                      strokeDasharray="5 4"
                    />
                    <circle
                      cx={hub.x}
                      cy={hub.y}
                      r="18"
                      fill="#171615"
                      stroke="#C8B89A"
                      strokeWidth="1.2"
                    />
                    <text
                      x={hub.x}
                      y={hub.y + 3}
                      textAnchor="middle"
                      fill="#F4F0E8"
                      fontSize="7.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {hub.label}
                    </text>
                  </g>
                ))}

                {TECHNICAL_SKILLS.map((skill) => {
                  const pos = NODE_POSITIONS[skill.id];
                  if (!pos) return null;
                  const inFilter = visibleSkills.some((s) => s.id === skill.id);
                  const isActive = activeSkill.id === skill.id;
                  return (
                    <g
                      key={skill.id}
                      onMouseEnter={() => setActiveSkill(skill)}
                      onClick={() => setActiveSkill(skill)}
                      className="cursor-pointer"
                      style={{ opacity: inFilter ? 1 : 0.22 }}
                    >
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={isActive ? 16 : 10}
                        fill="#101010"
                        stroke={isActive ? '#F4F0E8' : '#C8B89A'}
                        strokeWidth={isActive ? 2.2 : 1.2}
                      />
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={isActive ? 4.5 : 2.5}
                        fill={isActive ? '#C8B89A' : '#A5A19A'}
                      />
                      <text
                        x={pos.x}
                        y={pos.y + (isActive ? 28 : 22)}
                        textAnchor="middle"
                        fill={isActive ? '#F4F0E8' : '#A5A19A'}
                        fontSize={isActive ? '10.5' : '9'}
                        fontWeight={isActive ? '600' : '400'}
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {skill.name.split(' (')[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {visibleSkills.map((skill) => (
                <button
                  key={skill.id}
                  type="button"
                  onMouseEnter={() => setActiveSkill(skill)}
                  onClick={() => setActiveSkill(skill)}
                  className={`px-2.5 py-1 rounded-sm font-mono text-[10px] border transition-colors ${
                    activeSkill.id === skill.id
                      ? 'border-[#C8B89A] bg-[#242321] text-[#F4F0E8]'
                      : 'border-[#242321] bg-[#101010] text-[#A5A19A] hover:text-[#F4F0E8]'
                  }`}
                >
                  {skill.name}
                </button>
              ))}
            </div>
          </div>

          {/* Evidence Credits Panel */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-sm bg-[#171615] border border-[#C8B89A]/25 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSkill.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Network className="w-4 h-4 text-[#C8B89A]" />
                  <span className="font-mono text-[10px] tracking-widest text-[#C8B89A] uppercase">
                    PRODUCTION CREDITS
                  </span>
                </div>

                <h3 className="font-serif text-3xl font-normal text-[#F4F0E8]">
                  {activeSkill.name}
                </h3>
                <span className="font-mono text-xs text-[#C8B89A] block mt-0.5 mb-4">
                  {activeSkill.categoryLabel}
                </span>

                <p className="text-sm text-[#A5A19A] font-light leading-relaxed mb-6">
                  {activeSkill.application}
                </p>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#A5A19A] uppercase">
                    <Layers className="w-3.5 h-3.5" />
                    <span>VERIFIED REPOSITORY &amp; PR EVIDENCE</span>
                  </div>

                  {activeSkill.evidence.map((ev) => (
                    <a
                      key={ev.url + ev.label}
                      href={ev.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-3.5 rounded-sm bg-[#101010] border border-[#242321] hover:border-[#C8B89A]/50 transition-colors group"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-sans text-sm font-medium text-[#F4F0E8] group-hover:text-[#C8B89A] transition-colors">
                          {ev.label}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#A5A19A] group-hover:text-[#C8B89A] shrink-0" />
                      </div>
                      <span className="font-mono text-[10px] text-[#C8B89A] block mt-0.5">
                        {ev.repoOrPr}
                      </span>
                      <p className="text-xs text-[#A5A19A] font-light mt-1">{ev.detail}</p>
                    </a>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
