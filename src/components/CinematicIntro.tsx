import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Play, SkipForward } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { PortraitFrame } from './PortraitFrame';

interface CinematicIntroProps {
  onComplete: () => void;
}

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<number>(prefersReducedMotion ? 4 : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setStage(4);
      return;
    }

    const timers = [
      window.setTimeout(() => setStage(1), 350),
      window.setTimeout(() => setStage(2), 1000),
      window.setTimeout(() => setStage(3), 1550),
      window.setTimeout(() => setStage(4), 2050),
    ];

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [prefersReducedMotion]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onComplete();
      } else if (e.key === 'Enter' && stage >= 4) {
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onComplete, stage]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#050505] px-6 py-10"
      role="dialog"
      aria-modal="true"
      aria-label="Opening Cinematic Introduction"
    >
      {/* Dual emerald + crimson studio light sweep */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: [0.18, 0.42, 0.26], scale: [0.92, 1.08, 1] }}
        transition={{ duration: 3, ease: 'easeOut' }}
        className="pointer-events-none absolute top-1/2 left-1/3 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial from-[#00E676]/22 via-[#164B32]/15 to-transparent blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: [0.14, 0.34, 0.2], scale: [0.95, 1.06, 1] }}
        transition={{ duration: 3.2, ease: 'easeOut' }}
        className="pointer-events-none absolute top-1/2 left-2/3 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial from-[#FF1744]/20 via-[#B71C1C]/12 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#00E676]/35 to-transparent"
      />

      {/* Skip Intro */}
      <div className="absolute top-6 right-6 z-20">
        <button
          type="button"
          data-accent="crimson"
          onClick={onComplete}
          className="inline-flex items-center gap-2 rounded-full border border-[#B71C1C]/70 bg-[#101010]/90 px-4 py-2 text-xs font-mono tracking-wider text-white backdrop-blur-md transition hover:border-[#FF1744] hover:text-[#FF1744] hover:shadow-[0_0_22px_-6px_rgba(255,23,68,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1744]"
        >
          <span>SKIP INTRO</span>
          <SkipForward className="h-3.5 w-3.5 text-[#FF1744]" />
        </button>
      </div>

      {/* Sequence */}
      <div className="relative z-10 flex max-w-2xl flex-col items-center text-center">
        <AnimatePresence>
          {stage === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col items-center gap-3"
            >
              <div className="h-[2px] w-44 overflow-hidden rounded-full bg-[#101010]">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ duration: 0.65, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-full w-1/2 bg-gradient-to-r from-[#00E676] via-[#39FF14] to-[#FF1744]"
                />
              </div>
              <span className="font-mono text-[10px] tracking-[0.35em] text-[#A0A0A0] uppercase">
                Loading Experience
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {stage >= 1 && (
            <motion.div
              initial={{ opacity: 0, letterSpacing: '0.5em', y: 8 }}
              animate={{ opacity: 1, letterSpacing: '0.35em', y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium text-[#00E676] uppercase sm:text-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF1744] shadow-[0_0_8px_#FF1744]" />
              <span>{portfolioData.brand.signature}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {stage >= 2 && (
            <motion.h1
              initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl"
            >
              SUGAN
              <span className="bg-gradient-to-r from-[#00E676] to-[#FF1744] bg-clip-text text-transparent">
                KUMAR
              </span>
            </motion.h1>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {stage >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mt-2 flex items-center gap-3"
            >
              <span className="h-px w-8 bg-[#00E676]" />
              <span className="font-mono text-xs tracking-[0.38em] text-[#A0A0A0] uppercase sm:text-sm">
                {portfolioData.brand.roleTitle}
              </span>
              <span className="h-px w-8 bg-[#FF1744]" />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {stage >= 4 && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-col items-center gap-6"
            >
              <PortraitFrame variant="intro" />

              <button
                type="button"
                onClick={onComplete}
                autoFocus
                className="group inline-flex items-center gap-3 rounded-full border border-[#39FF14]/50 bg-[#00E676] px-7 py-3.5 text-sm font-bold tracking-wider text-[#050505] uppercase shadow-[0_0_38px_-6px_rgba(0,230,118,0.72),0_0_24px_-10px_rgba(255,23,68,0.35)] transition hover:bg-[#39FF14] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
              >
                <Play className="h-4 w-4 fill-[#050505] transition-transform group-hover:scale-110" />
                <span>PLAY PORTFOLIO</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
