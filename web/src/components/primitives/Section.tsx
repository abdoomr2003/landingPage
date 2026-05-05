import React from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./Eyebrow";
import { MutedText } from "./MutedText";

interface SectionProps {
  id: string;
  tone?: "default" | "navy";
  eyebrow?: string;
  heading?: React.ReactNode;
  headingLevel?: 1 | 2;
  sub?: string;
  children: React.ReactNode;
  className?: string;
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  (
    {
      id,
      tone = "default",
      eyebrow,
      heading,
      headingLevel = 2,
      sub,
      children,
      className,
    },
    ref
  ) => {
    const HeadingTag = headingLevel === 1 ? "h1" : "h2";

    return (
      <section
        id={id}
        ref={ref}
        aria-labelledby={heading ? `${id}-heading` : undefined}
        className={cn(
          "py-20 scroll-mt-[var(--nav-h)]",
          tone === "navy" ? "bg-brand-navy text-white" : "bg-surface-default text-neutral-900",
          className
        )}
      >
        <div className="container mx-auto px-4">
          {(eyebrow || heading || sub) && (
            <div className="max-w-3xl mb-12">
              {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
              {heading && (
                <HeadingTag
                  id={`${id}-heading`}
                  className={cn(
                    "font-display font-bold leading-tight mb-4",
                    headingLevel === 1 ? "text-4xl md:text-6xl" : "text-3xl md:text-4xl"
                  )}
                >
                  {heading}
                </HeadingTag>
              )}
              {sub && <MutedText className={cn(tone === "navy" && "text-neutral-300")}>{sub}</MutedText>}
            </div>
          )}
          {children}
        </div>
      </section>
    );
  }
);

Section.displayName = "Section";
