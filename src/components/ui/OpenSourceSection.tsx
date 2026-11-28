import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  FileCode2,
  GitBranch,
  GitPullRequest,
  Terminal,
} from 'lucide-react';
import { OPEN_SOURCE_CONTRIBUTIONS, OPEN_SOURCE_ORG } from '../../data/openSource';
import type { OpenSourceContribution } from '../../types/portfolio';
import { Magnetic } from './Magnetic';

export const OpenSourceSection: React.FC = () => {
  const [selectedTask, setSelectedTask] = useState<OpenSourceContribution>(
    OPEN_SOURCE_CONTRIBUTIONS[0]
  );
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');

  const categories = [
    'ALL',
    ...Array.from(new Set(OPEN_SOURCE_CONTRIBUTIONS.map((c) => c.category))),
  ];

  const visible =
    categoryFilter === 'ALL'
      ? OPEN_SOURCE_CONTRIBUTIONS
      : OPEN_SOURCE_CONTRIBUTIONS.filter((c) => c.category === categoryFilter);

  return (
    <section id="opensource" className="relative w-full px-6 py-28 md:px-16">
      <div className="max-w-7xl w-full mx-auto">
        {/* Official Organization Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs tracking-[0.25em] text-gold">
                CHAMBER 05 // DEVELOPER ACTIVITY UNIVERSE
              </span>
              <div className="h-px w-20 bg-gold/40" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-ivory uppercase tracking-tight">
              {OPEN_SOURCE_ORG.repoTitle}
            </h2>
            <p className="mt-3 max-w-3xl font-sans text-sm sm:text-base text-ivory-muted font-light">
              Interactive contribution universe mapping all 10 verified pull requests submitted to{' '}
              <a
                href={OPEN_SOURCE_ORG.officialRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-portal-electric hover:underline font-medium"
              >
                S-AI-Projects/exercism-javascript
              </a>{' '}
              under student URN <span className="font-mono text-gold-light">{OPEN_SOURCE_ORG.studentUrn}</span>.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Magnetic>
              <a
                href={OPEN_SOURCE_ORG.officialRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-gold/50 bg-gold/10 hover:bg-gold hover:text-void font-mono text-xs tracking-wider text-gold-light transition-colors"
              >
                <GitPullRequest className="w-4 h-4" />
                <span>OFFICIAL REPO</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={OPEN_SOURCE_ORG.personalForkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-silver/30 bg-void-navy hover:border-ivory font-mono text-xs tracking-wider text-silver transition-colors"
              >
                <GitBranch className="w-4 h-4 text-ether-muted" />
                <span>PERSONAL FORK</span>
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Repository-to-PR Activity Constellation Map */}
        <div className="mb-8 p-5 rounded-sm arch-glass border border-portal/30 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-mono text-[10px] tracking-widest text-portal-electric uppercase">
              UPSTREAM REPO &rarr; FORK &rarr; 10 CONTRIBUTION NODES (CLICK TO EXPAND PR)
            </span>
            <span className="font-mono text-[10px] text-silver-dim">
              BRANCH PATTERN: {OPEN_SOURCE_ORG.branchConvention}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2">
            {OPEN_SOURCE_CONTRIBUTIONS.map((item) => {
              const active = selectedTask.taskId === item.taskId;
              return (
                <button
                  key={item.taskId}
                  type="button"
                  onClick={() => setSelectedTask(item)}
                  className={`p-2.5 rounded-sm border text-left transition-all ${
                    active
                      ? 'border-gold bg-gold/15 shadow-gold-sm scale-[1.03]'
                      : 'border-lavender/15 bg-void/70 hover:border-portal/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[10px] text-gold-light font-bold">
                      #{item.prNumber}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-ether-muted animate-pulse" />
                  </div>
                  <div className="font-mono text-[10px] text-ivory truncate mt-1">
                    {item.taskId}
                  </div>
                  <div className="font-sans text-[10px] text-silver-muted truncate">
                    {item.exercise}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-sm font-mono text-[10px] tracking-wider border transition-colors ${
                categoryFilter === cat
                  ? 'border-gold bg-gold/15 text-gold-light'
                  : 'border-lavender/15 bg-void/50 text-silver-muted hover:text-ivory'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Split Universe Log */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-2.5 max-h-[620px] overflow-y-auto pr-1">
            {visible.map((item) => {
              const active = selectedTask.taskId === item.taskId;
              return (
                <button
                  key={item.taskId}
                  type="button"
                  onClick={() => setSelectedTask(item)}
                  className={`w-full text-left p-4 rounded-sm border transition-all ${
                    active
                      ? 'border-portal bg-portal/15 shadow-portal-sm'
                      : 'border-lavender/15 bg-void-navy/70 hover:border-lavender/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-xs font-bold text-gold-light">
                      {item.taskId} · PR #{item.prNumber}
                    </span>
                    <span className="px-2 py-0.5 rounded font-mono text-[10px] bg-ether/15 text-ether-muted border border-ether/30">
                      {item.status}
                    </span>
                  </div>
                  <div className="font-serif text-base font-semibold text-ivory">
                    {item.exercise}
                  </div>
                  <div className="font-mono text-[10px] text-silver-dim mt-1 truncate">
                    {item.category} · {item.branch}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 rounded-sm arch-glass border border-portal/35">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTask.taskId}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-lavender/15">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <Terminal className="w-4 h-4 text-portal-electric" />
                      <span className="font-mono text-xs tracking-widest text-portal-electric">
                        {selectedTask.taskId} // {selectedTask.category.toUpperCase()}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ivory mt-1">
                      {selectedTask.exercise}
                    </h3>
                  </div>

                  <Magnetic>
                    <a
                      href={selectedTask.prUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-portal/60 bg-portal/15 hover:bg-portal hover:text-void font-mono text-xs text-portal-core transition-colors"
                    >
                      <GitPullRequest className="w-4 h-4" />
                      <span>OPEN PR #{selectedTask.prNumber}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </Magnetic>
                </div>

                <div className="mt-4 p-3 rounded bg-void/70 border border-lavender/10 font-mono text-xs text-silver">
                  <div className="text-silver-dim text-[10px] mb-1">OFFICIAL PULL REQUEST TITLE</div>
                  <div className="text-ivory">{selectedTask.prTitle}</div>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
                  <div className="p-3 rounded bg-void/60 border border-lavender/10">
                    <span className="text-[10px] text-silver-dim block">PR STATUS</span>
                    <span className="inline-flex items-center gap-1.5 text-ether-muted font-semibold mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {selectedTask.status} (Verified)
                    </span>
                  </div>
                  <div className="p-3 rounded bg-void/60 border border-lavender/10">
                    <span className="text-[10px] text-silver-dim block">BRANCH</span>
                    <span className="text-gold-light truncate block mt-0.5">
                      {selectedTask.branch}
                    </span>
                  </div>
                  <div className="p-3 rounded bg-void/60 border border-lavender/10">
                    <span className="text-[10px] text-silver-dim block">DIFF SCOPE</span>
                    <span className="text-ivory mt-0.5 block">
                      +{selectedTask.additions} lines · {selectedTask.changedFiles} files
                    </span>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-widest text-gold-light mb-1.5">
                      CODE MODIFICATIONS
                    </h4>
                    <p className="text-sm text-ivory-muted font-light leading-relaxed">
                      {selectedTask.summary}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-widest text-ether-muted mb-1.5">
                      TECHNICAL RATIONALE
                    </h4>
                    <p className="text-sm text-ivory-muted font-light leading-relaxed">
                      {selectedTask.rationale}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-widest text-silver-dim mb-2">
                      KEY FILES & CONCEPTS
                    </h4>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {selectedTask.filesModified.map((file) => (
                        <span
                          key={file}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-void/80 border border-lavender/15 font-mono text-[10px] text-silver"
                        >
                          <FileCode2 className="w-3 h-3 text-portal-electric" />
                          {file}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedTask.concepts.map((concept) => (
                        <span
                          key={concept}
                          className="px-2.5 py-0.5 rounded-full bg-portal/15 border border-portal/30 font-mono text-[10px] text-portal-core"
                        >
                          {concept}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
