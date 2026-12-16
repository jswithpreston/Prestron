"use client";

import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

type Tag = "h1" | "h2" | "p";

interface RevealProps {
  /** Each entry is rendered as its own masked line. */
  lines: string[];
  as?: Tag;
  className?: string;
  delay?: number;
  /** Animate when scrolled into view instead of on mount. */
  inView?: boolean;
}

/**
 * Signature motion moment: each line rises from behind a hairline clip.
 * Used for page titles and the principles band only. The full text is
 * always in the server-rendered HTML.
 */
export default function Reveal({
  lines,
  as = "h1",
  className,
  delay = 0,
  inView = false,
}: RevealProps) {
  const reduce = useReducedMotion();
  const Tag = as;

  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="reveal-line">
          <motion.span
            initial={reduce ? false : { y: "105%" }}
            {...(inView
              ? {
                  whileInView: { y: "0%" },
                  viewport: { once: true, margin: "-10%" },
                }
              : { animate: { y: "0%" } })}
            transition={{ duration: 1.1, delay: delay + i * 0.09, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
