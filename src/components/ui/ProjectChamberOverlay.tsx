import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, Cpu, ExternalLink, Github, Layers, ShieldAlert, UserCheck, X } from 'lucide-react';
import type { CuratedProject } from '../../types/portfolio';
import { ProjectVisual } from './ProjectVisuals';

interface ProjectChamberOverlayProps {
  project: CuratedProject | null;
  onClose: () => void;
}

export const ProjectChamberOverlay: React.FC<ProjectChamberOverlayProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="chamber-project-title"
      onClick={onClose}
      className="fixed inset-0 z-[80] bg-void-deep/90 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6 md:p-10"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-sm border border-portal/40 bg-[#080b14] p-6 sm:p-10 shadow-portal-flare"
      >
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-lavender/15">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="font-mono text-xs tracking-[0.22em] text-portal-electric">
                PORTAL {project.chamberNumber} // {project.category.toUpperCase()}
              </span>
              <span className="px-2.5 py-0.5 rounded font-mono text-[10px] tracking-wider border border-gold/40 bg-gold/10 text-gold-light">
                {project.status}
              </span>
            </div>
            <h2
              id="chamber-project-title"
              className="font-serif text-3xl sm:text-5xl font-bold text-ivory uppercase tracking-tight"
            >
              {project.title}
            </h2>
            <p className="font-sans text-sm sm:text-base text-silver-muted mt-1">
              {project.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Exit Project Chamber"
            className="p-2.5 rounded-full border border-lavender/25 bg-void-navy text-silver hover:text-ivory hover:border-gold transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Truthful Implementation Status Callout */}
        <div className="mt-6 p-4 rounded-sm border border-portal/30 bg-portal/10 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-portal-electric shrink-0 mt-0.5" />
          <p className="font-sans text-xs sm:text-sm text-ivory-warm/90 leading-relaxed">
            <strong className="font-mono text-xs uppercase text-portal-core mr-2">
              Verified Scope:
            </strong>
            {project.statusNote}
          </p>
        </div>

        {/* Domain Interactive Visualization */}
        <div className="mt-6">
          <ProjectVisual kind={project.visualKind} scoringNote={project.scoringNote} />
        </div>

        {/* Problem & Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-7 pb-7 border-b border-lavender/15">
          <div className="p-5 rounded-sm bg-void/60 border border-lavender/15">
            <span className="font-mono text-[10px] tracking-widest text-silver-dim uppercase block mb-2">
              PROBLEM STATEMENT
            </span>
            <p className="text-sm text-ivory-muted font-light leading-relaxed">
              {project.problem}
            </p>
          </div>
          <div className="p-5 rounded-sm bg-void/60 border border-lavender/15">
            <span className="font-mono text-[10px] tracking-widest text-ether-muted uppercase block mb-2">
              SOLUTION OVERVIEW
            </span>
            <p className="text-sm text-ivory-muted font-light leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* System Architecture & Individual Contribution */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-7">
          <div className="lg:col-span-7 p-5 rounded-sm bg-void/60 border border-lavender/15">
            <div className="flex items-center gap-2 mb-3">
              <Layers className="w-4 h-4 text-portal-electric" />
              <span className="font-mono text-xs tracking-widest text-ivory uppercase font-semibold">
                SYSTEM ARCHITECTURE
              </span>
            </div>
            <ul className="space-y-2.5 text-sm text-ivory-muted font-light">
              {project.architecture.map((layer, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-gold mt-0.5">0{idx + 1}</span>
                  <span>{layer}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="p-5 rounded-sm bg-void/60 border border-gold/25">
              <div className="flex items-center gap-2 mb-2.5">
                <UserCheck className="w-4 h-4 text-gold" />
                <span className="font-mono text-xs tracking-widest text-gold-light uppercase font-semibold">
                  MY INDIVIDUAL CONTRIBUTION
                </span>
              </div>
              <p className="text-sm text-ivory-muted font-light leading-relaxed">
                {project.individualContribution}
              </p>
            </div>

            {project.recognition && project.recognition.length > 0 && (
              <div className="p-4 rounded-sm bg-gold/5 border border-gold/30">
                <div className="flex items-center gap-2 mb-2">
                  <Award className="w-4 h-4 text-gold" />
                  <span className="font-mono text-[11px] tracking-widest text-gold-light uppercase">
                    RECOGNITION
                  </span>
                </div>
                <ul className="space-y-1 text-xs text-ivory-warm font-mono">
                  {project.recognition.map((rec) => (
                    <li key={rec}>· {rec}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Tech Stack & External Links */}
        <div className="mt-7 pt-6 border-t border-lavender/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Cpu className="w-4 h-4 text-silver-dim mr-1" />
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded bg-graphite/80 border border-lavender/15 font-mono text-[11px] text-silver"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-silver/30 bg-void-navy hover:border-ivory font-mono text-xs text-ivory transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>REPOSITORY</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-portal/60 bg-portal/20 hover:bg-portal hover:text-void font-mono text-xs text-portal-core transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>LIVE DEMO</span>
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
