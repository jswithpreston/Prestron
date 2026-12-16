"use client";

import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Hairline corner registration mark. One per page, top right. */
export default function HeroMark() {
  const reduce = useReducedMotion();
  const draw = (delay: number) => ({
    initial: reduce ? false : { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { duration: 1.4, delay, ease: EASE },
  });

  return (
    <svg className="corner-mark" viewBox="0 0 40 40" aria-hidden="true">
      <motion.path d="M39.5 0.5 H12" {...draw(0.4)} />
      <motion.path d="M39.5 0.5 V28" {...draw(0.55)} />
    </svg>
  );
}
