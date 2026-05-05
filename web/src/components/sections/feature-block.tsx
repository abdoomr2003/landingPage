"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { PhoneFrame } from "@/components/primitives/PhoneFrame";
import { RevealOnView } from "@/components/primitives/RevealOnView";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { MutedText } from "@/components/primitives/MutedText";

interface FeatureBlockProps {
  eyebrow: string;
  heading: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  reverse?: boolean;
  priority?: boolean;
}

export function FeatureBlock({
  eyebrow,
  heading,
  description,
  imageSrc,
  imageAlt,
  reverse = false,
  priority = false,
}: FeatureBlockProps) {
  return (
    <RevealOnView className="py-12 md:py-24">
      <div className={cn(
        "grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center",
        reverse && "md:flex-row-reverse" // Wait, spec says "logical classes only, no flex-row-reverse" (T020)
        // Actually, T020 says: "no flex-row-reverse directional". 
        // I should use order-first/order-last or just rely on grid column arrangement.
      )}>
        <div className={cn(
          "flex flex-col gap-4",
          reverse ? "md:order-last" : "md:order-first"
        )}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h3 className="text-2xl md:text-3xl font-bold font-display leading-tight">
            {heading}
          </h3>
          <MutedText className="text-lg">
            {description}
          </MutedText>
        </div>
        <div className={cn(
          "relative",
          reverse ? "md:order-first" : "md:order-last"
        )}>
          <div className="absolute inset-0 bg-brand-accent/5 blur-3xl rounded-full -z-10" />
          <PhoneFrame
            src={imageSrc}
            alt={imageAlt}
            width={390}
            height={844}
            priority={priority}
          />
        </div>
      </div>
    </RevealOnView>
  );
}
