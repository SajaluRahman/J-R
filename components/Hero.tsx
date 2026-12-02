"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type AnimationPlaybackControls,
} from "framer-motion";
import FrameCanvas from "./FrameCanvas";
import Loader from "./Loader";

export interface HeroProps {
  /** Ordered list of public frame URLs resolved on the server. */
  frames: string[];
  /** Duration in seconds to auto-play the image sequence after tapping. */
  playDurationSeconds?: number;
}

/**
 * Reusable tap-to-play Hero component.
 * Displays frame 0 with a centered "Tap here" button. Tapping plays the
 * full canvas image sequence at a gentle pace and rests on the final frame.
 */
export default function Hero({ frames, playDurationSeconds = 5 }: HeroProps) {
  const animRef = useRef<AnimationPlaybackControls | null>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const progress = useMotionValue(0);
  const [status, setStatus] = useState<"idle" | "playing" | "completed">("idle");

  const [loadState, setLoadState] = useState<{
    progress: number;
    isReady: boolean;
  }>({
    progress: frames.length === 0 ? 100 : 0,
    isReady: frames.length === 0,
  });

  const handleLoadProgress = useCallback(
    (pct: number, isReady: boolean) => {
      setLoadState((prev) => {
        if (prev.isReady && !isReady) return prev;
        if (prev.progress === pct && prev.isReady === isReady) return prev;
        return { progress: pct, isReady };
      });
    },
    []
  );

  const handleTap = useCallback(() => {
    if (status === "playing") return;

    if (prefersReducedMotion || frames.length <= 1) {
      progress.set(1);
      setStatus("completed");
      return;
    }

    setStatus("playing");
    progress.set(0);

    animRef.current?.stop();
    animRef.current = animate(progress, 1, {
      duration: playDurationSeconds,
      ease: "linear",
      onComplete: () => {
        setStatus("completed");
      },
    });
  }, [frames.length, playDurationSeconds, prefersReducedMotion, progress, status]);

  useEffect(() => {
    return () => {
      animRef.current?.stop();
    };
  }, []);

  return (
    <>
      <Loader progress={loadState.progress} isReady={loadState.isReady} />

      <section
        id="top"
        className="relative h-screen w-full overflow-hidden bg-[#050505]"
      >
        <FrameCanvas
          frames={frames}
          progress={progress}
          onLoadProgress={handleLoadProgress}
          reducedMotion={prefersReducedMotion}
        />

        {/* Centered "Tap here" trigger */}
        <AnimatePresence>
          {loadState.isReady && status === "idle" && (
            <motion.div
              key="tap-here-trigger"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 z-20 flex items-center justify-center"
            >
              <button
                type="button"
                onClick={handleTap}
                aria-label="Tap here to begin"
                className="group relative inline-flex cursor-pointer items-center gap-3 rounded-full border border-white/20 bg-black/45 px-7 py-3.5 text-xs font-medium tracking-[0.24em] text-white/90 uppercase shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:scale-[1.03] hover:border-white/40 hover:bg-black/60 active:scale-[0.98]"
              >
                <span className="relative flex h-2.5 w-2.5">
                  {!prefersReducedMotion && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0050FF] opacity-75" />
                  )}
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#0050FF]" />
                </span>
                Tap here
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* "Scroll down" hint after sequence completes */}
        <AnimatePresence>
          {status === "completed" && (
            <motion.a
              key="scroll-down-hint"
              href="#journey"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Scroll down to continue"
              className="absolute bottom-7 inset-x-0 z-20 mx-auto flex w-fit min-h-[44px] flex-col items-center justify-center px-5 py-2 text-black/85 hover:text-black transition-colors"
            >
              <span className="text-[10px] font-medium uppercase tracking-[0.26em]">
                Scroll down
              </span>
              <motion.svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="mt-1.5"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </motion.svg>
            </motion.a>
          )}
        </AnimatePresence>

        {/* "Scroll down" hint after sequence completes */}
        <AnimatePresence>
          {status === "completed" && (
            <motion.a
              key="scroll-down-hint"
              href="#journey"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Scroll down to continue"
              className="absolute bottom-7 inset-x-0 z-20 mx-auto flex w-fit min-h-[44px] flex-col items-center justify-center px-5 py-2 text-black/85 hover:text-black transition-colors"
            >
              <span className="text-[10px] font-medium uppercase tracking-[0.26em]">
                Scroll down
              </span>
              <motion.svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="mt-1.5"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </motion.svg>
            </motion.a>
          )}
        </AnimatePresence>
      </section>
    </>
  );
}
