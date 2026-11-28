import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Medal,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/achievements';
import type { AchievementItem } from '../../types/portfolio';
import { TiltFrame } from './TiltFrame';

const TIER_STYLES: Record<NonNullable<AchievementItem['tier']>, { border: string; glow: string }> = {
  gold: { border: 'border-gold/45', glow: 'rgba(212, 175, 55, 0.22)' },
  silver: { border: 'border-slate-300/45', glow: 'rgba(203, 213, 225, 0.2)' },
  bronze: { border: 'border-amber-600/45', glow: 'rgba(217, 119, 6, 0.2)' },
  ether: { border: 'border-ether/45', glow: 'rgba(96, 165, 250, 0.22)' },
  violet: { border: 'border-portal/45', glow: 'rgba(168, 85, 247, 0.22)' },
};

export const AchievementsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'technical' | 'competition' | 'academic'>('all');
  const [lightboxItem, setLightboxItem] = useState<AchievementItem | null>(null);

  const imageItems = ACHIEVEMENTS.filter((a) => Boolean(a.certificateAsset));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!lightboxItem) return;
      if (e.key === 'Escape') setLightboxItem(null);
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const idx = imageItems.findIndex((x) => x.id === lightboxItem.id);
        if (idx === -1) return;
        const nextIdx =
          e.key === 'ArrowRight'
            ? (idx + 1) % imageItems.length
            : (idx - 1 + imageItems.length) % imageItems.length;
        setLightboxItem(imageItems[nextIdx]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem, imageItems]);

  const technical = ACHIEVEMENTS.filter((a) => a.category === 'technical');
  const vestra = ACHIEVEMENTS.find((a) => a.id === 'vestra-last-market');
  const worldquantCollection = ACHIEVEMENTS.filter((a) => a.collectionGroup === 'worldquant');
  const academic = ACHIEVEMENTS.filter((a) => a.category === 'academic');

  const showTech = activeTab === 'all' || activeTab === 'technical';
  const showComp = activeTab === 'all' || activeTab === 'competition';
  const showAcad = activeTab === 'all' || activeTab === 'academic';

  return (
    <section id="achievements" className="relative w-full px-6 py-28 md:px-16">
      <div className="max-w-7xl w-full mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs tracking-[0.25em] text-gold">
                CHAMBER 07 // DIGITAL TROPHY GALLERY
              </span>
              <div className="h-px w-20 bg-gold/40" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-ivory uppercase tracking-tight">
              ACHIEVEMENTS &{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-ivory to-portal-electric">
                EXHIBITS
              </span>
            </h2>
            <p className="mt-3 max-w-2xl font-sans text-sm sm:text-base text-ivory-muted font-light">
              Original competition posters, certificates, and leaderboard honors suspended inside museum-lit frames. Select any frame for full-screen inspection.
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-full arch-glass self-start">
            {(
              [
                { id: 'all', label: 'ALL EXHIBITS' },
                { id: 'technical', label: 'TECHNICAL & LEADERBOARDS' },
                { id: 'competition', label: 'FINANCE & WORLDQUANT' },
                { id: 'academic', label: 'SCHOOL TIMELINE' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`px-3.5 py-1.5 rounded-full font-mono text-[10px] tracking-wider transition-colors ${
                  activeTab === t.id
                    ? 'bg-gold text-void font-semibold'
                    : 'text-silver-muted hover:text-ivory'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-16">
          {/* A. Technical Achievements & Posters */}
          {showTech && (
            <div>
              <div className="flex items-center gap-2.5 mb-6">
                <Trophy className="w-4 h-4 text-gold" />
                <h3 className="font-mono text-xs tracking-[0.22em] text-gold-light uppercase font-semibold">
                  A. TECHNICAL ACHIEVEMENTS, HACKATHONS & FEATURED BUILDS
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {technical.map((item) => {
                  const style = TIER_STYLES[item.tier ?? 'violet'];
                  return (
                    <TiltFrame
                      key={item.id}
                      maxTilt={4.5}
                      glowColor={style.glow}
                      className="rounded-sm"
                    >
                      <article
                        className={`h-full rounded-sm arch-glass border ${style.border} p-5 sm:p-6 flex flex-col justify-between`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="px-2.5 py-0.5 rounded bg-gold/15 border border-gold/40 font-mono text-[10px] text-gold-light">
                              {item.badge}
                            </span>
                            {item.projectRef && (
                              <span className="font-mono text-[10px] text-portal-electric">
                                {item.projectRef}
                              </span>
                            )}
                          </div>

                          <h4 className="font-serif text-xl font-bold text-ivory leading-snug">
                            {item.title}
                          </h4>
                          <p className="font-mono text-[11px] text-ether-muted mt-1 mb-3">
                            {item.organization}
                          </p>
                          <p className="text-sm text-ivory-muted font-light leading-relaxed">
                            {item.description}
                          </p>

                          {item.certificateAsset && (
                            <button
                              type="button"
                              onClick={() => setLightboxItem(item)}
                              className="mt-4 w-full group relative rounded-sm overflow-hidden border border-gold/30 bg-[#040509] text-left focus:outline-none focus:ring-1 focus:ring-gold"
                            >
                              <div className="p-2 flex items-center justify-center bg-[#040509]">
                                <img
                                  src={item.certificateAsset}
                                  alt={item.certificateCaption || item.title}
                                  loading="lazy"
                                  className="w-full h-52 object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                              </div>
                              <div className="px-3 py-2 border-t border-lavender/15 flex items-center justify-between gap-2 bg-void/90">
                                <span className="font-mono text-[10px] text-silver-muted truncate">
                                  {item.certificateCaption}
                                </span>
                                <Maximize2 className="w-3.5 h-3.5 text-gold shrink-0" />
                              </div>
                            </button>
                          )}
                        </div>

                        {item.verificationUrl && (
                          <div className="mt-4 pt-3 border-t border-lavender/15">
                            <a
                              href={item.verificationUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-portal-electric hover:text-gold transition-colors"
                            >
                              <span>VIEW PROJECT REPOSITORY</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        )}
                      </article>
                    </TiltFrame>
                  );
                })}
              </div>
            </div>
          )}

          {/* B. Finance Exhibits & Connected WorldQuant BRAIN Collection */}
          {showComp && (
            <div className="space-y-8">
              <div className="flex items-center gap-2.5">
                <Award className="w-4 h-4 text-portal-electric" />
                <h3 className="font-mono text-xs tracking-[0.22em] text-portal-electric uppercase font-semibold">
                  B. COMPETITIONS, TRADING SIMULATIONS & WORLDQUANT BRAIN COLLECTION
                </h3>
              </div>

              {/* VESTRA Featured Exhibit */}
              {vestra && (
                <TiltFrame maxTilt={3.5} glowColor="rgba(212, 175, 55, 0.22)">
                  <article className="rounded-sm arch-glass border border-gold/40 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-5">
                      <span className="px-2.5 py-0.5 rounded bg-gold/15 border border-gold/40 font-mono text-[10px] text-gold-light inline-block mb-3">
                        {vestra.badge}
                      </span>
                      <h4 className="font-serif text-2xl sm:text-3xl font-bold text-ivory">
                        {vestra.title}
                      </h4>
                      <p className="font-mono text-xs text-ether-muted mt-1 mb-3">
                        {vestra.organization}
                      </p>
                      <p className="text-sm text-ivory-muted font-light leading-relaxed">
                        {vestra.description}
                      </p>
                    </div>
                    {vestra.certificateAsset && (
                      <div className="lg:col-span-7">
                        <button
                          type="button"
                          onClick={() => setLightboxItem(vestra)}
                          className="w-full group rounded-sm overflow-hidden border border-gold/35 bg-[#040509] text-left"
                        >
                          <div className="p-2 flex items-center justify-center">
                            <img
                              src={vestra.certificateAsset}
                              alt={vestra.certificateCaption || vestra.title}
                              loading="lazy"
                              className="w-full max-h-72 object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                            />
                          </div>
                          <div className="px-3.5 py-2 border-t border-lavender/15 flex items-center justify-between font-mono text-[10px] text-silver-muted">
                            <span>{vestra.certificateCaption}</span>
                            <span className="inline-flex items-center gap-1 text-gold">
                              INSPECT <Maximize2 className="w-3 h-3" />
                            </span>
                          </div>
                        </button>
                      </div>
                    )}
                  </article>
                </TiltFrame>
              )}

              {/* Connected WorldQuant BRAIN Achievement Collection */}
              <div className="p-6 sm:p-8 rounded-sm arch-glass border border-ether/30">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-lavender/15">
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-ether-muted" />
                    <div>
                      <h4 className="font-serif text-xl sm:text-2xl font-bold text-ivory">
                        WORLDQUANT BRAIN CHALLENGE — CONNECTED CERTIFICATE COLLECTION
                      </h4>
                      <p className="font-mono text-[11px] text-silver-muted mt-0.5">
                        Gold, Silver, and Bronze Level Certificates of Accomplishment displayed individually
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] tracking-widest px-2.5 py-1 rounded bg-ether/15 text-ether-muted border border-ether/30">
                    3 RECOGNITION TIERS
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {worldquantCollection.map((cert) => {
                    const style = TIER_STYLES[cert.tier ?? 'gold'];
                    return (
                      <TiltFrame key={cert.id} maxTilt={5} glowColor={style.glow}>
                        <article
                          className={`h-full rounded-sm bg-void/70 border ${style.border} p-4 flex flex-col justify-between`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-2.5">
                              <span className="font-mono text-[10px] uppercase tracking-wider text-gold-light">
                                {cert.badge}
                              </span>
                              <span className="font-mono text-[10px] text-silver-dim">
                                WorldQuant BRAIN
                              </span>
                            </div>

                            {cert.certificateAsset && (
                              <button
                                type="button"
                                onClick={() => setLightboxItem(cert)}
                                className="w-full group rounded-sm overflow-hidden border border-lavender/20 bg-[#040509] mb-3"
                              >
                                <img
                                  src={cert.certificateAsset}
                                  alt={cert.certificateCaption || cert.title}
                                  loading="lazy"
                                  className="w-full h-44 object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                              </button>
                            )}

                            <h5 className="font-serif text-base font-bold text-ivory">
                              {cert.title}
                            </h5>
                            <p className="text-xs text-ivory-muted font-light mt-1 leading-relaxed">
                              {cert.description}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => setLightboxItem(cert)}
                            className="mt-3 pt-2.5 border-t border-lavender/10 inline-flex items-center gap-1.5 font-mono text-[10px] text-ether-muted hover:text-gold transition-colors"
                          >
                            <Maximize2 className="w-3 h-3" />
                            <span>OPEN FULL CERTIFICATE</span>
                          </button>
                        </article>
                      </TiltFrame>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* C. School Achievements Spatial Timeline */}
          {showAcad && (
            <div>
              <div className="flex items-center gap-2.5 mb-6">
                <Medal className="w-4 h-4 text-ether-muted" />
                <h3 className="font-mono text-xs tracking-[0.22em] text-ether-muted uppercase font-semibold">
                  C. ACADEMIC & SCHOOL ACHIEVEMENTS TIMELINE
                </h3>
              </div>
              <div className="relative pl-6 border-l border-lavender/25 grid grid-cols-1 md:grid-cols-2 gap-4">
                {academic.map((item) => (
                  <div
                    key={item.id}
                    className="relative p-4 rounded-sm arch-glass border border-lavender/15"
                  >
                    <span className="absolute -left-[29px] top-5 w-2.5 h-2.5 rounded-full bg-gold border-2 border-void" />
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-[10px] text-gold-light uppercase">
                        {item.badge}
                      </span>
                      <span className="font-mono text-[10px] text-silver-dim">
                        {item.organization}
                      </span>
                    </div>
                    <h4 className="font-serif text-base font-bold text-ivory">{item.title}</h4>
                    <p className="text-xs text-ivory-muted font-light mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Full-Screen Certificate Lightbox */}
      <AnimatePresence>
        {lightboxItem && lightboxItem.certificateAsset && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            className="fixed inset-0 z-[95] bg-void-deep/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-sm arch-glass border border-gold/40 p-4 sm:p-6"
            >
              <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-lavender/15">
                <div>
                  <span className="font-mono text-[10px] text-gold-light uppercase tracking-widest">
                    {lightboxItem.organization} · {lightboxItem.badge}
                  </span>
                  <h4 className="font-serif text-lg sm:text-2xl font-bold text-ivory">
                    {lightboxItem.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close certificate preview"
                  className="p-2 rounded-full border border-lavender/25 bg-void text-ivory hover:border-gold"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative bg-[#030407] rounded-sm border border-lavender/15 p-2 flex items-center justify-center max-h-[68vh] overflow-hidden">
                <img
                  src={lightboxItem.certificateAsset}
                  alt={lightboxItem.certificateCaption || lightboxItem.title}
                  className="max-h-[64vh] w-auto object-contain"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs text-silver-muted">
                  {lightboxItem.certificateCaption}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const idx = imageItems.findIndex((x) => x.id === lightboxItem.id);
                      setLightboxItem(imageItems[(idx - 1 + imageItems.length) % imageItems.length]);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-lavender/20 font-mono text-xs text-silver hover:text-ivory"
                  >
                    <ChevronLeft className="w-4 h-4" /> PREV
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = imageItems.findIndex((x) => x.id === lightboxItem.id);
                      setLightboxItem(imageItems[(idx + 1) % imageItems.length]);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-lavender/20 font-mono text-xs text-silver hover:text-ivory"
                  >
                    NEXT <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
