import React from 'react';
import { Bot, Code2, Cpu, TrendingUp } from 'lucide-react';
import { COMMUNITY_INVOLVEMENTS } from '../../data/education';

export const BeyondCodeSection: React.FC = () => {
  const iconForDomain = (domain: string) => {
    if (domain.includes('Software')) return <Code2 className="w-5 h-5 text-portal-electric" />;
    if (domain.includes('Entrepreneurship')) return <TrendingUp className="w-5 h-5 text-gold" />;
    return <Bot className="w-5 h-5 text-ether-muted" />;
  };

  return (
    <section id="beyond" className="relative w-full px-6 py-24 md:px-16">
      <div className="max-w-7xl w-full mx-auto">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono text-xs tracking-[0.25em] text-portal-electric">
            CHAMBER 09 // COMMUNITY CONSTELLATION
          </span>
          <div className="h-px w-20 bg-portal/50" />
        </div>

        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-ivory uppercase tracking-tight mb-4">
          BEYOND THE{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-portal-electric via-gold to-ether-muted">
            CODE
          </span>
        </h2>
        <p className="max-w-2xl font-sans text-sm sm:text-base text-ivory-muted font-light mb-12">
          Campus communities connecting software engineering, entrepreneurship, and robotics—represented accurately by actual club membership and event contributions.
        </p>

        {/* Visual Convergence Header */}
        <div className="p-5 rounded-sm arch-glass border border-lavender/15 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Cpu className="w-5 h-5 text-gold" />
            <span className="font-mono text-xs text-ivory tracking-wider">
              INTERSECTION: SOFTWARE CRAFT × ENTREPRENEURSHIP × ROBOTICS
            </span>
          </div>
          <span className="font-mono text-[11px] text-silver-muted">
            Newton School of Technology, ADYPU · Campus Communities
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMMUNITY_INVOLVEMENTS.map((item) => (
            <article
              key={item.id}
              className="rounded-sm arch-glass arch-glass-hover p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded bg-void/80 border border-lavender/15">
                    {iconForDomain(item.domain)}
                  </div>
                  <span className="font-mono text-[10px] tracking-widest text-silver-dim uppercase">
                    {item.domain}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-ivory">{item.club}</h3>
                <span className="font-mono text-xs text-portal-electric block mt-0.5 mb-3">
                  {item.role}
                </span>

                <p className="text-sm text-ivory-muted font-light leading-relaxed mb-5">
                  {item.description}
                </p>
              </div>

              <ul className="space-y-2 pt-4 border-t border-lavender/15 text-xs text-silver-muted font-light">
                {item.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="text-gold font-mono">&bull;</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
