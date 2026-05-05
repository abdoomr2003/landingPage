"use client";

import React, { useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";

interface NavBlurOnScrollProps {
  children: (isScrolled: boolean) => React.ReactNode;
}

/**
 * Scroll tracker for navigation blur effect.
 * Implements T027.
 */
export function NavBlurOnScroll({ children }: NavBlurOnScrollProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    // Threshold of 50px for blur activation
    const threshold = 50;
    const nextScrolled = latest > threshold;
    
    if (nextScrolled !== isScrolled) {
      // In static mode, toggle instantly (already handled by React state)
      // but the task mentioned reduced-motion suppression.
      setIsScrolled(nextScrolled);
    }
  });

  return <>{children(isScrolled)}</>;
}
