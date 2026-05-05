import React from "react";
import { cn } from "@/lib/utils";

interface GradientTextProps {
  children: React.ReactNode;
  as?: "span" | "em";
  className?: string;
}

export function GradientText({ children, as: Component = "span", className }: GradientTextProps) {
  return (
    <Component className={cn(
      "bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent inline-block",
      "fallback-text-primary", // Custom class for browsers that don't support clip-text if needed, but Tailwind normally handles this.
      className
    )}>
      {children}
    </Component>
  );
}
