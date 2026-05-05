"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Section } from "@/components/primitives/Section";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";

export default function FinalCTA() {
  const t = useTranslations("sections.finalCta");

  return (
    <Section
      id="final-cta"
      tone="navy"
      heading={t("heading")}
      sub={t("sub")}
      className="text-center"
    >
      <div className="flex flex-col items-center gap-8">
        <Button asChild size="lg" variant="secondary" className="rounded-full px-8 text-lg font-semibold bg-white text-brand-navy hover:bg-neutral-100 border-none">
          <Link href="#features">
            {t("cta")}
          </Link>
        </Button>
      </div>
    </Section>
  );
}
