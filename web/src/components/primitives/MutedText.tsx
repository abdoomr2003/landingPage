import React from "react";
import { cn } from "@/lib/utils";

interface MutedTextProps {
  children: React.ReactNode;
  className?: string;
  as?: "p" | "span";
}

export function MutedText({ children, className, as: Component = "p" }: MutedTextProps) {
  return (
    <Component className={cn(
      "text-neutral-500 leading-relaxed",
      className
    )}>
      {children}
    </Component>
  );
}
