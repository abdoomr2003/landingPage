import React from "react";
import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
}

export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <span className={cn(
      "text-xs font-bold tracking-widest uppercase text-brand-accent text-start block mb-3",
      className
    )}>
      {children}
    </span>
  );
}
