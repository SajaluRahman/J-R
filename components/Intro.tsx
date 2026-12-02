"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BISMILLAH, HERO_CONTENT } from "@/lib/constants";

interface IntroProps {
  onComplete: () => void;
}

export function Intro({ onComplete }: IntroProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isOpening, setIsOpening] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Lock body scroll while the intro overlay is active
  useEffect(() => {
    if (!isVisible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isVisible]);

  // Auto-open after ~3.5s if the user doesn't tap, or dismiss immediately if reduced motion
  useEffect(() => {
    const delay = prefersReducedMotion ? 1200 : 3500;
    const timer = setTimeout(() => {
      handleOpen();
    }, delay);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion]);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    setTimeout(() => {
      setIsVisible(false);
      onComplete();
    }, prefersReducedMotion ? 200 : 750);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="intro-splash"
          initial={{ y: 0, opacity: 1 }}
          animate={
            isOpening
              ? { y: "-100%", opacity: 0.96 }
              : { y: 0, opacity: 1 }
          }
          exit={{ y: "-100%", opacity: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.25 : 0.8,
            ease: [0.65, 0, 0.35, 1],
          }}
          className="fixed inset-0 z-50 h-dvh-screen w-full bg-sage-400 text-cream-100 flex flex-col items-center justify-between px-6 py-10 pt-safe pb-safe overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Cover"
        >
          {/* Subtle architectural arch frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 sm:inset-8 border border-cream-300/30 rounded-t-[180px]"
          />

          {/* Top Bismillah */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 0.9, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-arabic text-xl sm:text-2xl text-cream-100 tracking-normal pt-4 z-10"
            dir="rtl"
          >
            {BISMILLAH}
          </motion.p>

          {/* Center Arch + J & R Monogram */}
          <div className="relative flex flex-col items-center justify-center z-10">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-56 h-72 sm:w-64 sm:h-80 rounded-t-full border border-cream-300/55 bg-sage-500/20 flex flex-col items-center justify-center px-6 text-center"
            >
              {/* Inner hairline arch */}
              <div
                aria-hidden="true"
                className="absolute inset-2.5 rounded-t-full border border-cream-300/25 pointer-events-none"
              />

              {/* Self-drawing monogram SVG */}
              <svg
                width="136"
                height="64"
                viewBox="0 0 136 64"
                fill="none"
                className="mb-3 text-cream-100"
                aria-hidden="true"
              >
                <motion.path
                  d="M36 14V38C36 46 30 50 24 48"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1"
                  initial={prefersReducedMotion ? false : { strokeDashoffset: 1 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.1, delay: 0.3, ease: "easeInOut" }}
                />
                <motion.path
                  d="M72 44C63 44 60 36 66 30C71 25 74 20 68 17C62 15 59 22 65 29L78 44"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray="1"
                  initial={prefersReducedMotion ? false : { strokeDashoffset: 1 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.1, delay: 0.6, ease: "easeInOut" }}
                />
                <motion.path
                  d="M92 48V16H104C111 16 114 21 114 26C114 31 110 35 103 35H92M103 35L115 48"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray="1"
                  initial={prefersReducedMotion ? false : { strokeDashoffset: 1 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.1, delay: 0.9, ease: "easeInOut" }}
                />
              </svg>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.1 }}
                className="font-serif italic text-xl sm:text-2xl text-cream-50"
              >
                {HERO_CONTENT.groomShort} &amp; {HERO_CONTENT.brideShort}
              </motion.p>
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ duration: 0.6, delay: 1.3 }}
                className="mt-2 text-[10px] uppercase tracking-widest text-cream-200"
              >
                {HERO_CONTENT.datesLine}
              </motion.p>
            </motion.div>
          </div>

          {/* Tap to Open / Skip */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="z-10 flex flex-col items-center gap-3 pb-2"
          >
            <motion.button
              type="button"
              onClick={handleOpen}
              whileTap={{ scale: 0.97 }}
              className="min-h-[44px] px-7 py-2.5 rounded-full border border-cream-200/70 bg-cream-100/10 text-cream-50 text-xs uppercase tracking-editorial hover:bg-cream-100/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cream-100"
            >
              Tap to Open
            </motion.button>
            <button
              type="button"
              onClick={handleOpen}
              className="min-h-[44px] px-4 text-[11px] uppercase tracking-widest text-cream-200/75 hover:text-cream-50 transition-colors"
            >
              Skip Intro
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
