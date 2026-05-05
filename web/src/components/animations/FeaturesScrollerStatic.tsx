import React from "react";
import { useTranslations } from "next-intl";
import { segments } from "./timeline-config";
import { FeatureBlock } from "../sections/feature-block";

/**
 * SSR-safe static fallback for the features scroller.
 * Renders all segments in natural DOM flow.
 */
export function FeaturesScrollerStatic() {
  const t = useTranslations();

  return (
    <div className="flex flex-col gap-0">
      {segments.map((segment, index) => (
        <FeatureBlock
          key={segment.id}
          eyebrow={t(`${segment.i18nKey}.eyebrow`)}
          heading={t(`${segment.i18nKey}.heading`)}
          description={t(`${segment.i18nKey}.description`)}
          imageSrc={segment.imageSrc}
          imageAlt={t(`${segment.i18nKey}.imageAlt`)}
          reverse={index % 2 !== 0}
          // Priority for first two images per FR-019
          priority={index < 2}
        />
      ))}
    </div>
  );
}
