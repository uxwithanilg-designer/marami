"use client";

import { ReactLenis } from "lenis/react";
import { useMediaQuery } from "@/lib/hooks";

/** Lenis smooth scrolling on desktop; native scrolling on touch and reduced motion. */
export function SmoothScroll() {
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  if (reduce) return null;
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.11,
        wheelMultiplier: 1,
        anchors: { offset: -84 },
      }}
    />
  );
}
