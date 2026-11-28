import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Layers, Network, Sparkles } from 'lucide-react';
import { SKILL_CATEGORIES, TECHNICAL_SKILLS } from '../../data/skills';
import type { SkillCategoryId, TechnicalSkill } from '../../types/portfolio';

// Deterministic spatial coordinates for the interactive node universe (viewBox 0..760 x 0..420)
const NODE_POSITIONS: Record<string, { x: number; y: number; color: string }> = {
  typescript: { x: 140, y: 95, color: '#60a5fa' },
  javascript: { x: 255, y: 65, color: '#e5c76b' },
  python: { x: 115, y: 215, color: '#a855f7' },
  'html-css': { x: 225, y: 175, color: '#c084fc' },
  react: { x: 380, y: 95, color: '#60a5fa' },
  tailwind: { x: 495, y: 70, color: '#38bdf8' },
  threejs: { x: 355, y: 205, color: '#a855f7' },
  'motion-viz': { x: 485, y: 185, color: '#d4af37' },
  'supabase-sql': { x: 165, y: 325, color: '#34d399' },
  'express-prisma': { x: 295, y: 315, color: '#60a5fa' },
  'llm-inference': { x: 625, y: 115, color: '#a855f7' },
  'in-browser-ml': { x: 645, y: 230, color: '#f472b6' },
  mcda: { x: 545, y: 300, color: '#34d399' },
  'n8n-serpapi': { x: 425, y: 335, color: '#e5c76b' },
  'github-rest-actions': { x: 655, y: 345, color: '#60a5fa' },
  'vite-testing': { x: 255, y: 380, color: '#c084fc' },
  'git-prs': { x: 490, y: 390, color: '#d4af37' },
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

  const activePos = NODE_POSITIONS[activeSkill.id] ?? { x: 380, y: 210, color: '#a855f7' };

  const connectedHubs = TARGET_HUBS.filter((h) =>
    activeSkill.linkedProjectIds.includes(h.id)
  );

  return (
    <section id="skills" className="relative w-full px-6 py-28 md:px-16">
      <div className="max-w-7xl w-full mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs tracking-[0.25em] text-portal-electric">
                CHAMBER 06 // INTERCONNECTED SKILL CONSTELLATION
              </span>
              <div className="h-px w-20 bg-portal/50" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-ivory uppercase tracking-tight">
              TECHNICAL{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-portal-electric via-ether-muted to-gold">
                ARSENAL
              </span>
            </h2>
            <p className="mt-3 max-w-2xl font-sans text-sm sm:text-base text-ivory-muted font-light">
              Hover or select any floating node to trace animated connections between technologies, repositories, and verified pull requests—without fabricated percentages or progress bars.
            </p>
          </div>
        </div>

        {/* Category Filter Strip */}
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
            ALL NODES ({TECHNICAL_SKILLS.length})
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left: Interactive Floating Node Universe */}
          <div className="lg:col-span-7 rounded-sm arch-glass border border-portal/25 p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-silver-dim">
                <Sparkles className="w-3.5 h-3.5 text-gold" />
                <span>HOVER OR CLICK NODE TO TRACE APPLIED CODE</span>
              </div>
              <span className="font-mono text-[10px] text-portal-electric">
                ACTIVE: {activeSkill.name.toUpperCase()}
              </span>
            </div>

            <div className="relative w-full overflow-hidden rounded bg-[#04050a] border border-lavender/10">
              <svg viewBox="0 0 760 430" className="w-full h-auto block">
                <defs>
                  <radialGradient id="skillHalo" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor={activePos.color} stopOpacity="0.35" />
                    <stop offset="100%" stopColor={activePos.color} stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Background Orbital Rings */}
                <circle
                  cx="380"
                  cy="215"
                  r="175"
                  fill="none"
                  stroke="#9d93b8"
                  strokeOpacity="0.08"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="380"
                  cy="215"
                  r="95"
                  fill="none"
                  stroke="#a855f7"
                  strokeOpacity="0.1"
                />

                {/* Active Halo */}
                <circle cx={activePos.x} cy={activePos.y} r="62" fill="url(#skillHalo)" />

                {/* Animated Energy Connections to Linked Projects */}
                {connectedHubs.map((hub) => (
                  <g key={hub.id}>
                    <motion.path
                      key={`${activeSkill.id}-${hub.id}`}
                      initial={{ opacity: 0.15 }}
                      animate={{ opacity: 0.9 }}
                      transition={{ duration: 0.35 }}
                      d={`M ${activePos.x} ${activePos.y} L ${hub.x} ${hub.y}`}
                      fill="none"
                      stroke={activePos.color}
                      strokeWidth="1.8"
                      strokeDasharray="5 4"
                    />
                    <circle cx={hub.x} cy={hub.y} r="18" fill="#090d1a" stroke="#d4af37" strokeWidth="1.2" />
                    <text
                      x={hub.x}
                      y={hub.y + 3}
                      textAnchor="middle"
                      fill="#e5c76b"
                      fontSize="7.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {hub.label}
                    </text>
                  </g>
                ))}

                {/* Skill Nodes */}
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
                        r={isActive ? 17 : 11}
                        fill="#080c17"
                        stroke={isActive ? '#fbf8f3' : pos.color}
                        strokeWidth={isActive ? 2.4 : 1.5}
                      />
                      <circle cx={pos.x} cy={pos.y} r={isActive ? 5 : 3} fill={pos.color} />
                      <text
                        x={pos.x}
                        y={pos.y + (isActive ? 29 : 22)}
                        textAnchor="middle"
                        fill={isActive ? '#fbf8f3' : '#cbd5e1'}
                        fontSize={isActive ? '10.5' : '9'}
                        fontWeight={isActive ? '700' : '400'}
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {skill.name.split(' (')[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Accessible Quick-Select Pills for Mobile & Keyboard Navigation */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {visibleSkills.map((skill) => (
                <button
                  key={skill.id}
                  type="button"
                  onMouseEnter={() => setActiveSkill(skill)}
                  onClick={() => setActiveSkill(skill)}
                  className={`px-2.5 py-1 rounded font-mono text-[10px] border transition-colors ${
                    activeSkill.id === skill.id
                      ? 'border-gold bg-gold/15 text-gold-light'
                      : 'border-lavender/15 bg-void/50 text-silver-muted hover:text-ivory'
                  }`}
                >
                  {skill.name}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Live Evidence HUD */}
          <div className="lg:col-span-5 p-6 sm:p-7 rounded-sm arch-glass border border-gold/30 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSkill.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Network className="w-4 h-4 text-gold" />
                  <span className="font-mono text-[11px] tracking-widest text-gold-light uppercase">
                    APPLIED PROOF HUD
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ivory">
                  {activeSkill.name}
                </h3>
                <span className="font-mono text-xs text-portal-electric block mt-0.5 mb-4">
                  Category: {activeSkill.categoryLabel}
                </span>

                <p className="text-sm text-ivory-muted font-light leading-relaxed mb-6">
                  {activeSkill.application}
                </p>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-silver-dim uppercase">
                    <Layers className="w-3.5 h-3.5" />
                    <span>VERIFIED REPOSITORY & PR LINKS</span>
                  </div>

                  {activeSkill.evidence.map((ev) => (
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
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
