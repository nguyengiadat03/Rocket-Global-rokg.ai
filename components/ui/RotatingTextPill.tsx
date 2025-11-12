import { AnimatePresence, motion } from 'framer-motion';
import React, { useEffect, useMemo, useRef, useState } from 'react';

interface Props {
  staticText: string;
  rotating: string[];
  intervalMs?: number;
  className?: string;
}

const RotatingTextPill: React.FC<Props> = ({
  staticText,
  rotating,
  intervalMs = 2000,
  className = ''
}) => {
  const [idx, setIdx] = useState(0);
  // FIX: Replaced NodeJS.Timeout with number, which is the correct return type for setInterval in a browser environment.
  const timer = useRef<number | null>(null);
  const reduced = useMemo(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  []);

  useEffect(() => {
    if (reduced || rotating.length <= 1) return;
    timer.current = setInterval(() => setIdx((i) => (i + 1) % rotating.length), intervalMs);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [intervalMs, rotating.length, reduced]);

  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-2 ${className}`} aria-live="polite">
      <span className="text-3xl md:text-5xl font-extrabold tracking-tight text-white font-poppins">
        {staticText}
      </span>
      <div className="relative inline-flex items-center justify-center rounded-xl px-4 py-1 md:px-5 md:py-2 text-white font-extrabold text-3xl md:text-5xl 
        bg-white/10 backdrop-blur-sm border border-tech-green/50 min-h-[50px] md:min-h-[72px]">
        <AnimatePresence mode="wait">
          <motion.span
            key={idx}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="whitespace-nowrap drop-shadow-md text-center font-poppins"
          >
            {rotating[idx]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default RotatingTextPill;