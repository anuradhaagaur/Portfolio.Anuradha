import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Layers } from 'lucide-react';
import { CURATED_PROJECTS } from '../../data/curatedProjects';
import type { CuratedProject } from '../../types/portfolio';
import { TiltFrame } from './TiltFrame';
import { Magnetic } from './Magnetic';

interface ProjectsSectionProps {
  onSelectProject: (project: CuratedProject) => void;
}

const PortalEmblem: React.FC<{ kind: CuratedProject['visualKind']; accent: string }> = ({
  kind,
  accent,
}) => {
  if (kind === 'network-graph') {
    return (
      <svg viewBox="0 0 64 64" className="w-10 h-10 opacity-85">
        <circle cx="16" cy="20" r="4" fill={accent} />
        <circle cx="48" cy="18" r="4" fill="#60a5fa" />
        <circle cx="32" cy="46" r="5" fill="#d4af37" />
        <line x1="16" y1="20" x2="48" y2="18" stroke={accent} strokeWidth="1.2" />
        <line x1="16" y1="20" x2="32" y2="46" stroke="#60a5fa" strokeWidth="1.2" />
        <line x1="48" y1="18" x2="32" y2="46" stroke="#d4af37" strokeWidth="1.2" />
      </svg>
    );
  }
  if (kind === 'packaging-matrix') {
    return (
      <svg viewBox="0 0 64 64" className="w-10 h-10 opacity-85">
        <polygon points="32,8 54,20 54,44 32,56 10,44 10,20" fill="none" stroke={accent} strokeWidth="1.5" />
        <polygon points="32,18 44,25 44,39 32,46 20,39 20,25" fill="none" stroke="#34d399" strokeWidth="1.2" />
      </svg>
    );
  }
  if (kind === 'ev-confidence') {
    return (
      <svg viewBox="0 0 64 64" className="w-10 h-10 opacity-85">
        <circle cx="32" cy="32" r="22" fill="none" stroke={accent} strokeWidth="1.5" strokeDasharray="5 4" />
        <path d="M34 16 L22 34 H32 L30 48 L42 30 H32 Z" fill="none" stroke={accent} strokeWidth="1.6" />
      </svg>
    );
  }
  if (kind === 'vision-catalogue') {
    return (
      <svg viewBox="0 0 64 64" className="w-10 h-10 opacity-85">
        <rect x="12" y="14" width="40" height="36" rx="4" fill="none" stroke={accent} strokeWidth="1.4" />
        <circle cx="32" cy="32" r="9" fill="none" stroke="#f472b6" strokeWidth="1.4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="w-10 h-10 opacity-85">
      <circle cx="16" cy="32" r="6" fill="none" stroke={accent} strokeWidth="1.5" />
      <circle cx="48" cy="18" r="6" fill="none" stroke="#a855f7" strokeWidth="1.5" />
      <circle cx="48" cy="46" r="6" fill="none" stroke="#d4af37" strokeWidth="1.5" />
      <path d="M22 32 H34 L42 18 M34 32 L42 46" fill="none" stroke={accent} strokeWidth="1.4" />
    </svg>
  );
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'DEPLOYED' | 'CONCEPT'>('ALL');
  const [focusedWorldId, setFocusedWorldId] = useState<string>(CURATED_PROJECTS[0].id);

  const filtered = CURATED_PROJECTS.filter((p) => {
    if (statusFilter === 'DEPLOYED') return p.status !== 'Concept Prototype';
    if (statusFilter === 'CONCEPT') return p.status === 'Concept Prototype';
    return true;
  });

  const focusedProject =
    CURATED_PROJECTS.find((p) => p.id === focusedWorldId) ?? CURATED_PROJECTS[0];

  return (
    <section id="projects" className="relative min-h-screen w-full px-6 py-28 md:px-16">
      <div className="max-w-7xl w-full mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs tracking-[0.25em] text-portal-electric">
                CHAMBER 03 // LAYER 1 · FLOATING PROJECT WORLDS
              </span>
              <div className="h-px w-20 bg-portal/50" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-ivory uppercase tracking-tight">
              ARCHITECTURAL{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-ivory via-portal-electric to-gold">
                WORLDS
              </span>
            </h2>
            <p className="mt-3 max-w-2xl font-sans text-sm sm:text-base text-ivory-muted font-light">
              Each flagship project inhabits its own spatial environment with distinct geometry and lighting. Hover to transform perspective or step into any portal for the full technical dossier.
            </p>
          </div>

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
                {tab === 'ALL'
                  ? 'ALL WORLDS (06)'
                  : tab === 'DEPLOYED'
                    ? 'IMPLEMENTED / RECOGNIZED'
                    : 'CONCEPTS'}
              </button>
            ))}
          </div>
        </div>

        {/* Camera-Like World Selector Strip */}
        <div className="mb-10 p-3 rounded-sm arch-glass border border-lavender/15 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] tracking-widest text-silver-dim px-2">
              PORTAL CAMERA LOCK:
            </span>
            {CURATED_PROJECTS.map((p) => {
              const active = p.id === focusedProject.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setFocusedWorldId(p.id);
                    onSelectProject(p);
                  }}
                  className={`px-3 py-1 rounded-sm font-mono text-[10px] tracking-wider border transition-all ${
                    active
                      ? 'text-ivory bg-portal/20 border-portal'
                      : 'text-silver-muted border-lavender/15 hover:text-ivory'
                  }`}
                >
                  {p.chamberNumber} · {p.title.split(' ')[0]}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[10px] text-gold-light hidden sm:inline">
            ACTIVE COORDINATE: PORTAL {focusedProject.chamberNumber}
          </span>
        </div>

        {/* Asymmetric Floating Portal Worlds */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {filtered.map((project, idx) => {
            const isHeroSpan = idx < 2;
            const colClass = isHeroSpan ? 'lg:col-span-6' : 'lg:col-span-4';
            const staggerOffset = idx % 2 === 1 ? 'lg:translate-y-6' : '';

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: idx * 0.06 }}
                className={`${colClass} ${staggerOffset}`}
                onMouseEnter={() => setFocusedWorldId(project.id)}
              >
                <TiltFrame
                  maxTilt={5.5}
                  glowColor={`${project.accentHex}33`}
                  className="h-full rounded-sm"
                >
                  <article
                    style={{
                      borderColor:
                        focusedWorldId === project.id
                          ? `${project.accentHex}88`
                          : 'rgba(157, 147, 184, 0.18)',
                    }}
                    className="h-full group relative rounded-sm arch-glass p-6 sm:p-7 flex flex-col justify-between overflow-hidden border transition-all duration-300"
                  >
                    {/* Distinct World Ambient Glow */}
                    <div
                      className="absolute -top-16 -right-16 w-52 h-52 rounded-full blur-3xl opacity-20 group-hover:opacity-45 transition-opacity duration-500 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle, ${project.accentHex}, ${project.secondaryHex})`,
                      }}
                    />

                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3">
                          <PortalEmblem kind={project.visualKind} accent={project.accentHex} />
                          <div>
                            <span
                              className="font-mono text-[11px] tracking-[0.2em] block"
                              style={{ color: project.accentHex }}
                            >
                              WORLD {project.chamberNumber}
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-silver-dim">
                              {project.category}
                            </span>
                          </div>
                        </div>

                        <span
                          className={`px-2.5 py-0.5 rounded font-mono text-[10px] border shrink-0 ${
                            project.status === 'Concept Prototype'
                              ? 'border-silver/25 bg-void/60 text-silver-muted'
                              : 'border-gold/40 bg-gold/10 text-gold-light'
                          }`}
                        >
                          {project.status}
                        </span>
                      </div>

                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ivory tracking-tight group-hover:translate-x-1 transition-transform">
                        {project.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-ether-muted mt-1 mb-4">
                        {project.subtitle}
                      </p>

                      {project.evidenceImage && (
                        <div
                          onClick={() => onSelectProject(project)}
                          className="mb-4 rounded-sm overflow-hidden border border-gold/25 bg-void/80 cursor-pointer group/img"
                        >
                          <img
                            src={project.evidenceImage}
                            alt={project.evidenceCaption || project.title}
                            loading="lazy"
                            className="w-full h-36 object-cover opacity-90 group-hover/img:opacity-100 group-hover/img:scale-[1.03] transition-all duration-500"
                          />
                        </div>
                      )}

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
                        {project.techStack.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded bg-void/70 border border-lavender/15 font-mono text-[10px] text-silver"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-lavender/15">
                        <Magnetic>
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-portal-electric hover:text-gold transition-colors"
                          >
                            <Layers className="w-3.5 h-3.5" />
                            <span>ENTER WORLD</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </Magnetic>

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
