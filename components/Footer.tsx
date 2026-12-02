"use client";

import { motion } from "framer-motion";
import { CLOSING_CONTENT, EVENTS_CONTENT, SITE_CONFIG } from "@/lib/constants";
import { downloadEventIcs } from "@/lib/ics";
import { Reveal } from "./Reveal";
import { Divider } from "./Divider";

export function Footer() {
  const handleShareWhatsApp = () => {
    const shareUrl =
      typeof window !== "undefined" ? window.location.href : SITE_CONFIG.url;
    const text = encodeURIComponent(
      `${CLOSING_CONTENT.whatsappMessage}\n\n${shareUrl}`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  };

  const handleSaveDate = () => {
    // Download Wedding calendar invite directly as a quick Save the Date action
    downloadEventIcs(EVENTS_CONTENT[0]);
  };

  return (
    <footer className="relative pt-12 pb-28 px-6 max-w-2xl mx-auto text-center">
      <Divider className="mb-8" />

      <Reveal>
        <p className="font-serif italic text-2xl sm:text-3xl text-sage-700 leading-relaxed max-w-md mx-auto">
          {CLOSING_CONTENT.blessingLine}
        </p>
      </Reveal>

      <Reveal delay={0.15} className="mt-12">
        <span className="text-[11px] uppercase tracking-widest text-sage-500">
          {CLOSING_CONTENT.regardsLabel}
        </span>

        <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm sm:text-base font-serif text-sage-800">
          {CLOSING_CONTENT.familyNames.map((name, idx) => (
            <li key={name} className="flex items-center gap-4">
              <span>{name}</span>
              {idx < CLOSING_CONTENT.familyNames.length - 1 && (
                <span aria-hidden="true" className="text-sage-400 text-xs">
                  ·
                </span>
              )}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal
        delay={0.25}
        className="mt-10 flex flex-wrap items-center justify-center gap-3"
      >
        <motion.button
          type="button"
          onClick={handleShareWhatsApp}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-sage-400 text-cream-50 text-[11px] uppercase tracking-editorial hover:bg-sage-500 transition-colors"
        >
          Share on WhatsApp
        </motion.button>

        <motion.button
          type="button"
          onClick={handleSaveDate}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full border border-sage-500/45 text-sage-700 text-[11px] uppercase tracking-editorial hover:bg-sage-100 transition-colors"
        >
          Save the Date
        </motion.button>
      </Reveal>

      <div className="mt-16 pt-6 border-t border-sage-400/25">
        <p className="text-[11px] uppercase tracking-widest text-sage-500">
          {SITE_CONFIG.footerLine}
        </p>
      </div>
    </footer>
  );
}
