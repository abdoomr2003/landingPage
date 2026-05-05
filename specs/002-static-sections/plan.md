# Implementation Plan: Static Landing Page Sections

**Branch**: `002-static-sections` | **Date**: 2026-05-04 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `specs/002-static-sections/spec.md`

## Summary

Build out the full vertical landing page on top of the Feature 001 shell. Nine sections —
Nav (sticky), Hero, Features (six static blocks), How It Works (3 steps), Doctor Cards
(initials avatars), Admin Portal (navy two-column), FAQ (accordion), Final CTA, Footer —
each implemented as a self-contained, independently testable component composed from a
new set of shared primitives (`Section`, `PhoneFrame`, `BrowserFrame`, `Eyebrow`,
`GradientText`, `MutedText`, `RevealOnView`). Copy lives entirely in the `next-intl`
catalogs for `en` and `ar`; imagery comes from the existing `landingPage/images/`
directory; no conversion CTAs ship in this feature (per Q1 — Hero / Final CTA / Nav
"actions" are in-page links to the Features anchor, app-store badges deferred).
Outcome: a Lighthouse-Performance-≥-90, axe-clean, RTL-parity landing page on `/[locale]`
that Feature 003 can later upgrade by swapping the static Features stack for a pinned
GSAP timeline without rewriting copy or layout.

## Technical Context

**Language/Version**: TypeScript 5.6+ (strict, `noUncheckedIndexedAccess`), Node.js 20 LTS
**Primary Dependencies**: Next.js 15 (App Router), React 19, Tailwind CSS 3.4, shadcn/ui
primitives generated in Feature 001 (button, card, accordion, sheet, navigation-menu),
`next-intl` 3.x, `framer-motion` (small in-view reveals — already constitution-locked,
introduced for the first time here), `clsx` + `tailwind-merge`, `next/image`
**New runtime additions in this feature**: `framer-motion` (the only new dependency).
GSAP/ScrollTrigger remain unintroduced and explicitly out of scope.
**Storage**: N/A (static marketing content; sample doctor + FAQ data hardcoded inside the
i18n catalogs and section modules)
**Testing**: Vitest for unit tests on data shapes + utilities; Playwright for e2e
(section render, sticky nav offset on hash navigation, locale switch end-to-end across all
sections, RTL layout snapshots at 4 breakpoints, FAQ keyboard a11y, reduced-motion
fallback); axe-core via Playwright on `/en` and `/ar`; Lighthouse CI in PR workflow
**Target Platform**: Modern evergreen browsers (Chrome/Edge/Firefox/Safari, last 2
versions) + iOS Safari 16+ on mobile; Vercel Edge for the carry-over `/api/og` route
**Project Type**: Web application (frontend-only marketing site; no new server routes)
**Performance Goals**: Lighthouse Performance ≥ 90 mobile (4G mid-tier) on `/en` and
`/ar`; Accessibility ≥ 95; LCP ≤ 2.5 s; CLS = 0.00; initial JS ≤ 200 KB gzipped
(framer-motion lazy-imported inside `RevealOnView` so it does not enter the document JS
on first paint)
**Constraints**: Zero raw hex codes in component code (`pnpm audit:tokens` exits 0); zero
hardcoded user-facing strings in components (every string flows through `next-intl`);
zero directional CSS utilities (`ml-/mr-/pl-/pr-/left-/right-/text-left/text-right`) —
ESLint guard from Feature 001 fails the build on regressions; sticky Nav with logical
`scroll-margin` on every anchored section so hash navigation lands cleanly; `RevealOnView`
collapses to static rendering under `prefers-reduced-motion: reduce`; no new image assets
(only files already in `landingPage/images/`)
**Scale/Scope**: 9 sections × 2 locales × 4 breakpoints = 72 visual states; ~7 reusable
primitives; ~6 sample doctors; 4–8 FAQ entries; 6 feature blocks aligned 1:1 with Feature
003's six pinned segments (per Q5)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Evaluated against `.specify/memory/constitution.md` v1.0.0.

