import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { profileData } from '../data/portfolioData';

const pieces = [
  { id: 'tl', fromX: -36, fromY: -36, bg: 'bg-[#3A111D]', border: 'border-[#8F2841]/70', label: 'S' },
  { id: 'tr', fromX: 36, fromY: -36, bg: 'bg-[#260D14]', border: 'border-[#FF2442]/65', label: 'R' },
  { id: 'bl', fromX: -36, fromY: 36, bg: 'bg-[#260D14]', border: 'border-[#FF2442]/55', label: 'AI' },
  { id: 'br', fromX: 36, fromY: 36, bg: 'bg-[#FF2442]', border: 'border-[#FF2442]', label: 'FS' },
];

export default function Preloader({ onComplete }) {
  const [phase, setPhase] = useState(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done';
    return 'playing';
  });
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    if (phase === 'done') {
      onComplete?.();
      return;
    }

    // StrictMode-safe timers: no sessionStorage write before exit,
    // so React 19 double-mount NEVER leaves the overlay stuck.
    const tLock = window.setTimeout(() => setLocked(true), 420);
    const tExit = window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 980);

    return () => {
      window.clearTimeout(tLock);
      window.clearTimeout(tExit);
    };
  }, [phase, onComplete]);

  return (
    <AnimatePresence>
      {phase === 'playing' && (
        <motion.div
          key="puzzle-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#16080A] px-6 select-none overflow-hidden pointer-events-none"
          role="status"
          aria-label="Loading portfolio"
        >
          <div className="pointer-events-none absolute h-[280px] w-[280px] rounded-full bg-[#FF2442]/18 blur-[90px]" />

          {/* Fast 2x2 interlocking puzzle snap */}
          <motion.div
            animate={locked ? { scale: [1, 1.05, 1] } : { scale: 1 }}
            transition={{ duration: 0.25 }}
            className={`relative grid grid-cols-2 gap-1.5 rounded-3xl p-2 ${
              locked ? 'shadow-[0_0_40px_rgba(255,36,66,0.45)]' : ''
            }`}
          >
            {pieces.map((p, idx) => (
              <motion.div
                key={p.id}
                initial={{ x: p.fromX, y: p.fromY, opacity: 0, scale: 0.85 }}
                animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 340,
                  damping: 24,
                  delay: idx * 0.04,
                }}
                className={`relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl border ${p.bg} ${p.border}`}
              >
                <span className="font-display text-sm font-bold tracking-wider text-white">
                  {p.label}
                </span>
                {idx === 0 && (
                  <span className="absolute -right-1 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-[#FF2442] z-10" />
                )}
                {idx === 3 && (
                  <span className="absolute left-1/2 -top-1 -translate-x-1/2 h-2 w-2 rounded-full bg-[#FF2442] z-10" />
                )}
              </motion.div>
            ))}

            {locked && (
              <motion.div
                initial={{ opacity: 0.85, scale: 0.94 }}
                animate={{ opacity: 0, scale: 1.35 }}
                transition={{ duration: 0.42, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-0 rounded-3xl border-2 border-[#FF2442]"
              />
            )}
          </motion.div>

          <p className="mt-5 font-display text-base sm:text-lg font-bold tracking-[0.22em] text-white">
            {profileData.wordmark}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
