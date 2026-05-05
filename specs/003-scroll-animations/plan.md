# Implementation Plan: Scroll-Pinned Animations

**Branch**: `003-scroll-animations` | **Date**: 2026-05-05 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/003-scroll-animations/spec.md`

## Summary

Replace Feature 002's static patient-features stack with a single GSAP `ScrollTrigger`-pinned timeline that crossfades through both patient *and* admin app screens in one continuous pinned segment, then unpins. Pure scrub (no snap), one viewport height per segment, RTL-mirrored translations, and a focus/`prefers-reduced-motion`/mobile-driven static fallback that re-renders the existing Feature 002 components as-is. Layer in three supporting motions — hero parallax (Framer Motion `useScroll`), nav translucent-blur on scroll, doctor-card staggered fade-up — all suppressed under reduced-motion. GSAP + ScrollTrigger lazy-load via `next/dynamic({ ssr: false })` inside a `useEffect`, never entering the initial JS bundle (verified by `@next/bundle-analyzer`).

## Technical Context

**Language/Version**: TypeScript 5.x strict, React 19.1, Next.js 15.5 (App Router)
**Primary Dependencies**: `gsap` 3.13 + `gsap/ScrollTrigger` (NEW, lazy), `framer-motion` 12.38 (already installed; add `useScroll`, `useTransform`, `useMotionValueEvent` usage), `next-intl` 3.26 (existing, for any new copy keys)
**Storage**: N/A — visuals only
**Testing**: Vitest (unit: motion-preference resolver), Playwright + axe-core (e2e: pinned scroll on desktop, static fallback under reduced-motion + mobile + keyboard focus, RTL mirror), `@next/bundle-analyzer` (verify GSAP not in initial bundle)
**Target Platform**: Latest two stable versions of Chrome, Safari, Firefox, Edge — desktop ≥ 1024 px (timeline active), tablet/mobile ≤ 768 px (static fallback)
**Project Type**: Web (Next.js App Router monorepo at `landingPage/web/`)
**Performance Goals**: ≥ 50 fps timeline scrub at 4× CPU throttle; CLS = 0; full-page Lighthouse Performance ≥ 90; LCP regression vs. F002 baseline ≤ 5%
**Constraints**: Initial JS ≤ 200 KB gzipped (constitution); GSAP + ScrollTrigger MUST NOT appear in the document's first interactive bundle; pinned distance bounded to N × viewport height (±15%, hard limits 0.7×–1.5× per segment per FR-021)
**Scale/Scope**: ~8 timeline segments (6 patient screens already in `web/src/components/sections/features.tsx` + 2 admin screens to be migrated from `admin-portal.tsx` into the unified timeline source-of-truth); 1 page (`/[locale]`); 2 locales (`en`, `ar`)

## Constitution Check

*Gate: must pass before Phase 0 research; re-checked after Phase 1.*

| Principle | Status | Notes |
|---|---|---|
| **I — Design System Fidelity** | ✅ PASS | No new visual tokens introduced. Crossfade durations/easings consume existing `transitionTimingFunction` tokens (`ease-out-expo`, `ease-in-out-quart`); nav-blur surface uses existing `colors.surface` + Tailwind `backdrop-blur`. Zero raw hex. |
| **II — Accessibility & Inclusive Motion** | ✅ PASS | FR-007 (`prefers-reduced-motion: reduce` → static), FR-006 (mobile → static), FR-016 (keyboard focus → static), FR-008 (no content gated behind animation), FR-015 (supporting motions also gated). Triple gate is stricter than constitution requires. |
| **III — Performance Budget** | ✅ PASS | GSAP + ScrollTrigger lazy-loaded via dynamic import after LCP; SC-005 makes "absent from initial bundle" a measurable acceptance criterion verifiable via `@next/bundle-analyzer`. CLS = 0 enforced as SC-002. Lighthouse ≥ 90 enforced as SC-003. |
| **IV — Bilingual & RTL by Default** | ✅ PASS | FR-009 mirrors translation axes; FR-017 covers locale switch mid-page. Logical-property rule already enforced by ESLint guard from F001; this feature uses `transform: translateX(±N)` whose sign flips based on `document.documentElement.dir`, encapsulated in a `motion.ts` helper. No new user-facing strings (existing F002 i18n keys reused). |
| **V — Spec-Driven, Phased Delivery** | ✅ PASS | Feature 002 is the prerequisite (per `## Dependencies` in spec). This plan does not begin tasks until F002 is merged green. |

**Stack constraints (constitution-locked):**

| Area | Decision | This feature |
|---|---|---|
| Framework | Next.js 15 App Router + TS strict | ✅ continues |
| Styling | Tailwind, all tokens in `tailwind.config.ts` | ✅ continues |
| Components | shadcn/ui primitives | ✅ no new primitives needed |
| Motion | GSAP 3.13 + ScrollTrigger (pinned/scrubbed); Framer Motion (small reveals) — both lazy-loaded | ✅ exactly this feature's tech |
| i18n | `next-intl` `en` + `ar` | ✅ continues |
| Hosting / pkg manager / testing | Vercel / pnpm / Vitest + Playwright + axe + Lighthouse CI | ✅ continues |

