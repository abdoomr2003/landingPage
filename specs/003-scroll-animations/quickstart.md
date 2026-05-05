# Quickstart — Scroll-Pinned Animations

This guide gets a contributor from a clean clone to a verified Feature 003 build, including the constitution-mandated `prefers-reduced-motion` recording for the PR.

## Prerequisites

- Feature 002 (`002-static-sections`) merged to `main`.
- Node ≥ 20, pnpm 10.x.
- A modern desktop browser with DevTools Rendering panel (Chrome, Edge, Firefox).

## Local setup

```bash
cd landingPage/web
pnpm install
pnpm dev   # http://localhost:3000
```

Adding the new dependencies:

```bash
pnpm add gsap@^3.13
pnpm add -D @next/bundle-analyzer
```

## Manual verification — desktop animated path

1. Open `http://localhost:3000/en` at viewport width ≥ 1024 px.
2. Scroll until the Features section reaches the top. The section pins; the phone-frame screen crossfades; copy slides in/out; step indicator advances.
3. Continue scrolling. After the final patient screen, the timeline transitions seamlessly to admin screens (no unpin between portals).
4. Scroll back upward. Verify smooth reverse scrub, no flicker, no re-trigger.
5. Repeat at `/ar`. Verify horizontal slides mirror direction.

## Manual verification — reduced-motion fallback (PR gate 6 — required recording)

1. In Chrome DevTools → Rendering panel → set **Emulate CSS media feature `prefers-reduced-motion`** to `reduce`.
2. Reload `/en`. Scroll through the Features section.
3. **Confirm:** the section does NOT pin; every screen and copy block is rendered in normal page flow; nav still gets its blurred background but without a transition; doctor cards appear without stagger.
4. Record a short screen capture for the PR (constitution gate 6).

## Manual verification — mobile fallback

1. DevTools → Device toolbar → 375 × 812.
2. Reload `/en` and `/ar`. Confirm Features section never pins; all content reachable by normal scroll in a single gesture.

## Manual verification — keyboard / AT path (FR-016)

1. Reload `/en` at desktop viewport, fresh load.
2. Press `Tab` repeatedly until focus enters the Features section.
3. **Confirm:** the section flips to static-stack rendering at that moment; every segment is reachable by further `Tab` presses in DOM order; no scroll-jacking occurs.
4. Click somewhere outside the section with the mouse — the section may resume animated mode (it depends on whether the mouse engages a fresh scroll).

## Verify GSAP is not in the initial bundle (SC-005)

```bash
ANALYZE=true pnpm build
```

Open the generated bundle report. Search for `gsap` — it MUST appear only in a dynamic chunk, never in `app/[locale]/page` or `_app`. The e2e spec `tests/e2e/perf-bundle.spec.ts` automates this check.

## Verify performance budget (SC-002, SC-003, SC-004)

```bash
pnpm build && pnpm start
```

Run Lighthouse (Chrome DevTools → Lighthouse, mobile + 4G simulated) on `http://localhost:3000/en`. Required:

- Performance ≥ 90.
- CLS = 0.
- LCP within +5% of the F002 baseline (record both for the PR).

## Run the test suite

```bash
pnpm lint && pnpm typecheck
pnpm test                    # Vitest unit (motion-preference, timeline-config)
pnpm test:e2e                # Playwright suite incl. axe
pnpm audit:tokens            # zero raw hex
```

## Open the PR

Required attachments per the constitution's six PR gates:

1. Lighthouse mobile report (Performance ≥ 90).
2. Bundle-analyzer screenshot showing GSAP only in a dynamic chunk.
3. Reduced-motion screen recording.
4. Visual review screenshots at 375 / 768 / 1280 / 1536, in `en` and `ar` (8 screenshots).
5. axe-core report — zero serious/critical.

When CI is green and reviewers sign off, merge to `main`. Feature 003 unblocks no further features in the current roadmap; this is the last feature in the three-feature plan.
