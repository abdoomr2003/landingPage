import React from "react";
import { cn } from "@/lib/utils";

interface StepIndicatorProps {
  activeIndex: number;
  total: number;
  direction: "forward" | "backward" | "idle";
  subProgress: number;
  className?: string;
}

/**
 * Vertical step indicator rail for the pinned timeline.
 * Implements T013.
 */
export function StepIndicator({
  activeIndex,
  total,
  direction,
  subProgress,
  className,
}: StepIndicatorProps) {
  return (
    <div
      className={cn(
        "fixed end-8 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-4",
        className
      )}
      aria-hidden="true"
    >
      <div className="text-xs font-mono font-medium text-neutral-500 tabular-nums">
        {String(activeIndex + 1).padStart(2, "0")}
      </div>

      <div className="relative w-1 h-32 bg-neutral-200 rounded-full overflow-hidden">
        {/* Total progress background */}
        <div
          className="absolute top-0 inset-x-0 bg-neutral-300 transition-all duration-300"
          style={{
            height: `${((activeIndex + subProgress) / (total - 1)) * 100}%`,
          }}
        />
        {/* Active segment highlight */}
        <div
          className={cn(
            "absolute w-full bg-brand-primary transition-all",
            direction === "idle" ? "duration-500" : "duration-75"
          )}
          style={{
            top: `${(activeIndex / total) * 100}%`,
            height: `${(1 / total) * 100}%`,
          }}
        />
      </div>

      <div className="text-xs font-mono font-medium text-neutral-400 tabular-nums">
        {String(total).padStart(2, "0")}
      </div>
    </div>
  );
}
