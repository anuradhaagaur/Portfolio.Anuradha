import React from 'react';
import { Bot, Code2, Cpu, TrendingUp } from 'lucide-react';
import { COMMUNITY_INVOLVEMENTS } from '../../data/education';

export const BeyondCodeSection: React.FC = () => {
  const iconForDomain = (domain: string) => {
    if (domain.includes('Software')) return <Code2 className="w-5 h-5 text-[#C8B89A]" />;
    if (domain.includes('Entrepreneurship')) return <TrendingUp className="w-5 h-5 text-[#C8B89A]" />;
    return <Bot className="w-5 h-5 text-[#C8B89A]" />;
  };

  return (
    <section id="beyond" className="relative w-full px-6 py-24 md:px-14 border-t border-[#C8B89A]/15">
      <div className="max-w-7xl w-full mx-auto">
        <span className="font-mono text-[11px] tracking-[0.28em] text-[#C8B89A] uppercase block mb-2">
          ENSEMBLE // CAMPUS COMMUNITIES
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#F4F0E8] uppercase tracking-tight mb-4">
          BEYOND THE <span className="italic text-[#C8B89A]">CODE</span>
        </h2>
        <p className="max-w-2xl font-sans text-sm sm:text-base text-[#A5A19A] font-light mb-10">
          Student clubs connecting software craft, entrepreneurship, and robotics at Newton School of Technology, ADYPU.
        </p>

        <div className="p-4 rounded-sm bg-[#171615] border border-[#C8B89A]/20 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs">
          <div className="flex items-center gap-3 text-[#F4F0E8]">
            <Cpu className="w-4 h-4 text-[#C8B89A]" />
            <span>SOFTWARE &times; ENTREPRENEURSHIP &times; ROBOTICS</span>
          </div>
          <span className="text-[#A5A19A]">NEWTON SCHOOL OF TECHNOLOGY, ADYPU</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMMUNITY_INVOLVEMENTS.map((item) => (
            <article
              key={item.id}
              className="rounded-sm bg-[#171615] border border-[#C8B89A]/20 hover:border-[#C8B89A]/45 transition-colors p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded-sm bg-[#101010] border border-[#242321]">
                    {iconForDomain(item.domain)}
                  </div>
                  <span className="font-mono text-[10px] tracking-widest text-[#A5A19A] uppercase">
                    {item.domain}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-normal text-[#F4F0E8]">{item.club}</h3>
                <span className="font-mono text-xs text-[#C8B89A] block mt-0.5 mb-3">
                  {item.role}
                </span>

                <p className="text-sm text-[#A5A19A] font-light leading-relaxed mb-5">
                  {item.description}
                </p>
              </div>

              <ul className="space-y-2 pt-4 border-t border-[#242321] text-xs text-[#F4F0E8]/80 font-light">
                {item.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="text-[#C8B89A] font-mono">&bull;</span>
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
