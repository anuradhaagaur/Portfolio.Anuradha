import React, { useState } from 'react';
import { Award, ExternalLink, Medal, ShieldCheck, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/achievements';
import type { AchievementItem } from '../../types/portfolio';

const CertificateExhibit: React.FC<{ item: AchievementItem }> = ({ item }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (!item.certificateAsset) return null;

  return (
    <div className="mt-4 rounded-sm overflow-hidden border border-gold/30 bg-void/80">
      {!imgFailed ? (
        <img
          src={item.certificateAsset}
          alt={item.certificateCaption || item.title}
          onError={() => setImgFailed(true)}
          loading="lazy"
          className="w-full h-44 object-cover"
        />
      ) : (
        <div className="p-4 bg-gradient-to-br from-void-navy via-void to-[#141024] border-b border-gold/20 flex flex-col justify-between min-h-[120px]">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] tracking-widest text-gold uppercase">
              ARCHIVAL CREDENTIAL PLAQUE
            </span>
            <ShieldCheck className="w-4 h-4 text-gold" />
          </div>
          <div className="my-2">
            <div className="font-serif text-sm font-semibold text-ivory">{item.title}</div>
            <div className="font-mono text-[10px] text-silver-muted mt-0.5">
              {item.organization}
            </div>
          </div>
          <div className="font-mono text-[9px] text-silver-dim">
            Asset slot: {item.certificateAsset} (place original graphic in public{item.certificateAsset})
          </div>
        </div>
      )}
      {item.certificateCaption && (
        <div className="px-3 py-1.5 font-mono text-[10px] text-silver-muted bg-void/90">
          {item.certificateCaption}
        </div>
      )}
    </div>
  );
};

export const AchievementsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'technical' | 'competition' | 'academic'>('all');

  const technical = ACHIEVEMENTS.filter((a) => a.category === 'technical');
  const competitions = ACHIEVEMENTS.filter((a) => a.category === 'competition');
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
                CHAMBER 07 // SPATIAL RECOGNITION GALLERY
              </span>
              <div className="h-px w-20 bg-gold/40" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-ivory uppercase tracking-tight">
              ACHIEVEMENTS &{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-ivory to-portal-electric">
                HONORS
              </span>
            </h2>
            <p className="mt-3 max-w-2xl font-sans text-sm sm:text-base text-ivory-muted font-light">
              Hackathon placements, showcase features, quantitative finance &amp; trading simulations, and academic milestones—reported accurately without inflated titles or fabricated dates.
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-full arch-glass self-start">
            {(
              [
                { id: 'all', label: 'ALL HONORS' },
                { id: 'technical', label: 'TECHNICAL & HACKATHONS' },
                { id: 'competition', label: 'FINANCE & BRAIN' },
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

        <div className="space-y-14">
          {/* A. Technical Achievements */}
          {showTech && (
            <div>
              <div className="flex items-center gap-2.5 mb-6">
                <Trophy className="w-4 h-4 text-gold" />
                <h3 className="font-mono text-xs tracking-[0.22em] text-gold-light uppercase font-semibold">
                  A. TECHNICAL ACHIEVEMENTS & HACKATHONS
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {technical.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-sm arch-glass arch-glass-hover p-6 flex flex-col justify-between"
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
                      <CertificateExhibit item={item} />
                    </div>

                    {item.verificationUrl && (
                      <div className="mt-4 pt-3 border-t border-lavender/15">
                        <a
                          href={item.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-portal-electric hover:text-gold transition-colors"
                        >
                          <span>VIEW PROJECT EVIDENCE</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* B. Competitions & Finance-Related Activities */}
          {showComp && (
            <div>
              <div className="flex items-center gap-2.5 mb-6">
                <Award className="w-4 h-4 text-portal-electric" />
                <h3 className="font-mono text-xs tracking-[0.22em] text-portal-electric uppercase font-semibold">
                  B. COMPETITIONS & FINANCE SIMULATIONS (CERTIFICATES DISPLAYED SEPARATELY)
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {competitions.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-sm arch-glass arch-glass-hover p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="px-2.5 py-0.5 rounded bg-portal/15 border border-portal/40 font-mono text-[10px] text-portal-core">
                          {item.badge}
                        </span>
                        <span className="font-mono text-[10px] text-silver-dim">
                          {item.organization}
                        </span>
                      </div>
                      <h4 className="font-serif text-xl font-bold text-ivory">{item.title}</h4>
                      <p className="text-sm text-ivory-muted font-light leading-relaxed mt-2">
                        {item.description}
                      </p>
                    </div>
                    <CertificateExhibit item={item} />
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* C. School Achievements Compact Spatial Timeline */}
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
    </section>
  );
};
