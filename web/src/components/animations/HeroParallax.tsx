"use client";

import React, { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { useMotionPreference } from "@/lib/motion";

interface HeroParallaxProps {
  children: React.ReactNode;
}

/**
 * Vertical parallax effect for the hero phone mockup.
 * Implements T026.
 */
export function HeroParallax({ children }: HeroParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { mode } = useMotionPreference();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  if (mode === "static") {
    return <div ref={containerRef}>{children}</div>;
  }

  return (
    <div ref={containerRef} className="relative">
      <motion.div style={{ y }}>
        {children}
      </motion.div>
    </div>
  );
}