| # | Principle / Rule | Status | Evidence |
|---|---|---|---|
| I | Design System Fidelity (NON-NEGOTIABLE) | ✅ PASS | FR-022 forbids raw hex; SC-006 enforces grep audit. All 7 primitives consume tokens only; navy admin background, gradient text, reveal motion durations all sourced from `tailwind.config.ts` already shipped in Feature 001. |
| II | Accessibility & Inclusive Motion | ✅ PASS | FR-023 codifies WCAG 2.2 AA; FR-024 alt-text; FR-016 keyboard FAQ; SC-004 axe zero serious/critical; FR-004 + SC-009 lock `prefers-reduced-motion` fallback for `RevealOnView`. |
| III | Performance Budget | ✅ PASS | SC-003 (LH ≥ 90 mobile both locales); SC-007 (CLS = 0.00); FR-026 reserves layout space; FR-027 routes all images through `next/image`. `framer-motion` is dynamically imported within `RevealOnView` so it lazy-loads after LCP — keeps initial JS ≤ 200 KB. |
| IV | Bilingual & RTL by Default | ✅ PASS | FR-005 catalog-only strings; FR-020 RTL parity at 4 breakpoints; FR-021 logical-CSS-only (ESLint guard from Feature 001 enforces); SC-002 covers 9 × 2 × 4 = 72 visual states; locale switcher in both Nav and Footer (Q2). |
| V | Spec-Driven, Phased Delivery | ✅ PASS | Predecessor (Feature 001) ships green per its acceptance criteria. Feature 002 ends static; Feature 003 (scroll-pinned timeline) is explicitly out of scope here (FR-012 + Assumptions). 6-block Features count (Q5) aligns with Feature 003's six segments so the next feature is a presentation swap, not a content rewrite. |
| Stack constraints | Next.js 15 + Tailwind + shadcn/ui + pnpm + Vercel + next-intl | ✅ PASS | No substitutions. `framer-motion` is the constitution-named small-reveal lib and is added under Principle III's lazy-load mandate. |
| Quality gates | lint/typecheck/build CI + visual review + axe + Lighthouse + reduced-motion screenshot | ✅ PASS | All six gates inherited from Feature 001's `web-ci.yml`; this feature's PR additionally requires a `prefers-reduced-motion: reduce` Playwright snapshot (gate 6) since `RevealOnView` introduces motion for the first time. |

**Result**: All gates pass. No entries required in Complexity Tracking.

## Project Structure

### Documentation (this feature)

```text
specs/002-static-sections/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/
│   └── section-api.md   # Reusable-primitive prop contracts (Section, PhoneFrame, RevealOnView, …)
├── checklists/
│   └── requirements.md  # Spec quality checklist (already created, all green)
└── tasks.md             # Created by /speckit-tasks (not yet)
```

### Source Code (repository root)

Only files **added or modified by this feature** are listed. Feature 001 paths
(`tailwind.config.ts`, `src/middleware.ts`, `src/i18n/`, `src/lib/seo.ts`, `src/lib/cn.ts`,
`src/lib/fonts.ts`, `src/app/api/og/route.ts`, `src/app/[locale]/layout.tsx`, etc.) remain
in place untouched.

