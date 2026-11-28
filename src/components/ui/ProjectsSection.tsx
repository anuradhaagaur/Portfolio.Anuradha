import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Layers } from 'lucide-react';
import { CURATED_PROJECTS } from '../../data/curatedProjects';
import type { CuratedProject } from '../../types/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: CuratedProject) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'DEPLOYED' | 'CONCEPT'>('ALL');

  const filtered = CURATED_PROJECTS.filter((p) => {
    if (statusFilter === 'DEPLOYED') return p.status !== 'Concept Prototype';
    if (statusFilter === 'CONCEPT') return p.status === 'Concept Prototype';
    return true;
  });

  return (
    <section
      id="projects"
      className="relative min-h-screen w-full px-6 py-28 md:px-16"
    >
      <div className="max-w-7xl w-full mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs tracking-[0.25em] text-portal-electric">
                CHAMBER 03 // LAYER 1 · CURATED PROJECT PORTALS
              </span>
              <div className="h-px w-20 bg-portal/50" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-ivory uppercase tracking-tight">
              ARCHITECTURAL{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-ivory via-portal-electric to-gold">
                SYSTEMS
              </span>
            </h2>
            <p className="mt-3 max-w-2xl font-sans text-sm sm:text-base text-ivory-muted font-light">
              Curated editorial documentation of flagship builds and architectural prototypes. Select any suspended portal to enter its full technical chamber.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="inline-flex items-center gap-1.5 p-1 rounded-full arch-glass self-start">
            {(['ALL', 'DEPLOYED', 'CONCEPT'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`px-3.5 py-1.5 rounded-full font-mono text-[10px] tracking-widest transition-colors ${
                  statusFilter === tab
                    ? 'bg-portal text-void font-semibold'
                    : 'text-silver-muted hover:text-ivory'
                }`}
              >
                {tab === 'ALL' ? 'ALL PORTALS (05)' : tab === 'DEPLOYED' ? 'IMPLEMENTED / SHOWCASE' : 'CONCEPTS'}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Floating Portal Chambers */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {filtered.map((project, idx) => {
            const isHeroSpan = idx < 2;
            const colClass = isHeroSpan ? 'lg:col-span-6' : 'lg:col-span-4';
            const staggerOffset = idx % 2 === 1 ? 'lg:translate-y-4' : '';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className={`${colClass} ${staggerOffset} group relative rounded-sm arch-glass arch-glass-hover p-6 sm:p-7 flex flex-col justify-between overflow-hidden`}
              >
                {/* Portal Halo Accent */}
                <div
                  className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none"
                  style={{ backgroundColor: project.accentHex }}
                />

                <div>
                  {/* Portal Telemetry Row */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-[11px] tracking-[0.2em] text-portal-electric">
                      PORTAL {project.chamberNumber}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded font-mono text-[10px] border ${
                        project.status === 'Concept Prototype'
                          ? 'border-silver/25 bg-void/60 text-silver-muted'
                          : 'border-gold/40 bg-gold/10 text-gold-light'
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <span className="font-mono text-[10px] uppercase tracking-wider text-silver-dim block mb-1">
                    {project.category}
                  </span>

                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ivory tracking-tight group-hover:text-portal-core transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-ether-muted mt-1 mb-4">
                    {project.subtitle}
                  </p>

                  <p className="font-sans text-sm text-ivory-muted font-light leading-relaxed mb-4">
                    {project.solution}
                  </p>

                  <div className="p-3 rounded bg-void/60 border border-lavender/10 mb-5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-gold-light block mb-1">
                      CONTRIBUTION & ROLE
                    </span>
                    <p className="text-xs text-silver-muted font-light leading-relaxed line-clamp-3">
                      {project.individualContribution}
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.techStack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-void/70 border border-lavender/15 font-mono text-[10px] text-silver"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-lavender/15">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      data-magnetic
                      className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-portal-electric hover:text-gold transition-colors"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>ENTER PROJECT CHAMBER</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-3">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="text-silver-muted hover:text-ivory transition-colors"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live deployment`}
                          className="text-silver-muted hover:text-gold transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
