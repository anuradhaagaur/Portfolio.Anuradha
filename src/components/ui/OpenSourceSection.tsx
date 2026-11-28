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
    <section id="opensource" className="relative w-full px-6 py-28 md:px-14 border-t border-[#C8B89A]/15">
      <div className="max-w-7xl w-full mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono text-[11px] tracking-[0.28em] text-[#C8B89A] uppercase block mb-2">
              ENGINEERING LOG // OPEN-SOURCE UNIVERSE
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-[#F4F0E8] uppercase tracking-tight">
              {OPEN_SOURCE_ORG.repoTitle}
            </h2>
            <p className="mt-3 max-w-3xl font-sans text-sm sm:text-base text-[#A5A19A] font-light">
              Interactive pull-request universe documenting all 10 verified submissions to{' '}
              <a
                href={OPEN_SOURCE_ORG.officialRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C8B89A] hover:underline font-medium"
              >
                S-AI-Projects/exercism-javascript
              </a>{' '}
              under student URN <span className="font-mono text-[#F4F0E8]">{OPEN_SOURCE_ORG.studentUrn}</span>.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Magnetic>
              <a
                href={OPEN_SOURCE_ORG.officialRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#F4F0E8] hover:bg-[#C8B89A] text-[#101010] font-mono text-xs tracking-wider font-medium transition-colors"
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
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-[#C8B89A]/30 bg-[#171615] hover:border-[#F4F0E8] font-mono text-xs tracking-wider text-[#F4F0E8] transition-colors"
              >
                <GitBranch className="w-4 h-4 text-[#C8B89A]" />
                <span>PERSONAL FORK</span>
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Contribution Nodes Strip */}
        <div className="mb-8 p-5 rounded-sm bg-[#171615] border border-[#C8B89A]/25">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-mono text-[10px] tracking-widest text-[#C8B89A] uppercase">
              CONTRIBUTION NODES (10 VERIFIED PULL REQUESTS)
            </span>
            <span className="font-mono text-[10px] text-[#A5A19A]">
              {OPEN_SOURCE_ORG.branchConvention}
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
                      ? 'border-[#C8B89A] bg-[#242321]'
                      : 'border-[#242321] bg-[#101010] hover:border-[#C8B89A]/45'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[10px] text-[#C8B89A] font-medium">
                      #{item.prNumber}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8B89A]" />
                  </div>
                  <div className="font-mono text-[10px] text-[#F4F0E8] truncate mt-1">
                    {item.taskId}
                  </div>
                  <div className="font-sans text-[10px] text-[#A5A19A] truncate">
                    {item.exercise}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-sm font-mono text-[10px] tracking-wider border transition-colors ${
                categoryFilter === cat
                  ? 'border-[#C8B89A] bg-[#242321] text-[#F4F0E8]'
                  : 'border-[#242321] bg-[#171615] text-[#A5A19A] hover:text-[#F4F0E8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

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
                      ? 'border-[#C8B89A] bg-[#242321]'
                      : 'border-[#242321] bg-[#171615] hover:border-[#C8B89A]/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-xs font-medium text-[#C8B89A]">
                      {item.taskId} · PR #{item.prNumber}
                    </span>
                    <span className="px-2 py-0.5 rounded-sm font-mono text-[10px] bg-[#101010] text-[#F4F0E8] border border-[#C8B89A]/25">
                      {item.status}
                    </span>
                  </div>
                  <div className="font-serif text-lg font-normal text-[#F4F0E8]">
                    {item.exercise}
                  </div>
                  <div className="font-mono text-[10px] text-[#A5A19A] mt-1 truncate">
                    {item.category} · {item.branch}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 rounded-sm bg-[#171615] border border-[#C8B89A]/25">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTask.taskId}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#242321]">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <Terminal className="w-4 h-4 text-[#C8B89A]" />
                      <span className="font-mono text-xs tracking-widest text-[#C8B89A]">
                        {selectedTask.taskId} // {selectedTask.category.toUpperCase()}
                      </span>
                    </div>
                    <h3 className="font-serif text-3xl font-normal text-[#F4F0E8] mt-1">
                      {selectedTask.exercise}
                    </h3>
                  </div>

                  <Magnetic>
                    <a
                      href={selectedTask.prUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#F4F0E8] hover:bg-[#C8B89A] text-[#101010] font-mono text-xs font-medium transition-colors"
                    >
                      <GitPullRequest className="w-4 h-4" />
                      <span>OPEN PR #{selectedTask.prNumber}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </Magnetic>
                </div>

                <div className="mt-4 p-3 rounded-sm bg-[#101010] border border-[#242321] font-mono text-xs">
                  <div className="text-[#A5A19A] text-[10px] mb-1">OFFICIAL PULL REQUEST TITLE</div>
                  <div className="text-[#F4F0E8]">{selectedTask.prTitle}</div>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
                  <div className="p-3 rounded-sm bg-[#101010] border border-[#242321]">
                    <span className="text-[10px] text-[#A5A19A] block">PR STATUS</span>
                    <span className="inline-flex items-center gap-1.5 text-[#C8B89A] font-medium mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {selectedTask.status}
                    </span>
                  </div>
                  <div className="p-3 rounded-sm bg-[#101010] border border-[#242321]">
                    <span className="text-[10px] text-[#A5A19A] block">BRANCH</span>
                    <span className="text-[#F4F0E8] truncate block mt-0.5">
                      {selectedTask.branch}
                    </span>
                  </div>
                  <div className="p-3 rounded-sm bg-[#101010] border border-[#242321]">
                    <span className="text-[10px] text-[#A5A19A] block">DIFF SCOPE</span>
                    <span className="text-[#F4F0E8] mt-0.5 block">
                      +{selectedTask.additions} lines · {selectedTask.changedFiles} files
                    </span>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#C8B89A] mb-1.5">
                      CODE MODIFICATIONS
                    </h4>
                    <p className="text-sm text-[#F4F0E8]/85 font-light leading-relaxed">
                      {selectedTask.summary}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#A5A19A] mb-1.5">
                      TECHNICAL RATIONALE
                    </h4>
                    <p className="text-sm text-[#A5A19A] font-light leading-relaxed">
                      {selectedTask.rationale}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#A5A19A] mb-2">
                      KEY FILES &amp; CONCEPTS
                    </h4>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {selectedTask.filesModified.map((file) => (
                        <span
                          key={file}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-[#101010] border border-[#242321] font-mono text-[10px] text-[#F4F0E8]"
                        >
                          <FileCode2 className="w-3 h-3 text-[#C8B89A]" />
                          {file}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedTask.concepts.map((concept) => (
                        <span
                          key={concept}
                          className="px-2.5 py-0.5 rounded-sm bg-[#242321] border border-[#C8B89A]/25 font-mono text-[10px] text-[#C8B89A]"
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
