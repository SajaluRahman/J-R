"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { EVENTS_CONTENT, WeddingEvent } from "@/lib/constants";
import { downloadEventIcs } from "@/lib/ics";
import { Reveal } from "./Reveal";
import { Divider } from "./Divider";

function AnimatedDayNumeral({ target }: { target: string }) {
  const numericTarget = parseInt(target, 10);
  const [display, setDisplay] = useState(numericTarget);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView || prefersReducedMotion || Number.isNaN(numericTarget)) {
      setDisplay(numericTarget);
      return;
    }

    const start = Math.max(1, numericTarget - 12);
    const duration = 650;
    const startTime = performance.now();

    let rafId = 0;
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (numericTarget - start) * eased);
      setDisplay(current);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, numericTarget, prefersReducedMotion]);

  return (
    <span
      ref={ref}
      className="font-serif font-light text-6xl sm:text-7xl leading-none text-sage-700 tabular-nums"
    >
      {display}
    </span>
  );
}

function EventBlock({
  event,
  index,
  single,
}: {
  event: WeddingEvent;
  index: number;
  single: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const isEven = index % 2 === 0;

  return (
    <motion.article
      initial={
        prefersReducedMotion
          ? false
          : single
          ? { opacity: 0, y: 20 }
          : { opacity: 0, x: isEven ? -20 : 20 }
      }
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex flex-col ${
        single
          ? ""
          : isEven
          ? "md:items-end md:text-right md:pr-12"
          : "md:items-start md:text-left md:pl-12 md:col-start-2"
      } items-center text-center`}
    >
      <div className="w-full max-w-sm border-t border-b border-sage-400/35 py-8 px-5 bg-cream-50/60">
        <span className="text-[11px] uppercase tracking-widest text-sage-500 block">
          {event.weekday}
        </span>

        <div
          className={`mt-3 flex items-baseline gap-3 ${
            single ? "justify-center" : "justify-center md:justify-start"
          }`}
        >
          <div
            className={`flex items-baseline gap-3 w-full ${
              single
                ? "justify-center"
                : isEven
                ? "md:justify-end"
                : "md:justify-start"
            } justify-center`}
          >
            <AnimatedDayNumeral target={event.dayNumber} />
            <div className="text-left">
              <p className="text-xs uppercase tracking-editorial text-sage-700">
                {event.monthYear}
              </p>
              <p className="text-xs tracking-wider text-sage-500 mt-0.5">
                {event.time}
              </p>
            </div>
          </div>
        </div>

        <h3 className="mt-5 font-serif text-3xl tracking-wide text-sage-800">
          {event.title}
        </h3>

        <p className="mt-1.5 text-[11px] uppercase tracking-wider text-sage-600">
          {event.fullDateLabel}
        </p>

        <p className="mt-4 text-sm font-light leading-relaxed text-sage-600">
          {event.description}
        </p>

        <div className="mt-6">
          <motion.button
            type="button"
            onClick={() => downloadEventIcs(event)}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full border border-sage-500/50 text-sage-700 text-[11px] uppercase tracking-editorial hover:bg-sage-400 hover:text-cream-50 hover:border-sage-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>Add to Calendar</span>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

export function Events() {
  const prefersReducedMotion = useReducedMotion();
  const isSingle = EVENTS_CONTENT.length === 1;

  return (
    <section
      id="events"
      className="relative py-16 sm:py-24 px-5 max-w-4xl mx-auto"
    >
      <Divider className="mb-8" />

      <Reveal className="text-center mb-14">
        <span className="text-[11px] uppercase tracking-widest text-sage-500">
          {isSingle ? "The Celebration" : "The Celebrations"}
        </span>
        <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-sage-800">
          Wedding Schedule
        </h2>
      </Reveal>

      <div className="relative">
        {!isSingle && (
          <>
            {/* Drawn vertical timeline connector on tablet/desktop */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-1/2 top-4 bottom-4 -translate-x-1/2 w-px overflow-hidden"
            >
              <motion.div
                initial={prefersReducedMotion ? false : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full bg-sage-400/45 origin-top"
              />
            </div>

            {/* Mobile vertical connector */}
            <div
              aria-hidden="true"
              className="md:hidden flex justify-center my-2"
            />
          </>
        )}

        <div
          className={
            isSingle
              ? "flex justify-center"
              : "grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-y-16 items-center"
          }
        >
          {EVENTS_CONTENT.map((event, idx) => (
            <EventBlock
              key={event.id}
              event={event}
              index={idx}
              single={isSingle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
