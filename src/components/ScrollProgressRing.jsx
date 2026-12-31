import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function ScrollProgressRing() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
      setProgress(pct);
      setVisible(scrollTop > 180);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress / 100);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.75, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.75, y: 16 }}
          transition={{ duration: 0.25 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={`Scroll to top (${progress}% read)`}
          title={`${progress}% scrolled — Back to top`}
          className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-white/85 dark:bg-[#260D14]/90 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.22)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.55)] border border-[#8F2841]/25 cursor-pointer"
        >
          <svg
            className="absolute inset-0 h-full w-full -rotate-90"
            viewBox="0 0 56 56"
            aria-hidden="true"
          >
            <circle
              cx="28"
              cy="28"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              className="text-[#734855]/25 dark:text-[#C596A3]/25"
            />
            <circle
              cx="28"
              cy="28"
              r={radius}
              fill="none"
              stroke="#FF2442"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              className="transition-[stroke-dashoffset] duration-150 ease-out drop-shadow-[0_0_6px_rgba(255,36,66,0.75)]"
            />
          </svg>
          <span className="relative flex flex-col items-center justify-center leading-none">
            <ArrowUp className="h-4 w-4 text-[#1F0B0E] dark:text-white transition-transform group-hover:-translate-y-0.5 group-hover:text-[#FF2442]" />
            <span className="mt-0.5 font-mono text-[8px] font-semibold text-[#734855] dark:text-[#C596A3] tabular-nums">
              {progress}%
            </span>
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
