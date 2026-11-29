import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

interface PreloaderProps {
  onComplete: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    let assetsReady = false;
    const preloadAssets = async () => {
      const tasks: Promise<unknown>[] = [];

      if ('fonts' in document) {
        tasks.push(document.fonts.ready);
      }

      const img = new Image();
      img.src = PROFILE.portraitPath;
      tasks.push(
        new Promise((resolve) => {
          img.onload = resolve;
          img.onerror = resolve;
        })
      );

      await Promise.allSettled(tasks);
      assetsReady = true;
    };

    preloadAssets();

    let current = 0;
    const timer = window.setInterval(() => {
      const cap = assetsReady ? 100 : 88;
      const step = current < 50 ? 4 : current < 82 ? 3 : 2;
      current = Math.min(cap, current + step);
      setProgress(current);

      if (current >= 100) {
        window.clearInterval(timer);
        window.setTimeout(() => {
          setIsExiting(true);
          window.setTimeout(() => {
            document.body.style.overflow = '';
            onComplete();
          }, 680);
        }, 220);
      }
    }, 28);

    return () => {
      window.clearInterval(timer);
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  const statusText =
    progress < 35
      ? 'INITIALIZING PORTFOLIO...'
      : progress < 75
        ? 'HYDRATING SYSTEM ASSETS...'
        : progress < 100
          ? 'ALMOST THERE...'
          : 'READY';

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="preloader"
          initial={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.98 }}
          transition={{ duration: 0.68, ease: EASE }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050507] text-white px-6 overflow-hidden"
        >
          {/* Ambient violet glow */}
          <div className="pointer-events-none absolute inset-0 bg-architect-grid opacity-50" />
          <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-violet-600/20 blur-[130px] animate-pulse-soft" />

          {/* Floating Faceted Violet Crystal */}
          <motion.div
            animate={{ y: [-8, 8, -8], rotate: [-2, 2, -2] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative mb-10 flex items-center justify-center"
          >
            <div className="absolute h-36 w-36 rounded-full border border-violet-500/25 animate-orbit-slow" />
            <div className="absolute h-24 w-24 rounded-full bg-violet-600/30 blur-2xl" />
            <svg width="78" height="96" viewBox="0 0 78 96" fill="none" className="relative drop-shadow-[0_0_24px_rgba(139,92,246,0.75)]">
              <defs>
                <linearGradient id="crystalA" x1="0" y1="0" x2="78" y2="96" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#E9D5FF" />
                  <stop offset="0.45" stopColor="#8B5CF6" />
                  <stop offset="1" stopColor="#3B0764" />
                </linearGradient>
                <linearGradient id="crystalB" x1="39" y1="0" x2="78" y2="62" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#C4B5FD" stopOpacity="0.95" />
                  <stop offset="1" stopColor="#5B21B6" stopOpacity="0.6" />
                </linearGradient>
              </defs>
              <polygon points="39,2 72,34 55,94 23,94 6,34" fill="url(#crystalA)" stroke="#DDD6FE" strokeWidth="1.2" strokeOpacity="0.5" />
              <polygon points="39,2 72,34 39,58" fill="url(#crystalB)" />
              <polygon points="39,2 6,34 39,58" fill="#A855F7" fillOpacity="0.35" />
              <polygon points="39,58 72,34 55,94" fill="#2E1065" fillOpacity="0.7" />
              <polygon points="39,58 6,34 23,94" fill="#4C1D95" fillOpacity="0.6" />
            </svg>
          </motion.div>

          {/* Tabular Percentage Counter */}
          <div className="relative text-center">
            <div className="font-display text-6xl sm:text-7xl font-bold tracking-tight tabular-nums text-white">
              {progress}
              <span className="text-violet-400">%</span>
            </div>
            <p className="mt-2 font-mono text-[11px] tracking-[0.28em] text-zinc-400">
              {statusText}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="relative mt-8 h-[3px] w-full max-w-md overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-violet-600 via-purple-400 to-fuchsia-300 shadow-[0_0_16px_rgba(168,85,247,0.9)]"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'linear', duration: 0.08 }}
            />
          </div>

          {/* Footer stamp */}
          <div className="absolute bottom-8 flex w-full max-w-5xl items-center justify-between px-6 font-mono text-[11px] text-zinc-500">
            <span>KOMALA L.</span>
            <span>BENGALURU, IN</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}