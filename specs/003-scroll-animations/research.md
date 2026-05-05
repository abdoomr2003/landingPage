# Phase 0 Research — Scroll-Pinned Animations

All Technical Context entries resolved (no `NEEDS CLARIFICATION` remaining). The seven decisions below frame the implementation.

---

## R1 — Scroll-pinning engine: GSAP ScrollTrigger

**Decision**: GSAP 3.13 + the `ScrollTrigger` plugin, dynamic-imported client-side from a single gateway module (`lib/lazy-gsap.ts`).

**Rationale**:
- The constitution's stack-constraints table explicitly names GSAP + ScrollTrigger for "pinned/scrubbed" motion. This feature *is* pinned and scrubbed, so the choice is constitution-locked.
- ScrollTrigger's `pin: true` + `scrub: 0.5` + `end: '+=N*100%'` directly express FR-001/FR-021. No other library matches the spec with comparable robustness on viewport resize and refresh handling.
- Pure scrub (Q1 = A) maps to `scrub: true` (or a small smoothing value like `0.5` for aesthetics — still pure scrub, just rate-limited). No `snap` config — explicitly *not* set per Q1.

**Alternatives considered**:
- **Framer Motion `useScroll` only.** Insufficient: no built-in pinning. Would require manual `position: sticky` plus offset-tracking, which collapses on RTL and on resize edge cases. Discarded for the *pinned* timeline; *kept* for hero parallax (R3) where its API is lighter.
- **CSS `position: sticky` + `IntersectionObserver`.** Cannot deliver continuous scrub through N segments without re-implementing what ScrollTrigger already does, and gets fragile across browsers when the pinned region is taller than the viewport.
- **Motion One.** Smaller bundle, but no first-class pinning. Same problem as Framer.

---

## R2 — Lazy-load gateway and bundle isolation

**Decision**: A single `lib/lazy-gsap.ts` exposing `loadScrollEngine(): Promise<{ gsap, ScrollTrigger }>`. `<FeaturesScroller>` is itself imported via `next/dynamic(() => import('@/components/animations/FeaturesScroller'), { ssr: false, loading: () => <FeaturesScrollerStatic/> })`. GSAP/ScrollTrigger are ONLY imported inside `loadScrollEngine`, called from a `useEffect` after mount. `package.json` adds `@next/bundle-analyzer`; an e2e perf test (`perf-bundle.spec.ts`) inspects the document's `_app`/`_document` chunk graph and asserts no `gsap` chunk is referenced from the initial HTML.

**Rationale**:
- Constitution Principle III bans heavy animation libs from the initial bundle. SC-005 makes "absent from initial bundle" measurable.
- A single gateway prevents the natural drift where one developer adds `import { gsap } from 'gsap'` at the top of a sibling file and silently re-introduces GSAP into the entry chunk.
- `ssr: false` is required because ScrollTrigger touches `window` at module init.

**Alternatives considered**:
- **Direct `import('gsap')` inside the component.** Works but invites the drift problem above. Centralizing the import is a one-line cost for a permanent guarantee.
- **Lazy-load on intersection** (only fetch when section nears viewport). Considered, but adds a frame of static placeholder right when the user expects pinning. The dynamic+`ssr:false` boundary already keeps it out of the doc bundle; deferring further yields no measurable LCP win and makes the first pin feel hesitant.

---

## R3 — Hero parallax + nav blur: Framer Motion (already installed)

**Decision**: Use Framer Motion's `useScroll` + `useTransform` for the hero parallax (FR-012) and `useMotionValueEvent` for the nav background swap (FR-013). Doctor stagger (FR-014) extends the existing `<RevealOnView>` (Framer Motion `useInView` wrapper from F002) with a `staggerChildren` prop using `motion.div`'s `variants` API.

**Rationale**:
- Framer Motion is already in `package.json` (12.38.0). Using it for the small reveals avoids pulling in additional GSAP-only call-sites, keeping GSAP confined to the heavy pinned timeline.
- `useScroll` is tree-shakable and tiny relative to ScrollTrigger; the cost is acceptable on the initial bundle for hero/nav, which are above the fold.
- Constitution stack table explicitly approves "Framer Motion (small reveals)" alongside GSAP for big motion. This R3 mirrors that split.

**Alternatives considered**:
- **GSAP for everything.** Forces GSAP into the initial bundle (because hero is above the fold). Violates Principle III.
- **CSS-only parallax via `transform: translate3d(...)` with scroll listener.** Would need bespoke RAF throttling. Framer's API already does this correctly.

---

## R4 — Motion-preference resolver (triple gate)

**Decision**: A `useMotionPreference()` React hook returns `'animated' | 'static'`. Returns `'static'` if **any** of: viewport width ≤ 768 px, `window.matchMedia('(prefers-reduced-motion: reduce)').matches`, OR a focusable descendant of the timeline region currently has focus. The hook subscribes to all three signals with `MediaQueryList` + `ResizeObserver` + a `focusin`/`focusout` handler scoped to the section's ref. SSR returns `'static'` (safe default — no flash of pinned mode pre-hydration).

