"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { BISMILLAH, HERO_CONTENT, VENUE_CONTENT } from "@/lib/constants";

const STARS = [
  { cx: 12, cy: 8, r: 0.35, dur: 3.2, delay: 0 },
  { cx: 24, cy: 14, r: 0.25, dur: 4.1, delay: 0.6 },
  { cx: 38, cy: 6, r: 0.4, dur: 3.6, delay: 1.1 },
  { cx: 52, cy: 11, r: 0.28, dur: 4.4, delay: 0.3 },
  { cx: 68, cy: 7, r: 0.35, dur: 3.0, delay: 1.4 },
  { cx: 84, cy: 13, r: 0.3, dur: 3.8, delay: 0.8 },
  { cx: 18, cy: 22, r: 0.28, dur: 4.2, delay: 1.7 },
  { cx: 31, cy: 19, r: 0.22, dur: 3.5, delay: 0.2 },
  { cx: 47, cy: 24, r: 0.32, dur: 4.0, delay: 1.2 },
  { cx: 62, cy: 18, r: 0.25, dur: 3.3, delay: 0.5 },
  { cx: 77, cy: 23, r: 0.38, dur: 4.5, delay: 1.5 },
  { cx: 90, cy: 20, r: 0.25, dur: 3.7, delay: 0.9 },
  { cx: 8, cy: 30, r: 0.22, dur: 3.9, delay: 1.3 },
  { cx: 27, cy: 29, r: 0.3, dur: 4.3, delay: 0.4 },
  { cx: 56, cy: 28, r: 0.24, dur: 3.4, delay: 1.8 },
  { cx: 72, cy: 31, r: 0.32, dur: 4.1, delay: 0.7 },
  { cx: 42, cy: 14, r: 0.2, dur: 3.6, delay: 1.0 },
  { cx: 82, cy: 33, r: 0.25, dur: 3.8, delay: 0.1 },
];

