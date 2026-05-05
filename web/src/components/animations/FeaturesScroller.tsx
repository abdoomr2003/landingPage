"use client";

import React, { useEffect, useRef, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { cn } from "@/lib/utils";
import { segments } from "./timeline-config";
import { useMotionPreference, useRtlSign } from "@/lib/motion";
import { loadScrollEngine } from "@/lib/lazy-gsap";
import { StepIndicator } from "./StepIndicator";
import { PhoneFrame } from "../primitives/PhoneFrame";
import { BrowserFrame } from "../primitives/BrowserFrame";
import { Eyebrow } from "../primitives/Eyebrow";

interface FeaturesScrollerProps {
  children: React.ReactNode;
}

export default function FeaturesScroller({ children }: FeaturesScrollerProps) {
  const t = useTranslations();
  const locale = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const { mode } = useMotionPreference({ focusBoundaryRef: sectionRef });
  const rtlSign = useRtlSign();
  const [indicator, setIndicator] = useState<{
    activeIndex: number;
    total: number;
    direction: "forward" | "backward" | "idle";
    subProgress: number;
  }>({
    activeIndex: 0,
    total: segments.length,
    direction: "idle",
    subProgress: 0,
  });

  const preloadLinks = useRef<Set<HTMLLinkElement>>(new Set());

  useEffect(() => {
    if (mode === "static") return;

    let ctx: gsap.Context;

    const init = async () => {
      try {
        const { gsap } = await loadScrollEngine();

        ctx = gsap.context(() => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: `+=${segments.length * 100}%`,
              pin: true,
              scrub: 0.5,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const totalProgress = self.progress * (segments.length - 1);
                const activeIndex = Math.floor(totalProgress);
                const subProgress = totalProgress - activeIndex;
                
                setIndicator({
                  activeIndex: Math.min(activeIndex, segments.length - 1),
                  total: segments.length,
                  direction: self.direction > 0 ? "forward" : "backward",
                  subProgress,
                });
              },
              onToggle: (self) => {
                if (self.isActive) {
                  // Preload images for segments 2..N
                  segments.slice(2).forEach(segment => {
                    if (![...preloadLinks.current].some(l => l.href.endsWith(segment.imageSrc))) {
                      const link = document.createElement("link");
                      link.rel = "preload";
                      link.as = "image";
                      link.href = segment.imageSrc;
                      document.head.appendChild(link);
                      preloadLinks.current.add(link);
                    }
                  });
                }
              }
            }
          });

          // Animation stages
          segments.forEach((_, i) => {
            if (i === segments.length - 1) return;

            const nextIndex = i + 1;
            
            // Crossfade images and slide copy
            tl.to(`.segment-img-${i}`, { opacity: 0, duration: 0.5 }, i)
              .fromTo(`.segment-img-${nextIndex}`, { opacity: 0 }, { opacity: 1, duration: 0.5 }, i)
              .to(`.segment-content-${i}`, { 
                opacity: 0, 
                x: -64 * rtlSign, 
                duration: 0.5 
              }, i)
              .fromTo(`.segment-content-${nextIndex}`, 
                { opacity: 0, x: 64 * rtlSign }, 
                { opacity: 1, x: 0, duration: 0.5 }, 
                i
              );
          });
        }, sectionRef);

      } catch (err) {
        console.warn("FeaturesScroller: Failed to load GSAP engine", err);
      }
    };

    init();

    const currentPreloads = preloadLinks.current;
    return () => {
      ctx?.revert();
      currentPreloads.forEach(link => link.remove());
      currentPreloads.clear();
    };
  }, [mode, rtlSign, locale]);

  return (
    <section 
      id="features"
      ref={sectionRef} 
      tabIndex={-1}
      className={cn(
        "relative bg-surface-default outline-none",
        mode === "animated" ? "overflow-hidden" : ""
      )}
      aria-label={t("sections.features.heading")}
    >
      {mode === "static" ? children : (
        <>
          <StepIndicator {...indicator} />
          
          <div className="container mx-auto px-4 min-h-screen flex items-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center w-full py-20">
              
              {/* Content Column */}
              <div className="relative h-[400px] flex items-center">
                {segments.map((segment, i) => (
                  <div
                    key={segment.id}
                    className={cn(
                      "segment-content absolute inset-0 flex flex-col justify-center gap-6",
                      `segment-content-${i}`,
                      i === 0 ? "opacity-100" : "opacity-0"
                    )}
                    style={{ pointerEvents: i === indicator.activeIndex ? "auto" : "none" }}
                  >
                    <Eyebrow>{t(`${segment.i18nKey}.eyebrow`)}</Eyebrow>
                    <h2 className="text-3xl md:text-5xl font-bold font-display leading-tight">
                      {t(`${segment.i18nKey}.heading`)}
                    </h2>
                    <p className="text-lg text-neutral-600 max-w-md">
                      {t(`${segment.i18nKey}.description`)}
                    </p>
                    <div className="mt-4">
                      <button 
                        className="px-6 py-2 rounded-full border border-neutral-300 hover:bg-neutral-50 transition-colors focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 outline-none"
                        tabIndex={i === indicator.activeIndex ? 0 : -1}
                      >
                        {t("sections.features.cta") || "Learn More"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Image Column */}
              <div className="relative h-[600px] flex items-center justify-center">
                <div className="absolute inset-0 bg-brand-primary/5 blur-3xl rounded-full -z-10" />
                {segments.map((segment, i) => (
                  <div
                    key={segment.id}
                    className={cn(
                      "absolute inset-0 flex items-center justify-center",
                      `segment-img-${i}`,
                      i === 0 ? "opacity-100" : "opacity-0"
                    )}
                  >
                    {segment.portal === "patient" ? (
                      <PhoneFrame
                        src={segment.imageSrc}
                        alt={t(`${segment.i18nKey}.imageAlt`)}
                        width={segment.imageWidth}
                        height={segment.imageHeight}
                        priority={i === 0}
                      />
                    ) : (
                      <BrowserFrame
                        src={segment.imageSrc}
                        alt={t(`${segment.i18nKey}.imageAlt`)}
                        width={segment.imageWidth}
                        height={segment.imageHeight}
                        priority={i === 0}
                      />
                    )}
                  </div>
                ))}
              </div>

            </div>
          </div>
        </>
      )}
    </section>
  );
}