**Rationale**:
- Spec clarifications Q1/Q3 (focus → static) and FR-006/FR-007 collapse cleanly into this single hook. Centralizing all three gates means the supporting motions (R3) and the pinned timeline use *identical* logic — no drift.
- SSR-safe default of `'static'` plus `ssr: false` on the dynamic import gives a CLS-free first paint: server renders the static stack, client may hydrate to animated mode after mount; the layout dimensions of both modes are identical because the static fallback is the same DOM.
- The 768 px threshold matches the Tabibi Design System's mobile breakpoint (per Assumptions in spec) and the Tailwind `md` breakpoint.

**Alternatives considered**:
- **Three independent guards (matchMedia inside each animation).** Triplicates logic; high drift risk if reduced-motion handling is fixed in one place but not another.
- **Read CSS variable from `globals.css`.** Doesn't capture the focus signal; reduced-motion CSS overrides exist but a JS-level boolean is still required to skip GSAP wiring entirely.

---

## R5 — Timeline-segment data source (unifying patient + admin)

**Decision**: A single ordered `Segment[]` declared in `components/animations/timeline-config.ts`. Each segment references an existing `next-intl` key path under `sections.features.items.{n}` (existing F002 keys) for patient screens; admin segments reference `sections.adminPortal.items.{n}` (existing F002 keys for the admin section). The `<FeaturesScrollerStatic>` fallback iterates the same array and renders one `<FeatureBlock>` per segment in DOM order — patient first, admin second. In animated mode, the existing `<AdminPortal>` section component is rendered with `aria-hidden` + `display: none` so its content does not appear twice.

**Rationale**:
- Single source of truth for "what segments exist and in what order" prevents drift between the timeline and the static fallback (which is what AT/keyboard/reduced-motion users see).
- Reuses every F002 i18n key — no new strings, no copy review needed.
- Hiding `<AdminPortal>` in animated mode (rather than removing it) means SSR markup is identical regardless of mode, which guarantees CLS = 0 (SC-002).
- Patient-first ordering is preserved from F002's existing reading order; admin appended at the end matches the brief ("one continuous timeline through both portals").

**Alternatives considered**:
- **Two timelines, two pins** (one for patient, one for admin). Explicitly rejected by the brief ("one continuous pinned timeline … carries from patient screens straight into admin screens").
- **Generate segments dynamically from i18n message tree.** Brittle; an unrelated copy edit could silently change segment count. Explicit array is reviewable.

---

## R6 — RTL mirroring strategy

**Decision**: A small helper `getRtlSign(): -1 | 1` reads `document.documentElement.dir === 'rtl' ? -1 : 1` (memoized via `useSyncExternalStore` listening to a `MutationObserver` on `<html>` so locale switches update mid-page per FR-017). Every horizontal `translateX` value in the timeline is multiplied by this sign. Crossfade opacity and vertical translates are unaffected.

**Rationale**:
- FR-009 + FR-017 require correct mirroring on initial load and after locale switch. A single sign multiplier is the minimal correct implementation.
- Logical-property CSS handles layout direction; this helper handles *animated* direction, which CSS cannot express in a `transform` context.
- `MutationObserver` on `<html dir>` is the cheapest reliable signal. `next-intl` updates `dir` synchronously during locale switch, so the observer fires before any subsequent timeline tick.

**Alternatives considered**:
- **Bake `dir` into segment definitions.** Would require duplicating segments per direction. Wasteful.
- **`gsap.matchMedia` keyed on `dir`.** GSAP's matchMedia keys on media queries, not arbitrary attributes. Wrong tool.

---

## R7 — Image preload strategy

**Decision**: First two segment images (`segments[0]` and `segments[1]`) are rendered with `<Image priority>` (Next.js prefetch hint) inside the static fallback at all times — they are visible above the fold of the pinned section regardless of mode, so this also benefits the static path. When the timeline is about to pin (`ScrollTrigger`'s `onToggle` with `isActive: true`), inject `<link rel="preload" as="image" href={…} />` for the remaining segments, in segment order, into `document.head`. Already-loaded `next/image` cached resources are deduped by the browser.

**Rationale**:
- FR-019 requires the user always see the previous or next screen — never an empty frame. Eager-loading the first two guarantees the start-state, while preloading the rest at pin-start gives the network a head start while the user is still scrolling segment 1→2.
- Preload-on-pin (rather than preload-on-mount) avoids spending bandwidth for users who scroll past the section quickly without engaging.
- `next/image` priority on segments 0–1 is essential because they are already part of the static SSR markup; without `priority`, they would be lazy-loaded and produce a flash of empty frame on initial pin.

**Alternatives considered**:
- **Eager-load all segment images.** Bloats initial network. Likely violates the LCP regression budget (SC-004) on slower networks.
- **Preload on hover/IntersectionObserver entering 200 px before pin.** Workable but more code; pin-toggle is already a clean event boundary.

---

## Open items deferred to implementation (not blocking plan)

- **Exact total pinned scroll distance**: spec FR-021 fixes the budget at 1.0× viewport per segment with ±15% tolerance. Implementation will tune within that band based on visual review (PR gate 3).
- **`scrub` smoothing constant**: starting value `0.5` per the brief in PLAN.md; tunable during visual review without re-spec.
- **`forced-colors: active` styling**: tracked as an Edge Case in the spec; ScrollTrigger and Framer Motion both work in forced-colors mode (no `currentColor`-dependent logic), so default behavior is acceptable. If review surfaces issues, fall back to static via `@media (forced-colors: active)` CSS that flips a CSS custom property the motion-preference hook can read.