```text
landingPage/
├── images/                                     # untouched — feeds Hero, Features, Admin
├── web/
│   ├── public/                                 # untouched (Feature 001 fonts, favicon, og fallback)
│   ├── src/
│   │   ├── app/
│   │   │   └── [locale]/
│   │   │       └── page.tsx                    # MODIFIED — replaces placeholder hero with the 9 composed sections
│   │   ├── components/
│   │   │   ├── ui/                             # untouched — Feature 001 shadcn primitives consumed here
│   │   │   ├── primitives/                     # NEW — feature-level shared building blocks
│   │   │   │   ├── Section.tsx                 # vertical rhythm + container + optional eyebrow/heading/sub
│   │   │   │   ├── PhoneFrame.tsx              # phone mockup wrapper for screenshots
│   │   │   │   ├── BrowserFrame.tsx            # browser mockup wrapper for admin dashboard screenshots
│   │   │   │   ├── Eyebrow.tsx                 # small uppercase tag above headings
│   │   │   │   ├── GradientText.tsx            # token-driven gradient on a span of headline text
│   │   │   │   ├── MutedText.tsx               # secondary-color body copy
│   │   │   │   └── RevealOnView.tsx            # framer-motion fade/translate, dynamic-imported, reduced-motion fallback
│   │   │   ├── sections/                       # NEW — one file per section
│   │   │   │   ├── nav.tsx                     # sticky header + horizontal menu / mobile sheet + LocaleSwitcher
│   │   │   │   ├── hero.tsx                    # eyebrow + headline + sub + in-page anchor link + PhoneFrame
│   │   │   │   ├── features.tsx                # exactly 6 FeatureBlock children
│   │   │   │   ├── feature-block.tsx           # single Features row (copy + screenshot via PhoneFrame)
│   │   │   │   ├── how-it-works.tsx            # 3 numbered steps
│   │   │   │   ├── doctor-cards.tsx            # ≥3 cards with initials avatars + verified + rating
│   │   │   │   ├── admin-portal.tsx            # navy two-column with BrowserFrame
│   │   │   │   ├── faq.tsx                     # shadcn Accordion driven by FAQ entries
│   │   │   │   ├── final-cta.tsx               # full-bleed navy + jump-to-features link
│   │   │   │   └── footer.tsx                  # 4-column grid + LocaleSwitcher + brand/social
│   │   │   └── layout/
│   │   │       └── locale-switcher.tsx         # untouched (Feature 001) — now also rendered in Footer
│   │   ├── content/                            # NEW — typed sample data (NOT i18n strings; pure structure)
│   │   │   ├── doctors.ts                      # DoctorCardSample[] (name keys + specialty keys + rating)
│   │   │   ├── faq.ts                          # FAQEntry[] (question/answer key pairs)
│   │   │   └── nav-links.ts                    # NavLink[] (label key + anchor)
│   │   ├── i18n/
│   │   │   └── messages/
│   │   │       ├── en.json                     # MODIFIED — section copy added (sections.hero.*, sections.features.*, …)
│   │   │       └── ar.json                     # MODIFIED — Arabic translations for every new key
│   │   └── lib/
│   │       └── motion.ts                       # NEW — easing/duration tokens + reduced-motion helper used by RevealOnView
│   └── tests/
│       ├── unit/
│       │   ├── primitives.test.ts              # Section/Eyebrow/MutedText render & token classes
│       │   └── content.test.ts                 # doctors.ts initials derivation; faq.ts shape
│       └── e2e/
│           ├── sections.spec.ts                # all 9 sections render in order on /en and /ar
│           ├── sticky-nav.spec.ts              # hash navigation lands below the sticky Nav
│           ├── faq-keyboard.spec.ts            # FAQ Accordion is reachable + togglable via keyboard
│           ├── rtl-parity.spec.ts              # snapshot diff at 375/768/1280/1536 on /ar
│           └── reduced-motion.spec.ts          # RevealOnView collapses under reduce media query
└── specs/002-static-sections/...
```

**Structure Decision**: Continue the Feature 001 frontend-only layout. Two new top-level
directories appear under `web/src/`: `components/primitives/` (the seven shared building
blocks called out in FR-003) and `components/sections/` (one file per section, FR-002's
"independently testable" mandate). Sample data tables live under `web/src/content/` so
they are typed and importable from tests without coupling to i18n; user-facing strings
themselves continue to flow through `web/src/i18n/messages/{en,ar}.json`. No new server
routes; the `[locale]/page.tsx` page composes the nine sections.

## Phase 0: Outline & Research

See [research.md](./research.md). Topics resolved:

1. **Sticky Nav offset strategy** — choose `scroll-margin-block-start` on each section
   element over JavaScript scroll-to handlers. Reason: pure CSS, no main-thread cost, no
   layout-shift risk, works with the browser's native hash navigation. Constant value
   sourced from a Tailwind token tied to Nav height.
