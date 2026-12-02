"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { VENUE_CONTENT } from "@/lib/constants";
import { Reveal } from "./Reveal";
import { Divider } from "./Divider";

const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjUwMCIgZmlsbD0iI0VBRTVFMCIvPjwvc3ZnPg==";

export function Venue() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(VENUE_CONTENT.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="venue"
      className="py-16 sm:py-24 px-5 max-w-4xl mx-auto"
    >
      <Divider className="mb-8" />

      <Reveal className="text-center mb-12">
        <span className="text-[11px] uppercase tracking-widest text-sage-500">
          {VENUE_CONTENT.heading}
        </span>
        <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-sage-800">
          {VENUE_CONTENT.name}
        </h2>
        <p className="mt-3 text-xs sm:text-sm uppercase tracking-editorial text-sage-600">
          {VENUE_CONTENT.addressLine1}
        </p>
        <p className="mt-1 text-xs sm:text-sm uppercase tracking-editorial text-sage-600">
          {VENUE_CONTENT.addressLine2}
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
        {/* Arch-framed Venue Photo */}
        <Reveal direction="right" distance={20} className="flex justify-center">
          <div className="relative w-64 sm:w-72 aspect-[4/5] rounded-t-full overflow-hidden border border-sage-400/40 bg-cream-200 p-2 shadow-editorial">
            <div className="relative w-full h-full rounded-t-full overflow-hidden">
              <Image
                src={VENUE_CONTENT.image}
                alt={VENUE_CONTENT.imageAlt}
                fill
                sizes="(max-width: 768px) 256px, 288px"
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        {/* Map + Actions + How to Reach */}
        <Reveal direction="left" distance={20} className="flex flex-col gap-5">
          <div className="w-full aspect-[4/3] border border-sage-400/40 bg-cream-200 overflow-hidden shadow-card">
            <iframe
              title="Alma Convention Center Map"
              src={VENUE_CONTENT.embedMapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0 grayscale-[25%] contrast-[0.95]"
              allowFullScreen
            />
          </div>

          {/* Action Buttons (all >= 44px touch target) */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
            <motion.a
              href={VENUE_CONTENT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full bg-sage-400 text-cream-50 text-[11px] uppercase tracking-editorial hover:bg-sage-500 transition-colors"
            >
              Get Directions
            </motion.a>

            <motion.button
              type="button"
              onClick={handleCopyAddress}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full border border-sage-500/45 text-sage-700 text-[11px] uppercase tracking-editorial hover:bg-sage-100 transition-colors"
            >
              {copied ? "Address Copied" : "Copy Address"}
            </motion.button>

            <motion.a
              href={VENUE_CONTENT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full border border-sage-400/40 text-sage-600 text-[11px] uppercase tracking-editorial hover:bg-sage-100 transition-colors"
            >
              Open in Maps
            </motion.a>
          </div>

          {/* Editable How to Reach note */}
          <div className="border-t border-sage-400/25 pt-4 text-center md:text-left">
            <h3 className="text-[11px] uppercase tracking-widest text-sage-500">
              {VENUE_CONTENT.howToReachTitle}
            </h3>
            <p className="mt-2 text-sm font-light leading-relaxed text-sage-600">
              {VENUE_CONTENT.howToReachNote}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
