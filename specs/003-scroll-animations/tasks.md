---
description: "Task list for Feature 003 — Scroll-Pinned Animations"
---

# Tasks: Scroll-Pinned Animations

**Feature**: `003-scroll-animations`
**Spec**: [spec.md](./spec.md)
**Plan**: [plan.md](./plan.md)
**Branch**: `003-scroll-animations`

**Tests**: Included. The Tabibi constitution (Principles II + III) makes axe-core, Playwright, Vitest, and bundle-size verification blocking PR gates. Test tasks are therefore mandatory for this feature, not optional.

**Organization**: Grouped by user story so each P1 story can be implemented and merged independently if scoped down. US1 is the MVP.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Different files, no dependencies on incomplete tasks → can run in parallel
- **[Story]**: User-story label (`US1`, `US2`, `US3`) — required inside story phases, omitted in Setup/Foundational/Polish
- All paths are relative to `landingPage/web/` unless an absolute spec path is given.

## Path Conventions

- App code: `web/src/`
- Tests: `web/tests/unit/` (Vitest), `web/tests/e2e/` (Playwright + axe)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Add new runtime + dev dependencies and wire bundle analysis. Cheap, no logic.

- [x] T001 Add `gsap@^3.13` to runtime deps in `web/package.json` and run `pnpm install`
- [x] T002 Add `@next/bundle-analyzer` to dev deps in `web/package.json` and run `pnpm install`
- [x] T003 [P] Wire `@next/bundle-analyzer` behind `process.env.ANALYZE === 'true'` in `web/next.config.mjs`; document in `web/README.md` how to run `ANALYZE=true pnpm build`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: The unified motion gate, the lazy-GSAP gateway, the segment source-of-truth, and the RTL sign helper. Every user story below depends on these.

**⚠️ CRITICAL**: No user-story work begins until this phase is green.

- [x] T004 Extend `web/src/lib/motion.ts` with `useMotionPreference({ focusBoundaryRef })` per `contracts/motion-preference.md` — SSR-safe default `'static'`, subscribes to `(prefers-reduced-motion: reduce)`, `(max-width: 768px)`, `(forced-colors: active)`, and `:focus-visible` events on the boundary ref
- [x] T005 [P] Extend `web/src/lib/motion.ts` with `getRtlSign()` and a `useRtlSign()` hook that listens to `<html dir>` mutations via `MutationObserver` so it updates after `next-intl` locale switches (FR-017)
- [x] T006 [P] Create `web/src/lib/lazy-gsap.ts` exposing a memoized `loadScrollEngine(): Promise<{ gsap, ScrollTrigger }>` that dynamic-imports `gsap` and `gsap/ScrollTrigger`, calls `gsap.registerPlugin(ScrollTrigger)` once, and returns the cached pair on subsequent calls
- [x] T007 [P] Create `web/src/components/animations/timeline-config.ts` exporting an ordered `Segment[]` per `data-model.md`: 6 patient segments (mirroring the array currently in `web/src/components/sections/features.tsx`) followed by 2 admin segments (sourced from the imagery currently used in `web/src/components/sections/admin-portal.tsx`); each segment carries `id`, `order`, `portal`, `imageSrc`, `imageWidth`, `imageHeight`, `i18nKey`
- [x] T008 [P] Add Vitest spec `web/tests/unit/timeline-config.test.ts` asserting: dense zero-based ordering; patient segments precede admin segments with no interleaving; every `i18nKey` resolves in both `en` and `ar` message bundles; every `imageSrc` exists under `web/public/`
- [x] T009 [P] Add Vitest spec `web/tests/unit/motion-preference.test.ts` covering all 6 cases enumerated in `contracts/motion-preference.md` (default → animated; each signal individually flips to static; `:focus-visible`-only focus check; combination releases correctly)

**Checkpoint**: Foundation ready — US1, US2, US3 can now proceed; US1 and US3 are independent of each other given this foundation.

---

## Phase 3: User Story 1 — Pinned features timeline (Priority: P1) 🎯 MVP

**Goal**: One continuous GSAP-pinned timeline scrubs through patient + admin app screens with crossfading screenshots, sliding side copy, a step indicator, and correct RTL mirroring on desktop viewports.

**Independent Test**: At desktop viewport (≥ 1024 px) on `/en`, scroll into the Features section. Section pins, timeline scrubs, all 8 segments are reachable forward and backward, indicator advances 1/8 → 8/8, then unpins. Repeat at `/ar` and verify mirrored axes.

### Tests for User Story 1 ⚠️ (write before implementation; expect to fail until T015–T018 land)

