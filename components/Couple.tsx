"use client";

import { motion, useReducedMotion } from "framer-motion";
import { COUPLE_CONTENT } from "@/lib/constants";
import { Reveal } from "./Reveal";

type CoupleMember =
  | (typeof COUPLE_CONTENT)["groom"]
  | (typeof COUPLE_CONTENT)["bride"];

function Person({
  person,
  role,
  x,
}: {
  person: CoupleMember;
  role: string;
  x: number;
}) {
  return (
    <Reveal x={x} y={0} className="w-full max-w-md px-4">
      <p className="text-[11px] uppercase tracking-widest text-sage-500">
        {role}
      </p>
      <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-sage-800">
        {person.name}
      </h2>
      <p className="mx-auto mt-2.5 max-w-[300px] text-[0.7rem] leading-relaxed tracking-[0.18em] text-sage-600">
        {person.parents}
      </p>
    </Reveal>
  );
}

export function Couple() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="couple"
      className="bg-cream-50/70 px-6 py-20 sm:py-24 text-center"
    >
      <div className="mx-auto flex max-w-xl flex-col items-center">
        <Person
          person={COUPLE_CONTENT.groom}
          role="the groom"
          x={-40}
        />

        <motion.span
          initial={prefersReducedMotion ? false : { scale: 0, rotate: -20 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 140 }}
          className="my-7 font-script text-6xl text-sage-400 select-none"
          aria-hidden="true"
        >
          &amp;
        </motion.span>

        <Person
          person={COUPLE_CONTENT.bride}
          role="the bride"
          x={40}
        />
      </div>
    </section>
  );
}

export default Couple;
