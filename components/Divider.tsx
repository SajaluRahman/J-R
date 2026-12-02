"use client";

import { motion, useReducedMotion } from "framer-motion";

interface DividerProps {
  className?: string;
}

export function Divider({ className = "" }: DividerProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center py-6 ${className}`}
    >
      <svg
        width="220"
        height="28"
        viewBox="0 0 220 28"
        fill="none"
        className="text-sage-400"
      >
        <motion.line
          x1="8"
          y1="14"
          x2="86"
          y2="14"
          stroke="currentColor"
          strokeWidth="0.85"
          strokeOpacity="0.65"
          pathLength={1}
          strokeDasharray="1"
          initial={prefersReducedMotion ? false : { strokeDashoffset: 1, opacity: 0 }}
          whileInView={{ strokeDashoffset: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Delicate 8-point Islamic geometric floral star */}
        <motion.path
          d="M110 4L112.8 11.2L120 14L112.8 16.8L110 24L107.2 16.8L100 14L107.2 11.2Z"
          stroke="currentColor"
          strokeWidth="0.9"
          pathLength={1}
          strokeDasharray="1"
          initial={prefersReducedMotion ? false : { strokeDashoffset: 1, opacity: 0 }}
          whileInView={{ strokeDashoffset: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.circle
          cx="110"
          cy="14"
          r="2"
          fill="currentColor"
          fillOpacity="0.55"
          initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4, delay: 0.55 }}
        />
        <motion.line
          x1="134"
          y1="14"
          x2="212"
          y2="14"
          stroke="currentColor"
          strokeWidth="0.85"
          strokeOpacity="0.65"
          pathLength={1}
          strokeDasharray="1"
          initial={prefersReducedMotion ? false : { strokeDashoffset: 1, opacity: 0 }}
          whileInView={{ strokeDashoffset: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </div>
  );
}
