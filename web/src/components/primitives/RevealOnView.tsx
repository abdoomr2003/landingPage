"use client";

import React, { useEffect, useState, Suspense, lazy } from "react";
import { cn } from "@/lib/utils";
import type { Easing } from "framer-motion";
import { useMotionPreference } from "@/lib/motion";

const MotionDiv = lazy(() => import("framer-motion").then((mod) => ({ default: mod.motion.div })));

interface RevealOnViewProps {
  children: React.ReactNode;
  as?: keyof React.JSX.IntrinsicElements;
  delay?: number;
  staggerChildren?: number;
  className?: string;
}

export function RevealOnView({
  children,
  as: Component = "div",
  delay = 0,
  staggerChildren,
  className,
}: RevealOnViewProps) {
  const { mode } = useMotionPreference();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // SSR and First Paint: Static fallback
  if (!mounted || mode === "static") {
    return (
      <Component className={cn("opacity-100 translate-y-0", className)}>
        {children}
      </Component>
    );
  }

  const variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay,
        ease: [0.16, 1, 0.3, 1] as Easing, // outExpo
        ...(staggerChildren !== undefined ? { staggerChildren } : {}),
      },
    },
  };

  // Client with motion enabled: Animated reveal
  return (
    <Suspense fallback={<Component className={className}>{children}</Component>}>
      <MotionDiv
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10% 0px" }}
        variants={variants}
        className={className}
      >
        {children}
      </MotionDiv>
    </Suspense>
  );
}
