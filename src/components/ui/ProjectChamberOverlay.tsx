import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  ShieldAlert,
  UserCheck,
  X,
} from 'lucide-react';
import type { CuratedProject } from '../../types/portfolio';
import { ProjectVisual } from './ProjectVisuals';
import { Magnetic } from './Magnetic';

interface ProjectChamberOverlayProps {
  project: CuratedProject | null;
  onClose: () => void;
  onNavigate?: (direction: 'prev' | 'next') => void;
}

export const ProjectChamberOverlay: React.FC<ProjectChamberOverlayProps> = ({
  project,
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onNavigate) onNavigate('prev');
      if (e.key === 'ArrowRight' && onNavigate) onNavigate('next');
    };
    if (project) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="chamber-project-title"
      onClick={onClose}
      className="fixed inset-0 z-[80] bg-[#0a0a0a]/92 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 md:p-10"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={project.id}
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: -12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-sm border border-[#C8B89A]/35 bg-[#101010] p-6 sm:p-10 shadow-cinema-frame"
        >
          {/* Screening Room Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#C8B89A]/15">
            <div className="flex items-center gap-2">
              {onNavigate && (
                <>
                  <button
                    type="button"
                    onClick={() => onNavigate('prev')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm border border-[#C8B89A]/20 bg-[#171615] hover:border-[#C8B89A] font-mono text-[10px] text-[#A5A19A] hover:text-[#F4F0E8] transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" /> PREV FILM
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('next')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm border border-[#C8B89A]/20 bg-[#171615] hover:border-[#C8B89A] font-mono text-[10px] text-[#A5A19A] hover:text-[#F4F0E8] transition-colors"
                  >
                    NEXT FILM <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Production Dossier"
              className="p-2 rounded-full border border-[#C8B89A]/25 bg-[#171615] text-[#A5A19A] hover:text-[#F4F0E8] hover:border-[#C8B89A] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Header */}
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <span className="font-mono text-xs tracking-[0.22em] text-[#C8B89A]">
              PRODUCTION {project.chamberNumber} // {project.category.toUpperCase()}
            </span>
            <span className="px-2.5 py-0.5 rounded-sm font-mono text-[10px] tracking-wider border border-[#C8B89A]/35 bg-[#242321] text-[#F4F0E8]">
              {project.status}
            </span>
          </div>

          <h2
            id="chamber-project-title"
            className="font-serif text-3xl sm:text-5xl font-normal text-[#F4F0E8] uppercase tracking-tight"
          >
            {project.title}
          </h2>
          <p className="font-serif italic text-base sm:text-lg text-[#C8B89A] mt-1">
            {project.subtitle}
          </p>

          {/* Truthful Implementation Scope */}
          <div className="mt-6 p-4 rounded-sm border border-[#C8B89A]/25 bg-[#171615] flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[#C8B89A] shrink-0 mt-0.5" />
            <p className="font-sans text-xs sm:text-sm text-[#F4F0E8]/85 leading-relaxed">
              <strong className="font-mono text-xs uppercase text-[#C8B89A] mr-2">
                Verified Scope:
              </strong>
              {project.statusNote}
            </p>
          </div>

          {/* Visual Plate + Evidence Image */}
          <div
            className={`mt-6 grid grid-cols-1 ${
              project.evidenceImage ? 'lg:grid-cols-12' : ''
            } gap-5 items-stretch`}
          >
            <div className={project.evidenceImage ? 'lg:col-span-7' : ''}>
              <ProjectVisual kind={project.visualKind} scoringNote={project.scoringNote} />
            </div>

            {project.evidenceImage && (
              <div className="lg:col-span-5 rounded-sm bg-[#101010] border border-[#C8B89A]/25 overflow-hidden flex flex-col justify-between">
                <div className="p-2 flex-1 flex items-center justify-center bg-[#0a0a0a]">
                  <img
                    src={project.evidenceImage}
                    alt={project.evidenceCaption || project.title}
                    className="max-h-52 w-auto object-contain rounded-sm"
                  />
                </div>
                {project.evidenceCaption && (
                  <div className="px-3 py-2 font-mono text-[10px] text-[#A5A19A] border-t border-[#242321]">
                    {project.evidenceCaption}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-7 pb-7 border-b border-[#242321]">
            <div className="p-5 rounded-sm bg-[#171615] border border-[#242321]">
              <span className="font-mono text-[10px] tracking-widest text-[#A5A19A] uppercase block mb-2">
                PROBLEM STATEMENT
              </span>
              <p className="text-sm text-[#F4F0E8]/85 font-light leading-relaxed">
                {project.problem}
              </p>
            </div>
            <div className="p-5 rounded-sm bg-[#171615] border border-[#242321]">
              <span className="font-mono text-[10px] tracking-widest text-[#C8B89A] uppercase block mb-2">
                SOLUTION OVERVIEW
              </span>
              <p className="text-sm text-[#F4F0E8]/85 font-light leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Architecture & Contribution */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-7">
            <div className="lg:col-span-7 p-5 rounded-sm bg-[#171615] border border-[#242321]">
              <div className="flex items-center gap-2 mb-3">
                <Layers className="w-4 h-4 text-[#C8B89A]" />
                <span className="font-mono text-xs tracking-widest text-[#F4F0E8] uppercase font-medium">
                  SYSTEM ARCHITECTURE
                </span>
              </div>
              <ul className="space-y-2.5 text-sm text-[#A5A19A] font-light">
                {project.architecture.map((layer, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-[#C8B89A] mt-0.5">0{idx + 1}</span>
                    <span>{layer}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="p-5 rounded-sm bg-[#171615] border border-[#C8B89A]/25">
                <div className="flex items-center gap-2 mb-2.5">
                  <UserCheck className="w-4 h-4 text-[#C8B89A]" />
                  <span className="font-mono text-xs tracking-widest text-[#C8B89A] uppercase font-medium">
                    MY INDIVIDUAL CONTRIBUTION
                  </span>
                </div>
                <p className="text-sm text-[#F4F0E8]/85 font-light leading-relaxed">
                  {project.individualContribution}
                </p>
              </div>

              {project.recognition && project.recognition.length > 0 && (
                <div className="p-4 rounded-sm bg-[#242321]/60 border border-[#C8B89A]/30">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="w-4 h-4 text-[#C8B89A]" />
                    <span className="font-mono text-[11px] tracking-widest text-[#C8B89A] uppercase">
                      RECOGNITION
                    </span>
                  </div>
                  <ul className="space-y-1 text-xs text-[#F4F0E8] font-mono">
                    {project.recognition.map((rec) => (
                      <li key={rec}>· {rec}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Tech Stack & Links */}
          <div className="mt-7 pt-6 border-t border-[#242321] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Cpu className="w-4 h-4 text-[#A5A19A] mr-1" />
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-sm bg-[#242321] border border-[#C8B89A]/15 font-mono text-[11px] text-[#F4F0E8]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {project.repoUrl && (
                <Magnetic>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-[#C8B89A]/35 bg-[#171615] hover:border-[#F4F0E8] font-mono text-xs text-[#F4F0E8] transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>REPOSITORY</span>
                  </a>
                </Magnetic>
              )}
              {project.liveUrl && (
                <Magnetic>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#F4F0E8] hover:bg-[#C8B89A] text-[#101010] font-mono text-xs font-medium transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>LIVE DEMO</span>
                  </a>
                </Magnetic>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
