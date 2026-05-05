"use client";
import React from "react";
import { useTranslations } from "next-intl";
import { Section } from "@/components/primitives/Section";
import { BrowserFrame } from "@/components/primitives/BrowserFrame";
import { RevealOnView } from "@/components/primitives/RevealOnView";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { MutedText } from "@/components/primitives/MutedText";
import { useMotionPreference } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function AdminPortal() {
  const t = useTranslations("sections.adminPortal");
  const sectionRef = React.useRef<HTMLElement>(null);
  const { mode } = useMotionPreference({ focusBoundaryRef: sectionRef });

  return (
    <Section 
      id="for-clinics" 
      tone="navy" 
      className={cn(mode === "animated" && "hidden")}
      aria-hidden={mode === "animated" ? "true" : undefined}
      ref={sectionRef}
    >
      <div>
        <RevealOnView>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
            <div className="flex flex-col gap-6">
              <Eyebrow>{t("eyebrow")}</Eyebrow>
              <h2 className="text-3xl md:text-4xl font-bold font-display text-white">
                {t("heading")}
              </h2>
              <MutedText className="text-lg text-white/70">
                {t("description")}
              </MutedText>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-brand-primary/20 blur-3xl rounded-full -z-10" />
              <BrowserFrame
                src="/images/image_2026-05-04_00-48-13.png"
                alt={t("imageAlt")}
                width={1280}
                height={832}
              />
            </div>
          </div>
        </RevealOnView>
      </div>
    </Section>
  );
}
