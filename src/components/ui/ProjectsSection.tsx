import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Film, Github } from 'lucide-react';
import { CURATED_PROJECTS } from '../../data/curatedProjects';
import type { CuratedProject } from '../../types/portfolio';
import { TiltFrame } from './TiltFrame';
import { Magnetic } from './Magnetic';

interface ProjectsSectionProps {
  onSelectProject: (project: CuratedProject) => void;
}

const PosterArtwork: React.FC<{ project: CuratedProject }> = ({ project }) => {
  if (project.evidenceImage) {
    return (
      <div className="relative w-full h-full min-h-[260px] bg-[#101010] flex items-center justify-center p-4 overflow-hidden">
        <img
          src={project.evidenceImage}
          alt={project.evidenceCaption || project.title}
          loading="lazy"
          className="max-h-64 w-auto object-contain rounded-sm transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute top-3 left-3 font-mono text-[9px] tracking-[0.24em] text-[#C8B89A] bg-[#101010]/85 px-2.5 py-1 border border-[#C8B89A]/25 uppercase">
          PRODUCTION STILL · {project.chamberNumber}
        </span>
      </div>
    );
  }

  if (project.visualKind === 'packaging-matrix') {
    return (
      <div className="relative w-full h-full min-h-[260px] bg-[#151413] flex items-center justify-center p-6 overflow-hidden">
        <svg viewBox="0 0 360 220" className="w-full max-w-[320px] opacity-90">
          <polygon
            points="180,20 265,68 265,152 180,200 95,152 95,68"
            fill="none"
            stroke="#C8B89A"
            strokeWidth="1.2"
          />
          <polygon
            points="180,46 240,80 240,140 180,174 120,140 120,80"
            fill="none"
            stroke="#A5A19A"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <circle cx="180" cy="110" r="24" fill="none" stroke="#F4F0E8" strokeWidth="1" />
          <text
            x="180"
            y="114"
            textAnchor="middle"
            fill="#F4F0E8"
            fontSize="9"
            fontFamily="JetBrains Mono, monospace"
          >
            OTR · WVTR
          </text>
        </svg>
        <span className="absolute bottom-3 left-4 font-mono text-[9px] tracking-[0.24em] text-[#A5A19A] uppercase">
          13+ POLYMER DECISION ENGINE · PACKWISE-AI
        </span>
      </div>
    );
  }

  if (project.visualKind === 'ev-confidence') {
    return (
      <div className="relative w-full h-full min-h-[260px] bg-[#141312] flex items-center justify-center p-6 overflow-hidden">
        <svg viewBox="0 0 360 220" className="w-full max-w-[320px] opacity-90">
          <circle cx="180" cy="110" r="76" fill="none" stroke="#C8B89A" strokeOpacity="0.45" strokeDasharray="6 5" />
          <circle cx="180" cy="110" r="52" fill="none" stroke="#F4F0E8" strokeOpacity="0.3" />
          <path d="M186 68 L156 114 H180 L174 152 L204 106 H180 Z" fill="none" stroke="#C8B89A" strokeWidth="1.6" />
        </svg>
        <span className="absolute bottom-3 left-4 font-mono text-[9px] tracking-[0.24em] text-[#A5A19A] uppercase">
          CONFIDENCE-WEIGHTED TELEMETRY CONCEPT
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[260px] bg-[#151413] flex items-center justify-center p-6 overflow-hidden">
      <svg viewBox="0 0 360 220" className="w-full max-w-[320px] opacity-90">
        <rect x="65" y="45" width="230" height="130" fill="none" stroke="#C8B89A" strokeOpacity="0.45" />
        <rect x="95" y="65" width="170" height="90" fill="none" stroke="#A5A19A" strokeDasharray="4 4" />
        <circle cx="180" cy="110" r="22" fill="none" stroke="#F4F0E8" strokeWidth="1.2" />
      </svg>
      <span className="absolute bottom-3 left-4 font-mono text-[9px] tracking-[0.24em] text-[#A5A19A] uppercase">
        VISION-TO-SKU PIPELINE CONCEPT
      </span>
    </div>
  );
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'DEPLOYED' | 'CONCEPT'>('ALL');
  const [activeId, setActiveId] = useState<string>(CURATED_PROJECTS[0].id);

  const filtered = CURATED_PROJECTS.filter((p) => {
    if (statusFilter === 'DEPLOYED') return p.status !== 'Concept Prototype';
    if (statusFilter === 'CONCEPT') return p.status === 'Concept Prototype';
    return true;
  });

  return (
    <section id="projects" className="relative min-h-screen w-full px-6 py-28 md:px-14">
      <div className="max-w-7xl w-full mx-auto">
        {/* Chapter Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-[11px] tracking-[0.3em] text-[#C8B89A] uppercase block mb-3">
              CINEMATIC PRODUCTIONS ARCHIVE
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal text-[#F4F0E8] uppercase tracking-tight leading-[0.95]">
              CHAPTER 02 —{' '}
              <span className="italic text-[#C8B89A]">FEATURED PRODUCTIONS</span>
            </h2>
            <p className="mt-4 max-w-2xl font-sans text-sm sm:text-base text-[#A5A19A] font-light">
              Each project is staged like a distinct film inside the same universe—complete with problem framing, system architecture, verified links, and individual contributions.
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-[#171615] border border-[#C8B89A]/20 self-start">
            {(['ALL', 'DEPLOYED', 'CONCEPT'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`px-3.5 py-1.5 rounded-full font-mono text-[10px] tracking-widest uppercase transition-colors ${
                  statusFilter === tab
                    ? 'bg-[#F4F0E8] text-[#101010] font-medium'
                    : 'text-[#A5A19A] hover:text-[#F4F0E8]'
                }`}
              >
                {tab === 'ALL' ? 'ALL REELS (06)' : tab === 'DEPLOYED' ? 'SHIPPED / FEATURED' : 'CONCEPTS'}
              </button>
            ))}
          </div>
        </div>

        {/* Film Reel Quick-Switcher */}
        <div className="mb-12 flex flex-wrap items-center gap-2 border-y border-[#C8B89A]/15 py-3">
          <span className="font-mono text-[10px] tracking-[0.22em] text-[#A5A19A] mr-2">
            REEL INDEX:
          </span>
          {CURATED_PROJECTS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setActiveId(p.id);
                onSelectProject(p);
              }}
              className={`px-3 py-1 rounded-sm font-mono text-[10px] tracking-wider transition-colors ${
                activeId === p.id
                  ? 'bg-[#242321] text-[#C8B89A] border border-[#C8B89A]/40'
                  : 'text-[#A5A19A] hover:text-[#F4F0E8]'
              }`}
            >
              {p.chamberNumber} &mdash; {p.title.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Movie-Poster Diptych Productions */}
        <div className="space-y-12">
          {filtered.map((project, idx) => {
            const reverseOrder = idx % 2 === 1;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.7 }}
                onMouseEnter={() => setActiveId(project.id)}
              >
                <TiltFrame maxTilt={2.5} glowColor="rgba(200, 184, 154, 0.12)">
                  <article className="group rounded-sm bg-[#171615]/95 border border-[#C8B89A]/20 hover:border-[#C8B89A]/50 transition-colors overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-cinema-frame">
                    {/* Visual Poster Pane */}
                    <div
                      className={`lg:col-span-5 border-b lg:border-b-0 ${
                        reverseOrder
                          ? 'lg:order-2 lg:border-l border-[#C8B89A]/15'
                          : 'lg:order-1 lg:border-r border-[#C8B89A]/15'
                      }`}
                    >
                      <PosterArtwork project={project} />
                    </div>

                    {/* Editorial Billing & Synopsis Pane */}
                    <div
                      className={`lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between ${
                        reverseOrder ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.25em] text-[#C8B89A] uppercase">
                            <span>{project.chamberNumber}</span>
                            <span>//</span>
                            <span>{project.category}</span>
                          </div>
                          <span className="px-2.5 py-0.5 rounded-sm bg-[#242321] border border-[#C8B89A]/25 font-mono text-[10px] text-[#F4F0E8]">
                            {project.status}
                          </span>
                        </div>

                        <h3 className="font-serif text-3xl sm:text-5xl font-normal text-[#F4F0E8] tracking-tight uppercase">
                          {project.title}
                        </h3>
                        <p className="font-serif italic text-base sm:text-lg text-[#C8B89A] mt-1 mb-4">
                          {project.subtitle}
                        </p>

                        <p className="font-sans text-sm sm:text-base text-[#A5A19A] font-light leading-relaxed mb-4">
                          {project.solution}
                        </p>

                        <p className="font-sans text-xs sm:text-sm text-[#F4F0E8]/80 font-light leading-relaxed p-3.5 rounded-sm bg-[#101010]/70 border-l-2 border-[#C8B89A] mb-5">
                          <strong className="font-mono text-[10px] uppercase tracking-wider text-[#C8B89A] mr-2">
                            CONTRIBUTION:
                          </strong>
                          {project.individualContribution}
                        </p>
                      </div>

                      <div>
                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {project.techStack.slice(0, 6).map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 rounded-sm bg-[#242321]/80 border border-[#C8B89A]/15 font-mono text-[10px] text-[#F4F0E8]/85"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#C8B89A]/15">
                          <Magnetic>
                            <button
                              type="button"
                              onClick={() => onSelectProject(project)}
                              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#F4F0E8] hover:text-[#C8B89A] uppercase transition-colors"
                            >
                              <Film className="w-4 h-4 text-[#C8B89A]" />
                              <span>VIEW PRODUCTION DOSSIER</span>
                              <ArrowUpRight className="w-4 h-4" />
                            </button>
                          </Magnetic>

                          <div className="flex items-center gap-4">
                            {project.repoUrl && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A5A19A] hover:text-[#F4F0E8] transition-colors"
                              >
                                <Github className="w-4 h-4" />
                                <span>GITHUB</span>
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#C8B89A] hover:text-[#F4F0E8] transition-colors"
                              >
                                <ExternalLink className="w-4 h-4" />
                                <span>LIVE DEMO</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </TiltFrame>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
