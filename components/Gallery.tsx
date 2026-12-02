"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { GALLERY_ITEMS } from "@/lib/constants";
import { Reveal } from "./Reveal";
import { Divider } from "./Divider";
import { Lightbox } from "./Lightbox";

const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iI0VBRTVFMCIvPjwvc3ZnPg==";

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="gallery"
      className="py-16 sm:py-24 px-5 max-w-4xl mx-auto"
    >
      <Divider className="mb-8" />

      <Reveal className="text-center mb-10 sm:mb-14">
        <span className="text-[11px] uppercase tracking-widest text-sage-500">
          Keepsakes
        </span>
        <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-sage-800">
          Our Moments
        </h2>
        <p className="mt-2 text-xs text-sage-500 md:hidden">
          Swipe to explore · Tap to view
        </p>
      </Reveal>

      {/* Mobile: Swipeable horizontal snap carousel */}
      <div className="md:hidden -mx-5 px-5 flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4">
        {GALLERY_ITEMS.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            whileTap={{ scale: 0.98 }}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.25) }}
            className="snap-center shrink-0 w-[72vw] max-w-[280px] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
            aria-label={`Open ${item.caption}`}
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden border border-sage-400/35 bg-cream-200 p-1.5 shadow-card">
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="72vw"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className="object-cover"
                />
              </div>
            </div>
            <p className="mt-2.5 font-serif italic text-sm text-sage-600 text-center">
              {item.caption}
            </p>
          </motion.button>
        ))}
      </div>

      {/* Tablet / Desktop: Editorial Masonry Columns */}
      <div className="hidden md:block columns-2 lg:columns-3 gap-5 space-y-5">
        {GALLERY_ITEMS.map((item, idx) => {
          const aspectClass =
            item.aspect === "portrait"
              ? "aspect-[3/4]"
              : item.aspect === "landscape"
              ? "aspect-[4/3]"
              : "aspect-square";

          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              whileTap={{ scale: 0.98 }}
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }
              }
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.65,
                delay: (idx % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group block w-full break-inside-avoid text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
              aria-label={`Open ${item.caption}`}
            >
              <div
                className={`relative ${aspectClass} w-full overflow-hidden border border-sage-400/35 bg-cream-200 p-1.5 shadow-card`}
              >
                <div className="relative w-full h-full overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 45vw, 30vw"
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL}
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
              <p className="mt-2 font-serif italic text-sm text-sage-600 text-center">
                {item.caption}
              </p>
            </motion.button>
          );
        })}
      </div>

      <Lightbox
        items={GALLERY_ITEMS}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}