- [x] T010 [P] [US1] Playwright e2e `web/tests/e2e/features-scroller-desktop.spec.ts`: at 1280×800 on `/en`, asserts the section pins at `top top`, total pinned scroll budget is within `[0.7N, 1.5N] × viewportHeight` for `N = segments.length`, indicator advances correctly forward and backward, and finishes on segment 1/N after a full reverse sweep
- [x] T011 [P] [US1] Playwright e2e `web/tests/e2e/features-scroller-rtl.spec.ts`: at 1280×800 on `/ar`, asserts copy slides in from the right edge (start side under RTL) and out to the left, mirroring the LTR axes; rerun the same flow after a runtime locale switch and verify the timeline rebuilds without stale transforms

### Implementation for User Story 1

- [x] T012 [US1] Create `web/src/components/animations/FeaturesScrollerStatic.tsx`: pure SSR-safe component that imports `timeline-config.ts` and renders one `<FeatureBlock>` per segment in DOM order (patient first, admin second), passing segment 0 + 1 images to `next/image` with `priority` to satisfy FR-019/FR-010
- [x] T013 [P] [US1] Create `web/src/components/animations/StepIndicator.tsx`: vertical rail showing `activeIndex / total` with a sub-progress fill stroke; pure presentational, props match `StepIndicatorState` from `data-model.md`; uses logical-property classes only (`start-*`, `end-*`)
- [x] T014 [US1] Create `web/src/components/animations/FeaturesScroller.tsx` per `contracts/features-scroller.md`: client component, calls `useMotionPreference({ focusBoundaryRef })` and `useRtlSign()`; if mode is `'static'` returns children; else calls `loadScrollEngine()` in `useEffect`, builds one `ScrollTrigger` (`pin: true`, `scrub: 0.5`, `end: '+=' + segments.length * vh`, `invalidateOnRefresh: true`), one master `gsap.timeline()` chaining `segments.length - 1` crossfades + sign-aware translateX slides; updates `StepIndicatorState` on `onUpdate`; injects `<link rel=preload as=image>` for segments 2..N on `onToggle({ isActive: true })`; rebuilds the timeline (preserving the trigger) on rtl-sign change; full cleanup on unmount or mode flip
- [x] T015 [US1] Modify `web/src/components/sections/features.tsx`: replace direct `<FeatureBlock>` map with `next/dynamic(() => import('@/components/animations/FeaturesScroller'), { ssr: false, loading: () => <FeaturesScrollerStatic/> })`, passing `<FeaturesScrollerStatic/>` as `children`
- [x] T016 [US1] Modify `web/src/components/sections/admin-portal.tsx`: when the timeline is active (consume `useMotionPreference()` from a parent context, OR receive a `mode` prop drilled from `<FeaturesScroller>`), render with `aria-hidden="true"` + `display: none`; in static mode, render unchanged. Decision: drill an `mode` prop from the page so SSR is deterministic. Update `web/src/app/[locale]/page.tsx` to pass that mode (initially `'static'`, hydrates to live value)
- [x] T017 [US1] Add `i18n` keys in `web/src/i18n/messages/{en,ar}.json` ONLY if any segment label is missing (review against `timeline-config.ts`); reuse existing F002 keys wherever possible — this task should be a no-op verification commit if keys already cover the segments
- [x] T018 [US1] Verify zero-CLS guarantee manually: reload `/en` with Chrome DevTools Performance + Layout-Shift overlay; record `cumulative-layout-shift` = 0 across an animated and a static reload; attach screenshot to the PR

**Checkpoint**: US1 is independently demoable. Animated timeline works on desktop in both locales. Mobile/reduced-motion fallback still relies on the trivial default of `useMotionPreference()` returning `'static'` for those signals (validated in US2).

---

## Phase 4: User Story 2 — Reduced-motion / mobile / keyboard fallback (Priority: P1)

**Goal**: Every visitor whose environment forbids scroll-jacked motion (reduced-motion preference, mobile viewport, or keyboard-driven focus inside the timeline) sees the static Feature 002 stack with full content access and no pin behavior.

**Independent Test**: Three flows — (a) reduced-motion via DevTools Rendering panel, (b) viewport ≤ 768 px, (c) Tab into the section from the keyboard — each must result in the section NOT pinning, all 8 segments visible in normal flow, and axe-core reporting zero serious/critical issues.

### Tests for User Story 2 ⚠️

