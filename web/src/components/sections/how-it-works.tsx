"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Section } from "@/components/primitives/Section";
import { RevealOnView } from "@/components/primitives/RevealOnView";
import { MutedText } from "@/components/primitives/MutedText";

export default function HowItWorks() {
  const t = useTranslations("sections.howItWorks");

  return (
    <Section
      id="how-it-works"
      heading={t("heading")}
      sub={t("sub")}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[0, 1, 2].map((index) => (
          <RevealOnView
            key={index}
            delay={index * 0.1}
            className="flex flex-col gap-4 p-8 rounded-2xl bg-surface-subtle border border-border"
          >
            <div className="w-12 h-12 rounded-full bg-brand-primary text-white flex items-center justify-center text-xl font-bold font-display">
              {index + 1}
            </div>
            <h3 className="text-xl font-bold font-display">{t(`steps.${index}.title`)}</h3>
            <MutedText>{t(`steps.${index}.description`)}</MutedText>
          </RevealOnView>
        ))}
      </div>
    </Section>
  );
}
