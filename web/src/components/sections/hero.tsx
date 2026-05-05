"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Section } from "@/components/primitives/Section";
import { GradientText } from "@/components/primitives/GradientText";
import { PhoneFrame } from "@/components/primitives/PhoneFrame";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import { HeroParallax } from "@/components/animations/HeroParallax";

export default function Hero() {
  const t = useTranslations("sections.hero");

  return (
    <Section
      id="hero"
      headingLevel={1}
      eyebrow={t("eyebrow")}
      heading={t.rich("heading", {
        gradient: (chunks) => <GradientText>{chunks}</GradientText>,
      })}
      sub={t("sub")}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-6 items-start">
          <Button asChild size="lg" className="rounded-full px-8 text-lg font-semibold">
            <Link href="#features">
              {t("cta")}
            </Link>
          </Button>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-brand-primary/10 blur-3xl rounded-full -z-10" />
          <HeroParallax>
            <PhoneFrame
              src="/images/Screenshot 2026-05-04 010857.png"
              alt={t("imageAlt")}
              width={390}
              height={844}
              priority
            />
          </HeroParallax>
        </div>
      </div>
    </Section>
  );
}
