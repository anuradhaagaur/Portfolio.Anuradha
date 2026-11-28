import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Compass } from 'lucide-react';
import { Magnetic } from './Magnetic';

interface IntroLoaderProps {
  onComplete: () => void;
  reducedMotion?: boolean;
}

const NAME_LETTERS = 'ANURADHA GAUR'.split('');

export const IntroLoader: React.FC<IntroLoaderProps> = ({ onComplete, reducedMotion = false }) => {
  const [ready, setReady] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }
    const timer = setTimeout(() => setReady(true), 1200);
    return () => clearTimeout(timer);
  }, [onComplete, reducedMotion]);

  const handleEnter = () => {
    setExiting(true);
    setTimeout(onComplete, 580);
  };

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.08, filter: 'blur(6px)' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#040407]/85 backdrop-blur-md flex flex-col items-center justify-between px-6 py-10 select-none overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Enter The Impossible Space"
        >
          {/* Top Coordinate Strip & Skip Intro */}
          <div className="w-full max-w-6xl flex items-center justify-between">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-xs tracking-[0.26em] text-silver-muted">
              <Compass className="w-3.5 h-3.5 text-gold animate-spin-slow" />
              <span>THE IMPOSSIBLE SPACE // THRESHOLD</span>
            </div>

            <button
              type="button"
              onClick={handleEnter}
              className="font-mono text-[11px] tracking-[0.2em] text-silver-muted hover:text-gold transition-colors px-3 py-1.5 rounded-full border border-lavender/20 bg-void/60"
            >
              SKIP INTRO &rarr;
            </button>
          </div>

          {/* Center Assembling Emblem + Name Reveal */}
          <div className="my-auto flex flex-col items-center text-center max-w-4xl">
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 mb-8 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, rotate: 360 }}
                transition={{
                  scale: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
                  rotate: { duration: 18, repeat: Infinity, ease: 'linear' },
                }}
                className="absolute inset-0 rounded-full border border-portal/50 border-t-gold"
              />
              <motion.div
                initial={{ scale: 1.35, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, rotate: -360 }}
                transition={{
                  scale: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
                  rotate: { duration: 24, repeat: Infinity, ease: 'linear' },
                }}
                className="absolute inset-3 border border-ether/40 rotate-45"
              />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="font-serif text-2xl font-bold tracking-widest text-ivory"
              >
                AG
              </motion.span>
            </div>

            {/* Staggered Letter Reveal */}
            <h1
              aria-label="Anuradha Gaur"
              className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-[0.16em] text-ivory uppercase flex flex-wrap justify-center"
            >
              {NAME_LETTERS.map((ch, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.15 + idx * 0.035,
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={ch === ' ' ? 'w-4 sm:w-6' : 'inline-block'}
                >
                  {ch}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.6 }}
              className="mt-4 font-display text-sm sm:text-lg text-silver tracking-wide max-w-xl"
            >
              AI Systems · Full-Stack Engineering · Open-Source Tooling
            </motion.p>

            {/* Enter Experience Button */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: ready ? 1 : 0.4, y: 0 }}
              transition={{ delay: 0.95, duration: 0.6 }}
              className="mt-10"
            >
              <Magnetic strength={0.3}>
                <button
                  type="button"
                  onClick={handleEnter}
                  className="group px-8 py-4 rounded-sm border border-gold/70 bg-void/80 hover:bg-gold hover:text-void font-mono text-xs tracking-[0.26em] text-gold-light font-semibold transition-all duration-300 inline-flex items-center gap-3 shadow-gold-sm"
                >
                  <span>ENTER EXPERIENCE</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </Magnetic>
            </motion.div>
          </div>

          <div className="font-mono text-[10px] tracking-[0.24em] text-silver-dim uppercase text-center">
            ASSEMBLING ARCHITECTURAL CHAMBERS · PUNE, INDIA
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
