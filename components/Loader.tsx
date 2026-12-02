"use client";

import { AnimatePresence, motion } from "framer-motion";

export interface LoaderProps {
  progress: number;
  isReady: boolean;
}

export default function Loader({ progress, isReady }: LoaderProps) {
  return (
    <AnimatePresence>
      {!isReady && (
        <motion.div
          key="hero-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-cream-100 px-6"
          aria-live="polite"
          aria-label="Loading invitation"
        >
          <p className="font-serif italic text-2xl sm:text-3xl tracking-wide text-cream-100">
            Jasalu &amp; Rinsa
          </p>

          <div className="mt-6 w-44 h-px bg-cream-300/20 overflow-hidden">
            <div
              className="h-full bg-cream-100 transition-[width] duration-150 ease-out"
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>

          <span className="mt-3 text-[11px] uppercase tracking-widest text-cream-300/75 tabular-nums">
            {Math.round(progress)}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