**Six PR gates** — all addressable inside this feature:
1. `pnpm lint && typecheck && build` — ✅ standard.
2. Constitution Check — ✅ above.
3. Visual review at 375/768/1280/1536 in `en` + `ar` — ✅ planned in quickstart.
4. axe-core zero serious/critical — ✅ part of e2e.
5. Lighthouse Performance ≥ 90 — ✅ SC-003.
6. Animation PR includes `prefers-reduced-motion: reduce` screenshot/recording — ✅ part of quickstart deliverables.

**No constitution violations. Complexity Tracking section not required.**

## Project Structure

### Documentation (this feature)

```text
specs/003-scroll-animations/
├── plan.md              # This file
├── spec.md              # Feature spec (with Clarifications section)
├── research.md          # Phase 0 — R1–R7 decisions
├── data-model.md        # Phase 1 — TimelineSegment, StepIndicatorState, MotionPreference
├── quickstart.md        # Phase 1 — local dev, manual verification, recording reduced-motion proof
├── contracts/
│   ├── features-scroller.md   # <FeaturesScroller> public contract
│   └── motion-preference.md   # useMotionPreference() hook contract
├── tasks.md             # Phase 2 (created by /speckit-tasks — NOT here)
└── checklists/
    └── requirements.md  # Created during /speckit-specify
```

### Source Code (repository root)

The Next.js app lives at `landingPage/web/` (established in F001). This feature adds files under `web/src/components/animations/` and `web/src/lib/`, modifies `web/src/components/sections/features.tsx`, `nav.tsx`, `hero.tsx`, `doctor-cards.tsx`, and adds e2e specs under `web/tests/e2e/`.

```text
landingPage/web/
├── src/
│   ├── app/
│   │   └── [locale]/page.tsx              # (unchanged) renders sections in order
│   ├── components/
│   │   ├── animations/                    # NEW directory (placeholder existed in F001 plan)
│   │   │   ├── FeaturesScroller.tsx       # client component, dynamic-import GSAP
│   │   │   ├── FeaturesScrollerStatic.tsx # SSR-safe static fallback (renders existing FeatureBlocks in DOM order: patient + admin)
│   │   │   ├── HeroParallax.tsx           # Framer Motion useScroll on phone mockup
│   │   │   ├── NavBlurOnScroll.tsx        # wraps Nav, toggles backdrop-blur class via useMotionValueEvent
│   │   │   ├── StepIndicator.tsx          # vertical rail showing N/M
│   │   │   └── timeline-config.ts         # ordered Segment[] (patient first, admin second)
│   │   ├── sections/
│   │   │   ├── features.tsx               # MODIFIED: render <FeaturesScroller/> with static fallback child
│   │   │   ├── nav.tsx                    # MODIFIED: wrap with <NavBlurOnScroll/>
│   │   │   ├── hero.tsx                   # MODIFIED: phone mockup wrapped in <HeroParallax/>
│   │   │   ├── doctor-cards.tsx           # MODIFIED: switch RevealOnView to staggered variant
│   │   │   └── admin-portal.tsx           # MODIFIED: in timeline mode, hidden (its content lives in unified timeline-config.ts); in static mode, unchanged
│   │   └── primitives/
│   │       └── RevealOnView.tsx           # (existing, F002) — extend with `staggerChildren` prop
│   ├── lib/
│   │   ├── motion.ts                      # MODIFIED: add useMotionPreference(), getRtlSign(), shared eases
│   │   └── lazy-gsap.ts                   # NEW: single dynamic-import gateway for GSAP + ScrollTrigger registration
│   └── i18n/messages/{en,ar}.json         # (no new keys needed — existing F002 keys cover all segment copy)
├── tests/
│   ├── unit/
│   │   ├── motion-preference.test.ts      # NEW
│   │   └── timeline-config.test.ts        # NEW (segment order: all patient, then all admin)
│   └── e2e/
│       ├── features-scroller-desktop.spec.ts   # NEW
│       ├── features-scroller-mobile.spec.ts    # NEW (must not pin)
│       ├── features-scroller-reduced.spec.ts   # NEW (reduced-motion → static)
│       ├── features-scroller-keyboard.spec.ts  # NEW (Tab into segment → static)
│       ├── features-scroller-rtl.spec.ts       # NEW (mirrored axes)
│       └── perf-bundle.spec.ts                 # NEW (asserts GSAP not in initial doc bundle)
├── next.config.mjs                        # MODIFIED: enable @next/bundle-analyzer behind ANALYZE=true
└── package.json                           # MODIFIED: add gsap, @next/bundle-analyzer
```

**Structure Decision**: Continue the existing single Next.js app at `landingPage/web/`. Add a dedicated `components/animations/` directory (already foreseen in F001's Section 5 layout) so the heavy motion code is locatable, isolatable, and lazy-loadable as one boundary. The static fallback (`FeaturesScrollerStatic`) reuses existing `<FeatureBlock>` from F002 — zero duplicated copy, zero duplicated images.

## Complexity Tracking

> Not applicable — Constitution Check passed with no violations.
