import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Medal,
  Trophy,
  X,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/achievements';
import type { AchievementItem } from '../../types/portfolio';
import { TiltFrame } from './TiltFrame';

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
    <section
      id="achievements"
      className="relative w-full px-6 py-28 md:px-14 border-t border-[#C8B89A]/15"
    >
      <div className="max-w-7xl w-full mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-[11px] tracking-[0.3em] text-[#C8B89A] uppercase block mb-3">
              FILM TIMELINE &amp; HONORS EXHIBIT
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal text-[#F4F0E8] uppercase tracking-tight leading-[0.95]">
              CHAPTER 04 — <span className="italic text-[#C8B89A]">THE HIGHLIGHTS</span>
            </h2>
            <p className="mt-4 max-w-2xl font-sans text-sm sm:text-base text-[#A5A19A] font-light">
              Hackathon placements, showcase features, quantitative finance recognitions, and school honors presented along a scroll-revealed film timeline. Click any exhibit to view full-screen.
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-full bg-[#171615] border border-[#C8B89A]/20 self-start">
            {(
              [
                { id: 'all', label: 'ALL HIGHLIGHTS' },
                { id: 'technical', label: 'HACKATHONS & BUILDS' },
                { id: 'competition', label: 'VESTRA & WORLDQUANT' },
                { id: 'academic', label: 'SCHOOL TIMELINE' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`px-3.5 py-1.5 rounded-full font-mono text-[10px] tracking-wider transition-colors ${
                  activeTab === t.id
                    ? 'bg-[#F4F0E8] text-[#101010] font-medium'
                    : 'text-[#A5A19A] hover:text-[#F4F0E8]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-16">
          {/* A. Technical Timeline Reels */}
          {showTech && (
            <div>
              <div className="flex items-center gap-2.5 mb-6">
                <Trophy className="w-4 h-4 text-[#C8B89A]" />
                <h3 className="font-mono text-xs tracking-[0.22em] text-[#C8B89A] uppercase">
                  A. HACKATHONS, LEADERBOARDS &amp; RECOGNITION
                </h3>
              </div>

              <div className="relative pl-6 sm:pl-8 border-l border-[#C8B89A]/25 space-y-6">
                {technical.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.55, delay: idx * 0.05 }}
                    className="relative"
                  >
                    <span className="absolute -left-[29px] sm:-left-[37px] top-6 w-2.5 h-2.5 rounded-full bg-[#C8B89A] ring-4 ring-[#101010]" />
                    <TiltFrame maxTilt={2} glowColor="rgba(200, 184, 154, 0.12)">
                      <article className="rounded-sm bg-[#171615] border border-[#C8B89A]/20 p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                        <div className={item.certificateAsset ? 'lg:col-span-7' : 'lg:col-span-12'}>
                          <div className="flex flex-wrap items-center gap-3 mb-2">
                            <span className="px-2.5 py-0.5 rounded-sm bg-[#242321] border border-[#C8B89A]/30 font-mono text-[10px] text-[#C8B89A]">
                              {item.badge}
                            </span>
                            {item.projectRef && (
                              <span className="font-mono text-[10px] text-[#A5A19A]">
                                {item.projectRef}
                              </span>
                            )}
                          </div>
                          <h4 className="font-serif text-2xl sm:text-3xl font-normal text-[#F4F0E8]">
                            {item.title}
                          </h4>
                          <p className="font-mono text-[11px] text-[#C8B89A] mt-1 mb-3">
                            {item.organization}
                          </p>
                          <p className="text-sm text-[#A5A19A] font-light leading-relaxed">
                            {item.description}
                          </p>

                          {item.verificationUrl && (
                            <a
                              href={item.verificationUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#F4F0E8] hover:text-[#C8B89A] transition-colors"
                            >
                              <span>VIEW REPOSITORY</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>

                        {item.certificateAsset && (
                          <div className="lg:col-span-5">
                            <button
                              type="button"
                              onClick={() => setLightboxItem(item)}
                              className="w-full group rounded-sm overflow-hidden border border-[#C8B89A]/25 bg-[#101010] text-left"
                            >
                              <div className="p-2 flex items-center justify-center bg-[#0a0a0a]">
                                <img
                                  src={item.certificateAsset}
                                  alt={item.certificateCaption || item.title}
                                  loading="lazy"
                                  className="w-full h-48 object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                              </div>
                              <div className="px-3 py-2 border-t border-[#242321] flex items-center justify-between gap-2 font-mono text-[10px] text-[#A5A19A]">
                                <span className="truncate">{item.certificateCaption}</span>
                                <Maximize2 className="w-3.5 h-3.5 text-[#C8B89A] shrink-0" />
                              </div>
                            </button>
                          </div>
                        )}
                      </article>
                    </TiltFrame>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* B. VESTRA & Connected WorldQuant BRAIN Collection */}
          {showComp && (
            <div className="space-y-8">
              <div className="flex items-center gap-2.5">
                <Award className="w-4 h-4 text-[#C8B89A]" />
                <h3 className="font-mono text-xs tracking-[0.22em] text-[#C8B89A] uppercase">
                  B. VESTRA &amp; WORLDQUANT BRAIN COLLECTION
                </h3>
              </div>

              {vestra && (
                <TiltFrame maxTilt={2.5} glowColor="rgba(200, 184, 154, 0.14)">
                  <article className="rounded-sm bg-[#171615] border border-[#C8B89A]/30 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-5">
                      <span className="px-2.5 py-0.5 rounded-sm bg-[#242321] border border-[#C8B89A]/35 font-mono text-[10px] text-[#C8B89A] inline-block mb-3">
                        {vestra.badge}
                      </span>
                      <h4 className="font-serif text-3xl font-normal text-[#F4F0E8]">
                        {vestra.title}
                      </h4>
                      <p className="font-mono text-xs text-[#C8B89A] mt-1 mb-3">
                        {vestra.organization}
                      </p>
                      <p className="text-sm text-[#A5A19A] font-light leading-relaxed">
                        {vestra.description}
                      </p>
                    </div>
                    {vestra.certificateAsset && (
                      <div className="lg:col-span-7">
                        <button
                          type="button"
                          onClick={() => setLightboxItem(vestra)}
                          className="w-full group rounded-sm overflow-hidden border border-[#C8B89A]/30 bg-[#101010] text-left"
                        >
                          <div className="p-2 flex items-center justify-center bg-[#0a0a0a]">
                            <img
                              src={vestra.certificateAsset}
                              alt={vestra.certificateCaption || vestra.title}
                              loading="lazy"
                              className="w-full max-h-72 object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                            />
                          </div>
                          <div className="px-3.5 py-2 border-t border-[#242321] flex items-center justify-between font-mono text-[10px] text-[#A5A19A]">
                            <span>{vestra.certificateCaption}</span>
                            <span className="inline-flex items-center gap-1 text-[#C8B89A]">
                              INSPECT <Maximize2 className="w-3 h-3" />
                            </span>
                          </div>
                        </button>
                      </div>
                    )}
                  </article>
                </TiltFrame>
              )}

              <div className="p-6 sm:p-8 rounded-sm bg-[#171615] border border-[#C8B89A]/25">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[#242321]">
                  <div>
                    <h4 className="font-serif text-2xl sm:text-3xl font-normal text-[#F4F0E8]">
                      WORLDQUANT BRAIN — CONNECTED TRILOGY
                    </h4>
                    <p className="font-mono text-[11px] text-[#A5A19A] mt-0.5">
                      Gold, Silver, and Bronze Level Certificates of Accomplishment
                    </p>
                  </div>
                  <span className="font-mono text-[10px] tracking-widest px-2.5 py-1 rounded-sm bg-[#242321] text-[#C8B89A] border border-[#C8B89A]/25">
                    3 CERTIFICATES
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {worldquantCollection.map((cert) => (
                    <TiltFrame key={cert.id} maxTilt={3.5} glowColor="rgba(200, 184, 154, 0.14)">
                      <article className="h-full rounded-sm bg-[#101010] border border-[#C8B89A]/25 p-4 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2.5">
                            <span className="font-mono text-[10px] uppercase tracking-wider text-[#C8B89A]">
                              {cert.badge}
                            </span>
                            <span className="font-mono text-[10px] text-[#A5A19A]">
                              WorldQuant BRAIN
                            </span>
                          </div>

                          {cert.certificateAsset && (
                            <button
                              type="button"
                              onClick={() => setLightboxItem(cert)}
                              className="w-full group rounded-sm overflow-hidden border border-[#242321] bg-[#0a0a0a] mb-3"
                            >
                              <img
                                src={cert.certificateAsset}
                                alt={cert.certificateCaption || cert.title}
                                loading="lazy"
                                className="w-full h-44 object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                              />
                            </button>
                          )}

                          <h5 className="font-serif text-lg font-normal text-[#F4F0E8]">
                            {cert.title}
                          </h5>
                          <p className="text-xs text-[#A5A19A] font-light mt-1 leading-relaxed">
                            {cert.description}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setLightboxItem(cert)}
                          className="mt-3 pt-2.5 border-t border-[#242321] inline-flex items-center gap-1.5 font-mono text-[10px] text-[#C8B89A] hover:text-[#F4F0E8] transition-colors"
                        >
                          <Maximize2 className="w-3 h-3" />
                          <span>OPEN FULL CERTIFICATE</span>
                        </button>
                      </article>
                    </TiltFrame>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* C. Academic & School Achievements */}
          {showAcad && (
            <div>
              <div className="flex items-center gap-2.5 mb-6">
                <Medal className="w-4 h-4 text-[#C8B89A]" />
                <h3 className="font-mono text-xs tracking-[0.22em] text-[#C8B89A] uppercase">
                  C. ACADEMIC &amp; SCHOOL MILESTONES
                </h3>
              </div>
              <div className="relative pl-6 border-l border-[#C8B89A]/25 grid grid-cols-1 md:grid-cols-2 gap-4">
                {academic.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.45 }}
                    className="relative p-4 rounded-sm bg-[#171615] border border-[#242321]"
                  >
                    <span className="absolute -left-[29px] top-5 w-2.5 h-2.5 rounded-full bg-[#C8B89A] ring-4 ring-[#101010]" />
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-[10px] text-[#C8B89A] uppercase">
                        {item.badge}
                      </span>
                      <span className="font-mono text-[10px] text-[#A5A19A]">
                        {item.organization}
                      </span>
                    </div>
                    <h4 className="font-serif text-lg font-normal text-[#F4F0E8]">{item.title}</h4>
                    <p className="text-xs text-[#A5A19A] font-light mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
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
            className="fixed inset-0 z-[95] bg-[#0a0a0a]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-sm bg-[#101010] border border-[#C8B89A]/40 p-4 sm:p-6 shadow-cinema-frame"
            >
              <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-[#242321]">
                <div>
                  <span className="font-mono text-[10px] text-[#C8B89A] uppercase tracking-widest">
                    {lightboxItem.organization} · {lightboxItem.badge}
                  </span>
                  <h4 className="font-serif text-xl sm:text-2xl font-normal text-[#F4F0E8]">
                    {lightboxItem.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close certificate preview"
                  className="p-2 rounded-full border border-[#C8B89A]/30 bg-[#171615] text-[#F4F0E8] hover:border-[#F4F0E8]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-[#0a0a0a] rounded-sm border border-[#242321] p-2 flex items-center justify-center max-h-[68vh] overflow-hidden">
                <img
                  src={lightboxItem.certificateAsset}
                  alt={lightboxItem.certificateCaption || lightboxItem.title}
                  className="max-h-[64vh] w-auto object-contain"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs text-[#A5A19A]">
                  {lightboxItem.certificateCaption}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const idx = imageItems.findIndex((x) => x.id === lightboxItem.id);
                      setLightboxItem(imageItems[(idx - 1 + imageItems.length) % imageItems.length]);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm border border-[#C8B89A]/25 font-mono text-xs text-[#A5A19A] hover:text-[#F4F0E8]"
                  >
                    <ChevronLeft className="w-4 h-4" /> PREV
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = imageItems.findIndex((x) => x.id === lightboxItem.id);
                      setLightboxItem(imageItems[(idx + 1) % imageItems.length]);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm border border-[#C8B89A]/25 font-mono text-xs text-[#A5A19A] hover:text-[#F4F0E8]"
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