- [x] T019 [P] [US2] Playwright e2e `web/tests/e2e/features-scroller-reduced.spec.ts`: launch context with `reducedMotion: 'reduce'`, assert the Features section never reports `position: fixed` or pin-style transforms during a full-page scroll, and that all segments' headings + images are visible by reading-order DOM traversal; run axe-core on the full page and assert zero serious/critical violations
- [x] T020 [P] [US2] Playwright e2e `web/tests/e2e/features-scroller-mobile.spec.ts`: at 375×812, scroll the page in one continuous gesture from top to bottom; assert that scroll never stalls inside the Features section (single-gesture pass-through) and all segments are visible somewhere in the document
- [x] T021 [P] [US2] Playwright e2e `web/tests/e2e/features-scroller-keyboard.spec.ts`: at desktop viewport on `/en`, press Tab repeatedly until focus enters the Features section; assert that pinning is released (no `position: fixed`) within 1 frame of the focus event, all segments are reachable by further Tab presses in DOM order, and a subsequent mouse-driven scroll re-enables animated mode

### Implementation for User Story 2

- [x] T022 [US2] Confirm `<FeaturesScroller>`'s `focusBoundaryRef` is wired to its outermost `<section>` element so `useMotionPreference` observes `:focus-visible` events for descendants of the timeline region (this should be done as part of T014; this task is a verification + small fix if missing)
- [x] T023 [US2] Add a thin `aria-label` on the static fallback's outer `<section>` (translated key) and ensure the heading hierarchy (`<h2>` for the section, `<h3>` per segment) is preserved in BOTH animated and static modes so screen-reader rotor users see the same outline
- [ ] T024 [US2] Manual verification recording: capture a 10-second screen recording with `prefers-reduced-motion: reduce` enabled showing the static stack scrolling normally; attach to PR per constitution gate 6

**Checkpoint**: All three fallback paths verified; constitution Principle II fully satisfied.

---

## Phase 5: User Story 3 — Supporting page motion polish (Priority: P2)

**Goal**: Hero phone parallax, nav translucent-blur on scroll, doctor-card staggered fade-up — all suppressed under reduced-motion, none regressing the headline timeline.

**Independent Test**: At desktop on `/en`, scroll from top: hero phone drifts vertically at a different rate than surrounding content; nav gains a translucent/blurred background once the hero edge crosses the top; doctor cards rise into place in stagger when the section enters the viewport. With reduced-motion, all three effects suppress (final visual states still reachable but without transitions).

### Tests for User Story 3 ⚠️

- [x] T025 [P] [US3] Playwright e2e `web/tests/e2e/supporting-motion.spec.ts`: at 1280×800 on `/en`, scroll 200 px and assert the nav element's computed `backdrop-filter` includes a blur value > 0; scroll back to top and assert it reverts; with `reducedMotion: 'reduce'`, assert the same end-states are reached but without animated transition

### Implementation for User Story 3

- [x] T026 [P] [US3] Create `web/src/components/animations/HeroParallax.tsx`: client component using Framer Motion `useScroll` + `useTransform` to translate its single child (the phone mockup) by a small delta (≤ 24 px) keyed to the hero section's scroll progress; respects `useMotionPreference()` — returns children unchanged in `'static'` mode
- [x] T027 [P] [US3] Create `web/src/components/animations/NavBlurOnScroll.tsx`: client wrapper that uses Framer Motion `useScroll` + `useMotionValueEvent` to toggle a `data-scrolled="true"` attribute on its child once `scrollY > heroHeight`; CSS in the existing nav stylesheet keys off `[data-scrolled='true']` to apply Tailwind's `backdrop-blur` + `bg-surface/80` + a subtle `border-b`; respects `useMotionPreference()` — toggles attribute instantly (no transition) in `'static'` mode
- [x] T028 [P] [US3] Extend `web/src/components/primitives/RevealOnView.tsx`: add an optional `staggerChildren?: number` prop; when present, the component renders a `motion.div` with `variants` whose `transition.staggerChildren` matches; respects `useMotionPreference()` — no animation, just renders children in static mode
- [x] T029 [US3] Modify `web/src/components/sections/hero.tsx` to wrap the phone-mockup element with `<HeroParallax>`
- [x] T030 [US3] Modify `web/src/components/sections/nav.tsx` to wrap its outer `<header>` content in `<NavBlurOnScroll>`; ensure logical-property classes only (`border-b` is fine — non-directional)
- [x] T031 [US3] Modify `web/src/components/sections/doctor-cards.tsx` to use `<RevealOnView staggerChildren={0.08}>` around the card grid; verify cards remain stable after the reveal completes

**Checkpoint**: All supporting motion shipped. None can regress US1 since all three are scoped to other sections.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Verify the constitution's six PR gates and the spec's measurable success criteria.

