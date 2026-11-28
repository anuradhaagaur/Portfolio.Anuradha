import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroLoaderProps {
  onComplete: () => void;
  reducedMotion?: boolean;
}

export const IntroLoader: React.FC<IntroLoaderProps> = ({ onComplete, reducedMotion = false }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 1750;
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        frameId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        setTimeout(onComplete, 500);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#050507] flex flex-col items-center justify-center px-6 select-none"
          role="status"
          aria-label="Initializing The Impossible Space"
        >
          {/* Architectural Aperture Emblem */}
          <div className="relative w-32 h-32 mb-8 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-portal/40 border-t-gold/80"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-3 border border-ether/35 rotate-45"
            />
            <span className="font-serif text-2xl font-bold tracking-widest text-ivory">AG</span>
          </div>

          <p className="font-mono text-[11px] tracking-[0.38em] text-portal-electric uppercase mb-3 text-center">
            ENTERING THE IMPOSSIBLE SPACE
          </p>
          <h2 className="font-serif text-xl sm:text-2xl tracking-[0.22em] text-ivory uppercase text-center mb-6">
            ANURADHA GAUR
          </h2>

          {/* Calibration Bar */}
          <div className="w-60 h-px bg-graphite-border relative overflow-hidden mb-3">
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-portal via-ether-muted to-gold transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center gap-6 font-mono text-[10px] text-silver-dim tracking-widest">
            <span>GEOMETRY CALIBRATION · {progress}%</span>
            <button
              type="button"
              onClick={() => {
                setExiting(true);
                setTimeout(onComplete, 180);
              }}
              className="text-lavender-light hover:text-gold underline underline-offset-4 transition-colors"
            >
              SKIP
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
