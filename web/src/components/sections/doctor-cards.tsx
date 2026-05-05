"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Section } from "@/components/primitives/Section";
import { doctors, getInitials } from "@/content/doctors";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Star, CheckCircle2 } from "lucide-react";
import { RevealOnView } from "@/components/primitives/RevealOnView";
import { motion } from "framer-motion";

export default function DoctorCards() {
  const t = useTranslations("sections.doctors");

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <Section
      id="doctors"
      heading={t("heading")}
      sub={t("sub")}
    >
      <RevealOnView staggerChildren={0.1}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doctor) => {
            const name = t(`items.${doctor.id}.name`);
            const specialty = t(`items.${doctor.id}.specialty`);
            const initials = getInitials(name);

            return (
              <motion.div key={doctor.id} variants={itemVariants}>
                <Card className="h-full border-border bg-surface-default hover:shadow-lg transition-shadow">
                  <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center font-bold text-lg font-display">
                      {initials}
                    </div>
                    <div className="flex flex-col">
                      <CardTitle className="text-base flex items-center gap-1.5">
                        {name}
                        {doctor.isVerified && (
                          <CheckCircle2 className="w-4 h-4 text-brand-accent fill-brand-accent/10" />
                        )}
                      </CardTitle>
                      <CardDescription>{specialty}</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-1 text-brand-accent font-medium">
                      <Star className="w-4 h-4 fill-brand-accent" />
                      <span>{doctor.rating.toFixed(1)}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </RevealOnView>
    </Section>
  );
}
