"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import Opening from "./Opening";
import SmoothScroll from "./SmoothScroll";
import { ScrollProgress } from "./motion";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <Opening />
      <ScrollProgress />
      {children}
    </MotionConfig>
  );
}
