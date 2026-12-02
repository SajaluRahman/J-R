"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion, PanInfo, useReducedMotion } from "framer-motion";
import { GalleryItem } from "@/lib/constants";

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const prefersReducedMotion = useReducedMotion();
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (activeIndex === null) return;
    if (info.offset.x < -50 || info.velocity.x < -300) {
      onChangeIndex((activeIndex + 1) % items.length);
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      onChangeIndex((activeIndex - 1 + items.length) % items.length);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && activeIndex !== null && (
        <motion.div
          key="gallery-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.15 : 0.25 }}
          className="fixed inset-0 z-50 h-dvh-screen w-full bg-sage-900/95 backdrop-blur-sm flex flex-col justify-between p-4 pt-safe pb-safe"
          role="dialog"
          aria-modal="true"
          aria-label="Photo gallery viewer"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between text-cream-200 z-10">
            <span className="text-xs uppercase tracking-widest">
              {activeIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery"
              className="flex items-center justify-center w-11 h-11 rounded-full border border-cream-200/30 text-cream-100 hover:bg-cream-100/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cream-100"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Image Area (pinch-friendly & swipeable) */}
          <div className="relative flex-1 flex items-center justify-center overflow-hidden my-3">
            <motion.div
              key={items[activeIndex].id}
              drag={prefersReducedMotion ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={handleDragEnd}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              style={{ touchAction: "pinch-zoom" }}
              className="relative w-full max-w-2xl h-full max-h-[72vh] flex items-center justify-center cursor-grab active:cursor-grabbing"
            >
              <Image
                src={items[activeIndex].src}
                alt={items[activeIndex].alt}
                fill
                sizes="(max-width: 768px) 95vw, 672px"
                className="object-contain select-none"
                priority
              />
            </motion.div>
          </div>

          {/* Bottom Caption + Controls */}
          <div className="flex items-center justify-between gap-4 max-w-2xl w-full mx-auto text-cream-100 z-10">
            <button
              type="button"
              onClick={() =>
                onChangeIndex((activeIndex - 1 + items.length) % items.length)
              }
              aria-label="Previous image"
              className="flex items-center justify-center w-11 h-11 rounded-full border border-cream-200/30 hover:bg-cream-100/10 transition-colors"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <p className="font-serif italic text-base sm:text-lg text-cream-100 text-center flex-1 truncate">
              {items[activeIndex].caption}
            </p>

            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
              aria-label="Next image"
              className="flex items-center justify-center w-11 h-11 rounded-full border border-cream-200/30 hover:bg-cream-100/10 transition-colors"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
