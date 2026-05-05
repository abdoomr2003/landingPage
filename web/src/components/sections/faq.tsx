"use client";
import React from "react";
import { useTranslations } from "next-intl";
import { Section } from "@/components/primitives/Section";
import { faqEntries } from "@/content/faq";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { RevealOnView } from "@/components/primitives/RevealOnView";

export default function FAQ() {
  const t = useTranslations("sections.faq");

  return (
    <Section id="faq" heading={t("heading")}>
      <RevealOnView>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqEntries.map((entry) => (
              <AccordionItem key={entry.id} value={entry.id}>
                <AccordionTrigger className="text-start font-display font-semibold text-lg">
                  {t(`items.${entry.id}.question`)}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                  {t(`items.${entry.id}.answer`)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </RevealOnView>
    </Section>
  );
}