2. **`RevealOnView` motion implementation** — dynamic `import('framer-motion')` inside
   the component so it never enters the initial document JS payload; render children
   immediately as static markup, swap to motion-wrapped element after hydration only when
   `prefers-reduced-motion` is not `reduce`. Falls back to plain markup on motion-reduce
   and during SSR.
3. **Initials derivation for Doctor Cards** — derive at module load from the localized
   name string (first letter of first name + first letter of last name, uppercase).
   Avoids carrying redundant data and keeps `en` / `ar` initials consistent with whatever
   names the marketing team chooses.
4. **Sample doctor name strategy** — use clearly-fictional names referenced via i18n keys
   (e.g., `sections.doctors.items.0.name = "Dr. Sara Khan"`) rather than real persons,
   sidestepping likeness/consent and aligning with the no-photos decision (Q4).
5. **Hero "scroll to Features" anchor** — render as a real `<a href="#features">`
   (logical `href`, no `onClick`). Avoids JS for a core nav action and gives keyboard
   users + screen readers the same affordance as mouse users. Smooth-scroll behavior
   comes from CSS `scroll-behavior: smooth` already declared in `globals.css`, with the
   reduced-motion guard automatically disabling it for that audience.
6. **Locale switcher reuse in Footer** — render the existing Feature 001
   `LocaleSwitcher` component twice (once inside `nav.tsx`, once inside `footer.tsx`)
   rather than introducing a stateful provider; the underlying control is link-based, so
   two instances are independent and trivially safe.
7. **FAQ data shape** — store question/answer pairs as `FAQEntry` objects keyed by
   stable IDs in `content/faq.ts`; the actual localized text lives under
   `sections.faq.items.<id>.{question,answer}` in the message catalogs. Lets us reorder
   the visual list without diffing translation files.

All NEEDS CLARIFICATION resolved (none generated — Q1–Q5 from the clarification session
covered every blocking decision).

## Phase 1: Design & Contracts

**Prerequisites**: `research.md` complete ✅

Outputs created:

- [data-model.md](./data-model.md) — entities `Section`, `DoctorCardSample`, `FAQEntry`,
  `NavLink`, `FooterLinkGroup` with field-level types and validation rules.
- [contracts/section-api.md](./contracts/section-api.md) — public prop contracts for the
  seven shared primitives (`Section`, `PhoneFrame`, `BrowserFrame`, `Eyebrow`,
  `GradientText`, `MutedText`, `RevealOnView`) so section files compose them deterministically
  and the unit tests can pin behavior.
- [quickstart.md](./quickstart.md) — running the new page locally, switching locales,
  running the section / RTL / reduced-motion test suites, and the manual visual-review
  checklist (9 × 2 × 4 = 72 states).

**Agent context update**: `CLAUDE.md` between `<!-- SPECKIT START -->` /
`<!-- SPECKIT END -->` markers updated to point at this plan.

### Post-design Constitution Re-check

| # | Principle | Status | Notes |
|---|---|---|---|
| I | Design System Fidelity | ✅ | data-model + contracts force every visual prop through tokens; no `style={{}}` props are exposed on primitives. |
| II | Accessibility & Motion | ✅ | `RevealOnView` contract mandates a no-motion fallback path; FAQ uses shadcn Accordion (keyboard semantics for free); each section has a `<section aria-labelledby>` + heading id. |
| III | Performance Budget | ✅ | `framer-motion` reaches the bundle only via `RevealOnView`'s dynamic import; `next/image` carries every screenshot with explicit dimensions; 6 feature blocks lazy-load below-the-fold images. |
| IV | Bilingual & RTL | ✅ | Every section's contract requires `aria-label`/copy via i18n key; `Section`'s padding uses `padding-inline`; sticky Nav uses logical `inset-inline`; reveal translations use `translateY` (axis-neutral) only. |
| V | Phased Delivery | ✅ | Six Features blocks (Q5) match Feature 003's six segments; static fallback is the same DOM Feature 003 will pin, so swap is mechanical. |

All gates still pass. Complexity Tracking remains empty.

## Complexity Tracking

> No violations.
