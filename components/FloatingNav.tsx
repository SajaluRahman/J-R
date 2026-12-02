"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const NAV_ITEMS = [
  { label: "Couple", href: "#couple" },
  { label: "Events", href: "#events" },
  { label: "Venue", href: "#venue" },
];

export function FloatingNav() {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const threshold = window.innerHeight * 0.72;
      setVisible(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Quick section navigation"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 pb-[env(safe-area-inset-bottom)]"
        >
          <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-cream-50/90 backdrop-blur-md border border-sage-400/35 shadow-editorial">
            <a
              href="#top"
              className="inline-flex items-center justify-center min-h-[44px] px-3 text-[10px] uppercase tracking-widest text-sage-700 font-medium hover:text-sage-900 transition-colors"
            >
              J &amp; R
            </a>
            <span aria-hidden="true" className="h-3.5 w-px bg-sage-400/35" />
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex items-center justify-center min-h-[44px] px-2.5 sm:px-3 text-[10px] uppercase tracking-editorial text-sage-600 hover:text-sage-900 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