- [ ] T032 [P] Playwright e2e `web/tests/e2e/perf-bundle.spec.ts`: fetch the document HTML for `/en`, parse the `<script src=…>` graph, and assert no script chunk's filename matches `/gsap/i`; navigate, trigger a scroll into the Features section, and assert that a chunk matching `/gsap/i` is then fetched (proves SC-005 — lazy load works AND the engine is absent from the initial bundle)
- [ ] T033 [P] Run `ANALYZE=true pnpm build` and capture a bundle-analyzer screenshot showing GSAP isolated to a dynamic chunk; attach to PR
- [ ] T034 [P] Run Lighthouse mobile against `pnpm start` on `http://localhost:3000/en`: assert Performance ≥ 90 (SC-003), CLS = 0 (SC-002), LCP regression vs. F002 baseline ≤ 5% (SC-004); attach the report to the PR
- [ ] T035 [P] Run `pnpm audit:tokens` and `pnpm lint` and confirm zero raw hex codes and zero directional-utility violations introduced by F003 component code
- [ ] T036 Visual review captures: 8 screenshots covering 375 / 768 / 1280 / 1536 in `en` and `ar` (constitution gate 3); attach to PR
- [ ] T037 Update `web/README.md` and `landingPage/PLAN.md`: mark Feature 003 as specified/planned/tasked; add the `ANALYZE=true pnpm build` command and the reduced-motion verification step to the README contributor section
- [ ] T038 Open the PR with all attachments enumerated in `quickstart.md` "Open the PR" — Lighthouse report, bundle-analyzer screenshot, reduced-motion recording, 8 visual-review screenshots, axe-core report. Verify CI gates 1–6 are all green.

---

## Dependencies (story completion order)

```
Phase 1 (Setup)
   ↓
Phase 2 (Foundational) — gates everything
   ↓
   ├──→ Phase 3 (US1 — Pinned timeline) 🎯 MVP
   │       ↓
   │       └──→ Phase 4 (US2 — Fallbacks)  [depends on US1's <FeaturesScroller> existing]
   │
   └──→ Phase 5 (US3 — Supporting motion)  [independent of US1/US2; depends only on Phase 2]
            ↓
            └──→ Phase 6 (Polish)         [needs US1 + US2 + US3 merged]
```

US3 can start in parallel with US1 once Phase 2 is green (different files: hero / nav / doctor-cards vs features section).

US2 has a hard dependency on US1's `<FeaturesScroller>` because its e2e tests assert behavior of that component — but most of US2's correctness is *already* delivered by the Phase 2 motion-preference hook. US2 is essentially "verify, document, record."

## Parallel execution opportunities

19 tasks marked `[P]` across the plan. Highest-value parallel batches:

- **Phase 2 batch**: T005 + T006 + T007 + T008 + T009 — five contributors can land the foundation in one cycle.
- **Phase 3 tests-first batch**: T010 + T011 — both authored in parallel before implementation.
- **Phase 5 motion components batch**: T026 + T027 + T028 — three independent components, three contributors.
- **Phase 6 verification batch**: T032 + T033 + T034 + T035 — four CI/manual checks fully parallel.

## Implementation strategy

- **MVP scope inside Feature 003**: Phases 1 + 2 + 3 (Setup + Foundational + US1). At this point the headline scroll-pinned interaction is live on desktop in both locales — the differentiator that earned this feature its constitutional priority. Even without US2 explicit verification or US3 polish, the page is shippable and demoable.
- **Add fallbacks (US2) before public demo**: even though the motion-preference hook from Phase 2 already enforces fallbacks, the e2e proofs (T019–T021) are how we *demonstrate* compliance with Principle II for the constitution's gate 4. Don't open the PR without them.
- **US3 can land in a separate PR**: if review pressure is high on the headline animation, hero-parallax + nav-blur + doctor-stagger can split into its own follow-up PR without breaking the constitution gates of the US1+US2 PR. Each one already obeys reduced-motion.

## Validation summary

- **Total task count**: 38
- **Per user story**: US1 = 9 (T010–T018), US2 = 6 (T019–T024), US3 = 7 (T025–T031). Setup = 3. Foundational = 6. Polish = 7.
- **Tests included**: 7 e2e specs + 2 unit specs (Vitest), per constitutional requirement.
- **Independent test criteria**: enumerated under each phase header.
- **Format check**: every task has `- [ ] TXXX` checkbox + ID, every story-phase task carries `[US1]` / `[US2]` / `[US3]`, every task references at least one absolute file path or shell command. ✅
