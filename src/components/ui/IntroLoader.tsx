import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroLoaderProps {
  onComplete: () => void;
  reducedMotion?: boolean;
}

export const IntroLoader: React.FC<IntroLoaderProps> = ({ onComplete, reducedMotion = false }) => {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(onComplete, 650);
    }, 2200);

    return () => clearTimeout(timer);
  }, [onComplete, reducedMotion]);

  const handleSkip = () => {
    setExiting(true);
    setTimeout(onComplete, 220);
  };

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#101010] flex flex-col items-center justify-between px-6 py-10 select-none"
          role="status"
          aria-label="Opening Scene — The Cinema Universe"
        >
          {/* Minimal Production Slate Top */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="w-full max-w-6xl flex items-center justify-between font-mono text-[10px] tracking-[0.3em] text-[#A5A19A] uppercase"
          >
            <span>THE CINEMA UNIVERSE · REEL 01</span>
            <button
              type="button"
              onClick={handleSkip}
              className="text-[#C8B89A] hover:text-[#F4F0E8] transition-colors"
            >
              SKIP &rarr;
            </button>
          </motion.div>

          {/* Center Title Reveal */}
          <div className="my-auto text-center max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25 }}
              className="font-mono text-[10px] sm:text-xs tracking-[0.38em] text-[#C8B89A] uppercase mb-5"
            >
              A PERSONAL PRODUCTION BY ANURADHA GAUR
            </motion.p>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-5xl sm:text-7xl md:text-8xl font-normal tracking-[0.14em] text-[#F4F0E8] uppercase"
              >
                ANURADHA
              </motion.h1>
            </div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="h-px w-48 mx-auto mt-6 bg-gradient-to-r from-transparent via-[#C8B89A] to-transparent origin-center"
            />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="font-mono text-[10px] tracking-[0.28em] text-[#A5A19A]/70 uppercase"
          >
            OPENING SCENE · INDIA
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