export function Journey() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress: rawScrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const scrollYProgress = useSpring(rawScrollYProgress, {
    stiffness: 420,
    damping: 42,
    mass: 0.3,
    restDelta: 0.001,
  });

  // ── Scene 1 (0.00–0.22): Sky, stars, moon, Bismillah ──────────────
  const skyLayerOpacity = useTransform(scrollYProgress, [0, 0.55, 0.78], [1, 0.95, 0]);
  const starsOpacity = useTransform(scrollYProgress, [0, 0.22, 0.38], [1, 0.8, 0]);
  const moonY = useTransform(scrollYProgress, [0, 0.35], [0, -60]);
  const moonOpacity = useTransform(scrollYProgress, [0, 0.25, 0.42], [1, 0.9, 0]);
  const skyTextOpacity = useTransform(
    scrollYProgress,
    [0.02, 0.08, 0.18, 0.25],
    [0, 1, 1, 0]
  );
  const skyTextY = useTransform(scrollYProgress, [0.02, 0.25], [16, -24]);

  // ── Clouds (parallax + parting in Scene 2) ────────────────────────
  const cloudLeftX = useTransform(scrollYProgress, [0, 0.22, 0.44], [0, -18, -110]);
  const cloudRightX = useTransform(scrollYProgress, [0, 0.22, 0.44], [0, 18, 110]);
  const cloudScale = useTransform(scrollYProgress, [0.18, 0.44], [1, 1.45]);
  const cloudsOpacity = useTransform(scrollYProgress, [0, 0.25, 0.44], [0.9, 0.85, 0]);

  // ── Scene 2 (0.22–0.45): Descent, birds, rising horizon ───────────
  const birdsX = useTransform(scrollYProgress, [0.2, 0.46], [-60, 90]);
  const birdsY = useTransform(scrollYProgress, [0.2, 0.46], [24, -20]);
  const birdsOpacity = useTransform(
    scrollYProgress,
    [0.2, 0.28, 0.4, 0.48],
    [0, 0.8, 0.8, 0]
  );

  // ── Scene 3 (0.45–0.65): Mosque exterior & push-in ────────────────
  const mosqueY = useTransform(scrollYProgress, [0.22, 0.45, 0.65], [180, 0, -12]);
  const mosqueScale = useTransform(
    scrollYProgress,
    [0.22, 0.45, 0.65, 0.8],
    [0.62, 1, 1.28, 2.35]
  );
  const mosqueOpacity = useTransform(
    scrollYProgress,
    [0.22, 0.34, 0.72, 0.82],
    [0, 1, 1, 0]
  );

  // Sequential window gold glow
  const winGlow1 = useTransform(scrollYProgress, [0.45, 0.5], [0.15, 0.95]);
  const winGlow2 = useTransform(scrollYProgress, [0.49, 0.55], [0.15, 0.95]);
  const winGlow3 = useTransform(scrollYProgress, [0.53, 0.59], [0.15, 0.95]);

  // ── Scene 4 (0.65–0.82): Door opening & threshold zoom ────────────
  const doorLeftX = useTransform(scrollYProgress, [0.64, 0.76], [0, -34]);
  const doorRightX = useTransform(scrollYProgress, [0.64, 0.76], [0, 34]);
  const doorGlowOpacity = useTransform(scrollYProgress, [0.6, 0.72, 0.84], [0, 0.9, 0.3]);

  // ── Scene 5 (0.82–1.00): Inside the mosque & invitation reveal ───
  const interiorOpacity = useTransform(scrollYProgress, [0.72, 0.84, 1], [0, 1, 1]);
  const interiorScale = useTransform(scrollYProgress, [0.74, 0.95], [0.92, 1]);
  const revealOpacity = useTransform(scrollYProgress, [0.82, 0.9, 1], [0, 1, 1]);
  const revealY = useTransform(scrollYProgress, [0.82, 0.92], [24, 0]);

  // ── Scroll hint & progress indicator ──────────────────────────────
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  if (prefersReducedMotion) {
    return (
      <section
        id="journey"
        aria-label="The Journey"
        className="bg-cream-100 px-6 py-20 text-center"
      >
        <div className="mx-auto max-w-md space-y-10 border border-sage-400/35 bg-cream-50/80 p-8">
          <div>
            <p className="font-arabic text-2xl text-sage-700" dir="rtl">
              {BISMILLAH}
            </p>
            <p className="mt-2 text-xs uppercase tracking-widest text-sage-500">
              A journey to our beginning
            </p>
          </div>
          <div className="h-px w-16 mx-auto bg-sage-400/40" />
          <div>
            <p className="text-[11px] uppercase tracking-widest text-sage-500">
              Together in Faith
            </p>
            <h2 className="mt-2 font-serif text-3xl text-sage-800">
              {HERO_CONTENT.groomShort}{" "}
              <span className="font-script text-sage-500">&amp;</span>{" "}
              {HERO_CONTENT.brideShort}
            </h2>
            <p className="mt-2 text-xs uppercase tracking-editorial text-sage-600">
              {HERO_CONTENT.datesLine} · {VENUE_CONTENT.name}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="journey"
      ref={containerRef}
      aria-label="The Journey"
      className="relative h-[260vh] w-full"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-cream-100">
        {/* Scene 1–2 Dawn/Dusk Sky Gradient Backdrop */}
        <motion.div
          style={{ opacity: skyLayerOpacity }}
          className="absolute inset-0 bg-gradient-to-b from-[#2E3340] via-[#6B6F68] to-[#DDD8D3]"
        />

        {/* Scene 5 Warm Sanctuary Interior Backdrop */}
        <motion.div
          style={{ opacity: interiorOpacity }}
          className="absolute inset-0 bg-gradient-to-b from-[#EAE5E0] via-[#F4F1ED] to-[#DDD8D3]"
        />

        {/* Twinkling Stars & Crescent Moon */}
        <motion.div
          style={{ opacity: starsOpacity, y: moonY }}
          className="pointer-events-none absolute inset-0"
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="xMidYMin slice"
            className="h-full w-full"
            aria-hidden="true"
          >
            {STARS.map((star, idx) => (
              <motion.circle
                key={idx}
                cx={star.cx}
                cy={star.cy}
                r={star.r}
                fill="#F4F1ED"
                animate={{ opacity: [0.25, 0.9, 0.25] }}
                transition={{
                  duration: star.dur,
                  delay: star.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </svg>
        </motion.div>

        <motion.div
          style={{ opacity: moonOpacity, y: moonY }}
          className="pointer-events-none absolute top-[12%] right-[16%] sm:right-[24%]"
          aria-hidden="true"
        >
          <div className="relative flex items-center justify-center">
            <div className="absolute h-20 w-20 rounded-full bg-[#C9B48A]/20 blur-md" />
            <svg width="42" height="42" viewBox="0 0 48 48" fill="none">
              <path
                d="M32 34C23.5 34 17 27.5 17 19C17 14.3 19.1 10.1 22.4 7.3C14.7 8.4 9 15 9 23C9 31.8 16.2 39 25 39C31 39 36.3 35.6 38.9 30.6C36.8 32.7 34.5 34 32 34Z"
                fill="#F4F1ED"
                fillOpacity="0.92"
              />
            </svg>
          </div>
        </motion.div>

        {/* Scene 1 Copy: Bismillah & Journey intro */}
        <motion.div
          style={{ opacity: skyTextOpacity, y: skyTextY }}
          className="pointer-events-none absolute inset-x-0 top-[28%] z-20 flex flex-col items-center px-6 text-center"
        >
          <p
            className="font-arabic text-2xl sm:text-3xl text-cream-50 drop-shadow-sm"
            dir="rtl"
          >
            {BISMILLAH}
          </p>
          <p className="mt-3 text-[11px] uppercase tracking-widest text-cream-200">
            A journey to our beginning
          </p>
        </motion.div>

        {/* Layered Drifting & Parting Clouds */}
        <motion.div
          style={{
            x: cloudLeftX,
            scale: cloudScale,
            opacity: cloudsOpacity,
            willChange: "transform, opacity",
          }}
          className="pointer-events-none absolute inset-x-0 top-[36%] z-10 flex justify-start"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 320 120"
            className="w-[82vw] max-w-[440px] text-cream-200/75"
            fill="currentColor"
          >
            <path d="M20 96C10 96 4 89 4 80C4 72 11 65 20 65C24 50 38 40 55 40C72 40 86 50 91 63C97 58 105 55 114 55C132 55 147 69 148 86C155 87 160 91 160 96H20Z" />
          </svg>
        </motion.div>

        <motion.div
          style={{
            x: cloudRightX,
            scale: cloudScale,
            opacity: cloudsOpacity,
            willChange: "transform, opacity",
          }}
          className="pointer-events-none absolute inset-x-0 top-[44%] z-10 flex justify-end"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 320 120"
            className="w-[85vw] max-w-[460px] text-sage-200/70"
            fill="currentColor"
          >
            <path d="M130 98C122 98 116 92 116 84C116 76 123 70 132 70C138 54 154 43 173 43C192 43 208 54 214 69C220 64 228 61 237 61C255 61 270 75 271 91C278 92 283 94 283 98H130Z" />
          </svg>
        </motion.div>

        {/* Scene 2 Birds */}
        <motion.div
          style={{
            x: birdsX,
            y: birdsY,
            opacity: birdsOpacity,
            willChange: "transform, opacity",
          }}
          className="pointer-events-none absolute top-[34%] left-[25%] z-10"
          aria-hidden="true"
        >
          <svg width="160" height="60" viewBox="0 0 160 60" fill="none">
            <path
              d="M12 24C16 19 21 19 25 23C29 19 34 19 38 24"
              stroke="#5F6153"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M52 14C55 10 59 10 62 13C65 10 69 10 72 14"
              stroke="#5F6153"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M88 30C92 25 97 25 101 29C105 25 110 25 114 30"
              stroke="#5F6153"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <path
              d="M124 18C127 15 130 15 133 18C136 15 139 15 142 18"
              stroke="#5F6153"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>

        {/* Scene 3 & 4: Detailed Mosque Elevation + Opening Doors */}
        <motion.div
          style={{
            y: mosqueY,
            scale: mosqueScale,
            opacity: mosqueOpacity,
            willChange: "transform, opacity",
          }}
          className="pointer-events-none absolute inset-0 z-10 flex items-end justify-center pb-[8vh]"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 400 380"
            className="w-[96vw] max-w-[520px] h-auto"
            fill="none"
          >
            {/* Left Minaret */}
            <rect x="64" y="128" width="24" height="172" fill="#8D8F7E" />
            <rect x="60" y="160" width="32" height="6" fill="#5F6153" />
            <path d="M64 128C64 108 76 96 76 96C76 96 88 108 88 128H64Z" fill="#5F6153" />
            <line x1="76" y1="86" x2="76" y2="96" stroke="#C9B48A" strokeWidth="1.5" />

            {/* Right Minaret */}
            <rect x="312" y="128" width="24" height="172" fill="#8D8F7E" />
            <rect x="308" y="160" width="32" height="6" fill="#5F6153" />
            <path d="M312 128C312 108 324 96 324 96C324 96 336 108 336 128H312Z" fill="#5F6153" />
            <line x1="324" y1="86" x2="324" y2="96" stroke="#C9B48A" strokeWidth="1.5" />

            {/* Central Grand Dome */}
            <path
              d="M126 154C126 92 200 54 200 54C200 54 274 92 274 154H126Z"
              fill="#5F6153"
            />
            <line x1="200" y1="36" x2="200" y2="54" stroke="#C9B48A" strokeWidth="1.8" />
            <path
              d="M203 33C200 33 198 31 198 28.5C198 26.5 199.5 25 201 24.5C198 24.5 196 26.5 196 29C196 31.8 198.2 34 201 34C202.5 34 203.8 33.4 204.6 32.5C204.1 32.8 203.6 33 203 33Z"
              fill="#C9B48A"
            />

            {/* Main Facade */}
            <rect x="96" y="154" width="208" height="146" fill="#DDD8D3" stroke="#5F6153" strokeWidth="1.2" />
            <rect x="92" y="150" width="216" height="8" fill="#8D8F7E" />

            {/* Left & Right Lattice Windows (glow gold sequentially) */}
            <motion.rect
              x="114"
              y="186"
              width="28"
              height="46"
              rx="14"
              fill="#C9B48A"
              style={{ opacity: winGlow1 }}
            />
            <rect
              x="114"
              y="186"
              width="28"
              height="46"
              rx="14"
              stroke="#5F6153"
              strokeWidth="1.2"
            />

            <motion.rect
              x="258"
              y="186"
              width="28"
              height="46"
              rx="14"
              fill="#C9B48A"
              style={{ opacity: winGlow2 }}
            />
            <rect
              x="258"
              y="186"
              width="28"
              height="46"
              rx="14"
              stroke="#5F6153"
              strokeWidth="1.2"
            />

            {/* Upper Clerestory Arch Window */}
            <motion.circle
              cx="200"
              cy="176"
              r="11"
              fill="#C9B48A"
              style={{ opacity: winGlow3 }}
            />
            <circle cx="200" cy="176" r="11" stroke="#5F6153" strokeWidth="1.2" />

            {/* Central Doorway Interior Warm Glow */}
            <motion.path
              d="M164 300V232C164 206 180 194 200 194C220 194 236 206 236 232V300H164Z"
              fill="#F4E6C8"
              style={{ opacity: doorGlowOpacity }}
            />

            {/* Ornate Double Doors (slide open in Scene 4) */}
            <clipPath id="door-arch-clip">
              <path d="M164 300V232C164 206 180 194 200 194C220 194 236 206 236 232V300H164Z" />
            </clipPath>
            <g clipPath="url(#door-arch-clip)">
              <motion.g style={{ x: doorLeftX }}>
                <rect x="164" y="194" width="36" height="106" fill="#5F6153" />
                <rect x="170" y="216" width="24" height="72" stroke="#C9B48A" strokeWidth="0.9" opacity="0.7" />
              </motion.g>
              <motion.g style={{ x: doorRightX }}>
                <rect x="200" y="194" width="36" height="106" fill="#5F6153" />
                <rect x="206" y="216" width="24" height="72" stroke="#C9B48A" strokeWidth="0.9" opacity="0.7" />
              </motion.g>
            </g>

            {/* Central Arch Frame */}
            <path
              d="M164 300V232C164 206 180 194 200 194C220 194 236 206 236 232V300"
              stroke="#5F6153"
              strokeWidth="1.8"
            />

            {/* Swaying Hanging Lanterns */}
            <motion.g
              animate={{ rotate: [-3, 3, -3] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "152px 198px" }}
            >
              <line x1="152" y1="198" x2="152" y2="212" stroke="#5F6153" strokeWidth="0.9" />
              <rect x="149" y="212" width="6" height="10" rx="2" fill="#C9B48A" />
            </motion.g>
            <motion.g
              animate={{ rotate: [3, -3, 3] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "248px 198px" }}
            >
              <line x1="248" y1="198" x2="248" y2="212" stroke="#5F6153" strokeWidth="0.9" />
              <rect x="245" y="212" width="6" height="10" rx="2" fill="#C9B48A" />
            </motion.g>

            {/* Steps & Reflecting Pool */}
            <rect x="82" y="300" width="236" height="8" fill="#8D8F7E" />
            <rect x="68" y="308" width="264" height="8" fill="#5F6153" opacity="0.75" />
            <rect x="52" y="318" width="296" height="42" fill="#8D8F7E" opacity="0.22" />
            {/* Mirrored low-opacity reflection */}
            <path
              d="M126 320C126 346 200 362 200 362C200 362 274 346 274 320H126Z"
              fill="#5F6153"
              opacity="0.12"
            />
          </svg>
        </motion.div>

        {/* Scene 5: Inside the Mosque Sanctuary Arch & Invitation Reveal */}
        <motion.div
          style={{
            opacity: interiorOpacity,
            scale: interiorScale,
            willChange: "transform, opacity",
          }}
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center p-6"
        >
          <div className="relative flex h-[76vh] w-full max-w-md flex-col items-center justify-center rounded-t-full border border-sage-400/45 bg-cream-50/85 px-6 text-center shadow-editorial">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-t-full border border-[#C9B48A]/45"
            />

            <motion.div
              style={{ opacity: revealOpacity, y: revealY }}
              className="relative z-10 flex flex-col items-center"
            >
              <span className="text-[10px] uppercase tracking-widest text-sage-500">
                Blessed Union
              </span>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-light text-sage-800">
                {HERO_CONTENT.groomShort}
                <span className="mx-2 font-script text-3xl sm:text-4xl text-[#C9B48A]">
                  &amp;
                </span>
                {HERO_CONTENT.brideShort}
              </h2>
              <div className="my-5 h-px w-16 bg-[#C9B48A]/70" />
              <p className="text-xs uppercase tracking-editorial text-sage-700">
                {HERO_CONTENT.datesLine}
              </p>
              <p className="mt-2 text-[11px] uppercase tracking-widest text-sage-500">
                {VENUE_CONTENT.name}
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Right-edge Vertical Scroll Progress Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 z-30 h-28 w-px bg-sage-400/25 overflow-hidden"
        >
          <motion.div
            style={{ scaleY: scrollYProgress, willChange: "transform" }}
            className="h-full w-full origin-top bg-[#C9B48A]"
          />
        </div>

        {/* Initial Scroll Hint */}
        <motion.div
          style={{ opacity: scrollHintOpacity }}
          className="pointer-events-none absolute bottom-8 inset-x-0 z-30 flex flex-col items-center text-cream-100"
        >
          <span className="text-[10px] uppercase tracking-widest">
            Scroll to enter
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
            className="mt-1.5"
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </motion.svg>
        </motion.div>
      </div>
    </section>
  );
}

export default Journey;
