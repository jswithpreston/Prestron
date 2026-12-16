"use client";

import { MotionConfig } from "motion/react";
import { ReactNode } from "react";

/** Honors the visitor's reduced-motion setting across every animation. */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
