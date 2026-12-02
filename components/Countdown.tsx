"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { COUNTDOWN_DONE_MESSAGE, COUNTDOWN_TARGET_ISO } from "@/lib/constants";
import { Reveal } from "./Reveal";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

function getTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, completed: false };
}

function FlipDigit({ value, label }: { value: string; label: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-14 sm:h-16 w-16 sm:w-20 flex items-center justify-center border border-sage-400/30 bg-cream-50/80 overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={
              prefersReducedMotion ? false : { y: 14, opacity: 0 }
            }
            animate={{ y: 0, opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { y: -14, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-3xl sm:text-4xl font-light text-sage-800 tabular-nums"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2.5 text-[10px] uppercase tracking-widest text-sage-500">
        {label}
      </span>
    </div>
  );
}

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft(COUNTDOWN_TARGET_ISO));
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(COUNTDOWN_TARGET_ISO));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section
      id="countdown"
      className="py-16 sm:py-20 px-5 max-w-2xl mx-auto text-center"
    >
      <Reveal>
        <span className="text-[11px] uppercase tracking-widest text-sage-500">
          Counting the Days
        </span>
        <h2 className="mt-2 font-serif italic text-2xl sm:text-3xl text-sage-700">
          Until the Wedding
        </h2>
      </Reveal>

      <Reveal delay={0.15} className="mt-8">
        {timeLeft?.completed ? (
          <div className="py-8 px-6 border border-sage-400/35 bg-cream-50/70">
            <p className="font-serif italic text-2xl sm:text-3xl text-sage-700">
              {COUNTDOWN_DONE_MESSAGE}
            </p>
          </div>
        ) : (
          <div
            className="grid grid-cols-4 gap-3 sm:gap-5 max-w-md mx-auto"
            aria-live="polite"
          >
            <FlipDigit
              value={timeLeft ? pad(timeLeft.days) : "--"}
              label="Days"
            />
            <FlipDigit
              value={timeLeft ? pad(timeLeft.hours) : "--"}
              label="Hours"
            />
            <FlipDigit
              value={timeLeft ? pad(timeLeft.minutes) : "--"}
              label="Mins"
            />
            <FlipDigit
              value={timeLeft ? pad(timeLeft.seconds) : "--"}
              label="Secs"
            />
          </div>
        )}
      </Reveal>
    </section>
  );
}
