import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let engineCache: Promise<{ gsap: typeof gsap; ScrollTrigger: typeof ScrollTrigger }> | null = null;

/**
 * Memoized dynamic loader for GSAP and ScrollTrigger.
 * Ensures the engine is only registered once and lazy-loaded on demand.
 */
export function loadScrollEngine() {
  if (engineCache) return engineCache;

  engineCache = (async () => {
    const { gsap: gsapCore } = await import("gsap");
    const { ScrollTrigger: st } = await import("gsap/ScrollTrigger");

    gsapCore.registerPlugin(st);

    return { gsap: gsapCore, ScrollTrigger: st };
  })();

  return engineCache;
}
