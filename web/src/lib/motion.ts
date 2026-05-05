import { useState, useEffect } from "react";

/**
 * Motion tokens and helpers for animations.
 * Consistent with design system principles in constitution.md.
 */

export const easing = {
  outExpo: [0.16, 1, 0.3, 1],
};

export const duration = {
  reveal: 0.5,
};

export type MotionMode = "animated" | "static";

export interface MotionPreference {
  mode: MotionMode;
  signals: {
    reducedMotion: boolean;
    belowBreakpoint: boolean;
    keyboardFocusInside: boolean;
    forcedColors: boolean;
  };
}

/**
 * SSR-safe prefers-reduced-motion check.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Hook to resolve unified motion preference based on multiple signals.
 * Implements Principle II (Accessibility & Inclusive Motion).
 */
export function useMotionPreference(opts?: {
  focusBoundaryRef?: React.RefObject<HTMLElement | null>;
}): MotionPreference {
  const [hasFocus, setHasFocus] = useState(false);
  const [pref, setPref] = useState<MotionPreference>({
    mode: "static",
    signals: {
      reducedMotion: false,
      belowBreakpoint: false,
      keyboardFocusInside: false,
      forcedColors: false,
    },
  });

  useEffect(() => {
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 768px)");
    const forcedQuery = window.matchMedia("(forced-colors: active)");

    const resolve = () => {
      const signals = {
        reducedMotion: reducedQuery.matches,
        belowBreakpoint: mobileQuery.matches,
        keyboardFocusInside: hasFocus,
        forcedColors: forcedQuery.matches,
      };

      const mode: MotionMode = Object.values(signals).some(Boolean) ? "static" : "animated";
      setPref({ mode, signals });
    };

    resolve();

    reducedQuery.addEventListener("change", resolve);
    mobileQuery.addEventListener("change", resolve);
    forcedQuery.addEventListener("change", resolve);

    return () => {
      reducedQuery.removeEventListener("change", resolve);
      mobileQuery.removeEventListener("change", resolve);
      forcedQuery.removeEventListener("change", resolve);
    };
  }, [hasFocus]);

  useEffect(() => {
    const handleFocus = () => {
      const active = document.activeElement;
      const boundary = opts?.focusBoundaryRef?.current;
      if (boundary && active && boundary.contains(active) && active.matches(":focus-visible")) {
        setHasFocus(true);
      } else {
        setHasFocus(false);
      }
    };

    document.addEventListener("focusin", handleFocus);
    document.addEventListener("focusout", handleFocus);
    
    // Initial check
    handleFocus();

    return () => {
      document.removeEventListener("focusin", handleFocus);
      document.removeEventListener("focusout", handleFocus);
    };
  }, [opts?.focusBoundaryRef]);

  return pref;
}

/**
 * Returns -1 if document is RTL, else 1.
 * Used for sign-aware horizontal translations.
 */
export function getRtlSign(): number {
  if (typeof document === "undefined") return 1;
  return document.documentElement.dir === "rtl" ? -1 : 1;
}

/**
 * Hook that tracks the current RTL sign, updating when <html dir> changes.
 */
export function useRtlSign(): number {
  const [sign, setSign] = useState(getRtlSign());

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setSign(getRtlSign());
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["dir"],
    });

    return () => observer.disconnect();
  }, []);

  return sign;
}
