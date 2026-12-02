"use client";

import Image from "next/image";
import { INVITATION_CONTENT } from "@/lib/constants";
import { Reveal } from "./Reveal";
import { Divider } from "./Divider";

const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI0VBRTVFMCIvPjwvc3ZnPg==";

export function Invitation() {
  const lines = [
    "WE JOYFULLY INVITE YOU",
    "TO CELEBRATE THE WEDDING OF OUR BELOVED",
  ];

  return (
    <section
      id="invitation"
      className="relative py-20 sm:py-28 px-6 max-w-2xl mx-auto text-center"
    >
      <div className="space-y-2.5">
        {lines.map((line, index) => (
          <Reveal key={line} delay={index * 0.14} direction="up" distance={16}>
            <p className="text-xs sm:text-sm uppercase tracking-editorial text-sage-700 font-normal leading-relaxed">
              {line}
            </p>
          </Reveal>
        ))}
      </div>

      {/* Editorial Keepsake Frame with Arabic Names */}
      <Reveal delay={0.22} direction="up" distance={18} className="mt-10">
        <div className="flex items-center justify-center gap-4 sm:gap-8">
          <span
            dir="rtl"
            className="font-arabic text-2xl sm:text-3xl text-sage-700 select-none"
          >
            {INVITATION_CONTENT.groomArabic}
          </span>

          <div className="relative w-48 h-48 sm:w-56 sm:h-56 border border-sage-400/50 bg-cream-50 p-1.5 shadow-editorial">
            <div className="relative w-full h-full overflow-hidden">
              <Image
                src={INVITATION_CONTENT.childWeddingImage}
                alt={INVITATION_CONTENT.childWeddingAlt}
                fill
                sizes="(max-width: 640px) 192px, 224px"
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
                className="object-cover"
              />
            </div>
          </div>

          <span
            dir="rtl"
            className="font-arabic text-2xl sm:text-3xl text-sage-700 select-none"
          >
            {INVITATION_CONTENT.brideArabic}
          </span>
        </div>
      </Reveal>

      <Reveal delay={0.3} direction="up" distance={14}>
        <p className="mt-9 font-serif italic text-xl sm:text-2xl text-sage-600 leading-relaxed max-w-lg mx-auto">
          {INVITATION_CONTENT.note}
        </p>
      </Reveal>

      {/* Barakallahu Wedding Dua */}
      <Reveal delay={0.38} direction="up" distance={14} className="mt-8">
        <p
          dir="rtl"
          className="font-arabic text-xl sm:text-2xl text-sage-700 leading-relaxed"
        >
          {INVITATION_CONTENT.duaArabic}
        </p>
        <p className="mt-2.5 text-xs sm:text-sm font-light tracking-wide text-sage-600 max-w-md mx-auto">
          {INVITATION_CONTENT.duaEnglish}
        </p>
      </Reveal>

      <Divider className="mt-8" />
    </section>
  );
}
