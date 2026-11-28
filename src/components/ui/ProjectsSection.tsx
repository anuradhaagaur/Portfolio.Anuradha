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

const PosterArtwork: React.FC<{ project: CuratedProject; onOpen: () => void }> = ({
  project,
  onOpen,
}) => {
  return (
    <div
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      className="relative w-full h-full min-h-[280px] bg-[#060913] overflow-hidden cursor-pointer group/poster"
    >
      <img
        src={project.posterImage}
        alt={`${project.title} — ${project.category} concept poster`}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 group-hover/poster:scale-[1.04]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#060913]/85 via-transparent to-[#060913]/30 pointer-events-none"
      />
      <span className="absolute top-3.5 left-3.5 font-mono text-[9px] tracking-[0.24em] text-[#C8B89A] bg-[#060913]/85 px-2.5 py-1 border border-[#C8B89A]/30 uppercase">
        PRODUCTION {project.chamberNumber}
      </span>
      <span className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between font-mono text-[9px] tracking-[0.22em] text-[#F4F0E8]/90 uppercase">
        <span>{project.category}</span>
        <span className="text-[#C8B89A]">OPEN DOSSIER &rarr;</span>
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
              Each project is staged like a distinct film inside Anuradha Gaur&apos;s universe—complete with visual art direction, problem framing, system architecture, verified links, and individual contributions.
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
                <TiltFrame maxTilt={2.5} glowColor="rgba(125, 211, 252, 0.14)">
                  <article
                    data-cursor="project"
                    className="group rounded-sm arch-glass border border-[#C8B89A]/20 hover:border-[#C8B89A]/50 transition-colors overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-cinema-frame"
                  >
                    <div
                      className={`lg:col-span-5 border-b lg:border-b-0 ${
                        reverseOrder
                          ? 'lg:order-2 lg:border-l border-[#C8B89A]/15'
                          : 'lg:order-1 lg:border-r border-[#C8B89A]/15'
                      }`}
                    >
                      <PosterArtwork project={project} onOpen={() => onSelectProject(project)} />
                    </div>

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

                        <p className="font-sans text-xs sm:text-sm text-[#F4F0E8]/80 font-light leading-relaxed p-3.5 rounded-sm bg-[#060913]/70 border-l-2 border-[#C8B89A] mb-5">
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
