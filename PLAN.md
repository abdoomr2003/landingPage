# Tabibi Landing Page — Master Plan

This document is the single resume point for the Tabibi landing-page build. It records
**why** we are building this, **what** we are building, **how** we have structured the
work, **where** every artifact lives, **what is done**, and **exactly which command to
run next**. A fresh contributor (or a fresh Claude session) should be able to read only
this file plus the artifacts it links to and continue without losing context.

Last updated: **2026-05-04**
Active branch: **`001-scaffold`**
Active feature directory: **`specs/001-scaffold/`** (recorded in `.specify/feature.json`)

---

## 1. Product context

**Tabibi** is a healthcare booking platform with two product surfaces:

- A **patient app** for finding and booking trusted doctors (primary audience: ages
  20–50, tech-comfortable, Middle East + English-speaking markets).
- A **clinic / admin portal** used by doctors and clinic administrators to manage their
  practice.

The landing page is, per `PRODUCT.md`, *"the front door for Tabibi. Its primary goal is
to establish immediate trust and drive conversions (app downloads and account sign-ups)."*

It serves both audiences on one page: patients above the fold, admins introduced lower
down via their own dedicated section. Because the brand is healthcare, **trust signals
(verified doctors, accessibility, performance) are not nice-to-haves — they are the
product**.

### Source materials already in the repo

| Path | What it is | Used for |
|---|---|---|
| `designs/DESIGN.md`, `DESIGN.md` | Tabibi Design System (colors, type, spacing, motion, components, RTL rules) | Single source of truth for `tailwind.config.ts` and every component |
| `designs/screen.png`, `designs/screen_1.png` | Reference compositions | Layout references for Hero + Features |
| `PRODUCT.md` | Positioning, audience, copy direction, FAQ | Section copy for Feature 002 |
| `images/Screenshot 2026-05-04 *.png` | Patient + admin app screenshots | Hero phone mockup, Features scroller, Admin section |
| `images/image_2026-05-04_*.png` | Additional admin/dashboard screens | Admin Portal section |
| `.specify/` | Spec-Kit framework templates, scripts, extensions | The workflow that drives everything below |

---

## 2. Goal

Ship a production-grade marketing site for Tabibi with three properties:

1. A buildable Next.js implementation under `landingPage/web/` driven by the existing
   Tabibi Design System.
2. An **Apple-style scroll-pinned features section** that smoothly transitions between
   patient and admin app screens (sourced from `images/`) as the user scrolls — one
   continuous pinned timeline covering both portals.
3. The whole effort orchestrated through **Spec-Kit** (`specify → clarify → plan →
   tasks → analyze → implement`), split into three sequential features so each PR stays
   reviewable.

---

## 3. Constitution (immutable rules — `.specify/memory/constitution.md` v1.0.0)

Five principles, ratified 2026-05-04. Changing any of them requires a constitution
amendment PR with a version bump.

### Principle I — Design System Fidelity (NON-NEGOTIABLE)
- All visual values come from `tailwind.config.ts` tokens.
- Zero raw hex codes in component code (CI grep audit `pnpm audit:tokens`).
- New visual patterns: **design system → token layer → component**, in that order.

### Principle II — Accessibility & Inclusive Motion
- WCAG 2.2 AA on every shipped page (axe-core in CI).
- Keyboard reachable, visible focus rings, semantic landmarks, contrast ≥ 4.5:1.
- All scroll-linked / pinned / auto-playing motion **must** honor
  `prefers-reduced-motion: reduce` with a static, non-hijacking fallback.

### Principle III — Performance Budget
- Lighthouse Performance ≥ 90 (and ≥ 95 for the empty shell).
- LCP ≤ 2.5 s on simulated 4G mid-tier mobile.
- CLS = 0.
- Initial JS ≤ 200 KB gzipped.
- Heavy animation libs (GSAP, Lottie) **must** code-split + lazy-load after LCP.
- All images via `next/image` (or animation-internal `<img>` swaps where required).

### Principle IV — Bilingual & RTL by Default
- English (`en`) + Arabic (`ar`) supported from day one.
- CSS **logical properties only** (`padding-inline`, `margin-inline-start`, `ms-*`,
  `me-*`, `text-start`, `text-end`). ESLint guard fails on `ml-/mr-/pl-/pr-/left-/
  right-/text-left/text-right`.
- Strings via `next-intl` from day one — no hard-coded user-facing copy.
- Animations with directional translation mirror their axis when `dir="rtl"`.

### Principle V — Spec-Driven, Phased Delivery
- Work flows through Spec-Kit pipeline.
- Three sequential features (`001-scaffold`, `002-static-sections`,
  `003-scroll-animations`) — downstream cannot start until upstream's acceptance
  criteria are demonstrably green (build green, preview deployed, manual review signed
  off).
- No feature merges with `TODO`-blocked spec items unresolved.

### Stack constraints (also constitution-locked)
| Area | Decision |
|---|---|
| Framework | Next.js 15 (App Router) + TypeScript strict |
| Styling | Tailwind CSS, all tokens in `tailwind.config.ts` |
| Components | shadcn/ui primitives (own them, don't depend on a black-box theme) |
| Motion | GSAP 3.13 + ScrollTrigger (pinned/scrubbed); Framer Motion (small reveals) — both lazy-loaded |
| i18n | `next-intl` `en` (default) + `ar`; `Accept-Language` auto-detect at `/` |
| Hosting | Vercel; preview per PR; project `Root Directory: landingPage` |
| Package manager | pnpm |
| Testing | Vitest (unit), Playwright + axe-core (e2e), Lighthouse CI (perf budgets) |

### Six blocking PR gates
1. `pnpm lint && pnpm typecheck && pnpm build` all pass.
2. `/speckit-plan` Constitution Check has zero unresolved violations (or all justified
   in Complexity Tracking).
3. Visual review at 375 / 768 / 1280 / 1536 in both `en` and `ar` on the Vercel preview.
4. axe-core: zero serious/critical issues.
5. Lighthouse Performance ≥ 90 on the affected route; regression > 5 points blocks.
6. Any animation PR includes a `prefers-reduced-motion: reduce` screenshot/recording.

---

## 4. The three-feature roadmap

Each feature is one Spec-Kit chain. Feature N+1 cannot begin until Feature N ships
green.

### Feature 001 — `001-scaffold`  *(specified, planned, tasked — currently active)*

**Outcome.** A deployable Tabibi-branded blank Next.js shell at `landingPage/web/` with
a placeholder hero, working RTL toggle, dynamic OG image route, CI gates, Vercel
preview, and Lighthouse ≥ 95 on all four categories.

**User stories.**

| ID | Title | Priority | Independent test |
|---|---|---|---|
| US1 | Branded shell renders locally | P1 | `pnpm dev` → `/en` shows hero with Manrope/Inter + brand colors; `pnpm audit:tokens` exits 0 |
| US2 | RTL/Arabic toggle flips layout correctly | P1 | Switch to `/ar`; `<html lang="ar" dir="rtl">`; mirror at 4 breakpoints; no overflow |
| US3 | Quality gates protect the default branch | P1 | PR runs lint/typecheck/test/build/Playwright + Lighthouse ≥ 95 against preview |
| US4 | Shareable links render correct previews | P2 | `/en` emits OG/Twitter/canonical/alternate; `/api/og?...` returns 1200×630 PNG with cache headers |

**Functional requirements (16).** Summary; full text in `specs/001-scaffold/spec.md`:

- FR-001 dedicated `landingPage/web/` directory; FR-002 token-only visuals; FR-003
  self-hosted brand fonts; FR-004 two locales with switcher; FR-005 logical-property CSS
  + `<html lang dir>`; FR-006 placeholder hero; FR-007 reusable SEO metadata helper;
  FR-008 `/api/og` returning Tabibi-branded 1200×630 PNG; FR-009 baseline shadcn primitives
  (button, card, accordion, sheet, navigation-menu); FR-010 lint+format CI-blocking;
  FR-011 CI workflow blocking on lint/typecheck/build; FR-012 Vercel preview per PR;
  FR-013 README enabling 15-min onboarding; FR-014 global `prefers-reduced-motion`
  guard; FR-015 unknown locales redirect to `en`; **FR-016 (clarify-added)** root `/`
  auto-detects via `Accept-Language` (Arabic → `/ar`, else `/en`).

**Success criteria.**

| ID | Criterion |
|---|---|
| SC-001 | New contributor: clone → running dev server in ≤ 15 min |
| SC-002 | Lighthouse ≥ 95 in all 4 categories on the empty shell, mobile |
| SC-003 | FCP ≤ 1.5 s, LCP ≤ 2.5 s on simulated 4G |
| SC-004 | Zero raw hex codes in `src/components` (grep audit) |
| SC-005 | RTL mirror clean at 375/768/1280/1536 — no horizontal overflow |
| SC-006 | Preview URL within 5 min of push; CI blocks merge on any failure |
| SC-007 | `/api/og` returns valid 1200×630 PNG in < 1 s on cache miss; cacheable downstream |

**Clarifications (`Session 2026-05-04`).**

- **Q1 → A** — root `/` locale resolution: auto-detect via `Accept-Language` (Arabic
  browsers → `/ar`, else `/en`). Encoded as **FR-016**. T013 already implements this via
  `localeDetection: true`.
- **Q2 → A** — consent banner deferred. Only the strictly-necessary `next-intl` locale
  cookie is set, exempt from consent under GDPR/ePrivacy. Banner becomes mandatory the
  moment any non-essential cookie or tracker is introduced. Recorded in Assumptions.
- **Q3 (production canonical domain)** — **deferred** to implementation; placeholder
  `https://tabibi.app` until marketing decides; fed through `NEXT_PUBLIC_SITE_URL`.
- **Q4 (security headers / CSP)** — **deferred** to implementation; minimal headers
  block in `next.config.mjs` during US3 (T030–T034). Strict CSP waits until embeds /
  analytics decisions land in Feature 002+.

**Phases & 46 tasks.** Full list in `specs/001-scaffold/tasks.md`.

| Phase | Scope | Tasks | Story |
|---|---|---|---|
| 1. Setup | Next.js init, pnpm, tsconfig strict, ESLint/Prettier, runtime + dev deps | T001–T006 | — |
| 2. Foundational | Design tokens → `tailwind.config.ts`; `next/font` Manrope+Inter; `cn` util; locale config + middleware; `next-intl` plugin; `[locale]/layout.tsx` with `<html lang dir>`; `globals.css` + reduced-motion guard; shadcn init; 5 primitives; ESLint guard for directional utilities | T007–T019 | — |
| 3. US1 (P1) 🎯 MVP | Placeholder hero component; `/[locale]/page.tsx`; `not-found.tsx`; token-audit script; sentinel Vitest test for token values | T020–T024 | US1 |
| 4. US2 (P1) | Locale switcher; layout integration; `playwright.config.ts`; locale-switch e2e (incl. **FR-016** `Accept-Language` test); unknown-locale e2e | T025–T029 | US2 |
| 5. US3 (P1) | `.github/workflows/web-ci.yml` (lint/typecheck/unit/build/e2e jobs); Lighthouse CI job against Vercel preview; `vercel.json`; `.lighthouserc.json`; least-privilege workflow permissions | T030–T034 | US3 |
| 6. US4 (P2) | `lib/seo.ts` `buildMetadata()`; route metadata wiring; SEO helper unit tests (5 cases); `/api/og` Edge route; Arabic font asset; OG e2e; `robots.ts`/`sitemap.ts` with locale alternates | T035–T041 | US4 |
| 7. Polish | `web/README.md` (mirrors quickstart); `.gitignore`; `CONTRIBUTING.md` linking constitution; manual fresh-clone time test for SC-001; PR with screenshots + Lighthouse report | T042–T046 | — |

**Parallel opportunities.** 19 tasks marked `[P]`. After Phase 2 lands, Phases 3, 4, 5
are mutually independent — three contributors can work in parallel. Phase 6 depends on
US1 (page exists) + Phase 2 (locale config) but not on US2 or US3.

**MVP scope inside Feature 001:** Phases 1 + 2 + 3 (Setup + Foundational + US1). This
proves the design system is wired and unblocks Feature 002 exploration even before
US2/US3/US4 land.

**Artifacts** (all under `specs/001-scaffold/`):

```
specs/001-scaffold/
├── spec.md                       # 4 stories, 16 FRs, 7 SCs, Clarifications
├── plan.md                       # Tech context, Constitution Check (all green)
├── research.md                   # 7 decisions: locale routing, shadcn, RTL, OG, LH CI, Vercel monorepo, testing
├── data-model.md                 # Locale, DesignToken, RouteMetadata
├── contracts/
│   ├── seo-metadata.md           # buildMetadata() contract + 5 unit-test cases
│   └── og-image.md               # /api/og query/response/visual contract + 3 e2e tests
├── quickstart.md                 # Clone-to-running steps (proves SC-001)
├── tasks.md                      # 46 tasks across 7 phases
└── checklists/
    └── requirements.md           # Spec-quality checklist (all green)
```

### Feature 002 — `002-static-sections`  *(not yet specified)*

**Outcome.** Every section of the landing page built with **static** content and basic
in-view fade reveals. No scroll-pinned timeline yet. Mobile-first, verified at four
breakpoints in both locales. axe passes; Lighthouse Performance ≥ 90.

**Sections (from the master plan).**

| Section | Source assets | Key components |
|---|---|---|
| Nav | — | shadcn `NavigationMenu` + `Sheet` (mobile) |
| Hero | `images/Screenshot 2026-05-04 010857.png` | `<PhoneFrame>`, dual CTA, app-store badges |
| Features (static placeholder) | 6 patient screens from `images/` | Vertical stack of `<FeatureBlock>` — animation arrives in Feature 003 |
| How It Works | — | 3-step horizontal cards with numbered badges |
| Doctor Cards | sample data | shadcn `Card` + verified badge per `DESIGN.md` |
| Admin Portal | `image_2026-05-04_00-48-*.png` admin screens | Two-column: copy + dashboard screenshot, navy bg |
| FAQ | `PRODUCT.md` Q&A | shadcn `Accordion` |
| Final CTA | — | Full-bleed navy + gradient accent, dual CTA |
| Footer | — | 4-column link grid, locale switcher, social |

**Reusable primitives to build first.**

- `<Section>` — vertical rhythm, container, eyebrow + heading + sub.
- `<PhoneFrame>` and `<BrowserFrame>` for screenshots.
- `<Eyebrow>`, `<GradientText>`, `<MutedText>`.
- `<RevealOnView>` — thin Framer Motion wrapper around `motion.div` + `useInView`,
  honoring reduced-motion.

**Expected task count:** ~22 (one per section + one per primitive + responsive QA + a11y
audit + copy pass).

**Acceptance.** Each section is independently testable (Storybook story or playground
route). Copy lifted from `PRODUCT.md`. Imagery from `landingPage/images/`. Mobile-first.
WCAG 2.2 AA. Reduced-motion respected.

### Feature 003 — `003-scroll-animations`  *(not yet specified)*

**Outcome.** Replace Feature 002's static features stack with the **Apple-style pinned
scroll experience** that morphs through patient + admin screens in one continuous pinned
section, plus tasteful supporting motion (hero parallax, doctor-card stagger, nav blur
on scroll).

**Animation architecture.**

- Lazy-import GSAP + ScrollTrigger inside a `'use client'` `<FeaturesScroller>`,
  registered in `useEffect` so it never enters the initial JS bundle.
- One `ScrollTrigger.create({ pin: true, scrub: 0.5, end: '+=N*100%' })` covers the
  whole Features section.
- A master `gsap.timeline()` chains N segments (one per app screen). Each segment:
  1. Crossfade the phone-frame screenshot (`<img>` swap with opacity + slight Y/scale).
  2. Animate the side-text out (`translateX` + opacity) and the next text in.
  3. Update a step-indicator (1/6, 2/6, …) on the start-side rail.
- Patient screens segment + admin portal screens segment **share one scroller** so a
  single pin transitions through both portals — matches the user requirement.
- `gsap.matchMedia()` disables on `(max-width: 768px)` and on
  `(prefers-reduced-motion: reduce)` — falls back to the static stack from Feature 002.
- RTL: mirror translate axes when `dir="rtl"`.
- Preload only the first 2 screens; rest via `<link rel="preload" as="image">` injected
  when the scroller pins.

**Other motion polish.**
- Hero: parallax on phone mockup using Framer Motion `useScroll`.
- Doctor cards: stagger fade-up on view.
- Nav: blur-on-scroll background.

**Expected task count:** ~14 (install GSAP, scroller skeleton, pinned ScrollTrigger,
per-segment helper, image preloader, step indicator, RTL flip, reduced-motion fallback,
mobile fallback, hero parallax, nav blur, doctor stagger, perf pass with bundle
analyzer, cross-browser QA).

**Acceptance.**
- 60 fps on a mid-range laptop scrubbing the timeline.
- CLS = 0.
- LCP not regressed by GSAP bundle (lazy-load on idle, verify via
  `@next/bundle-analyzer`).
- Works in `en` (LTR) and `ar` (RTL) — direction flips translate axes correctly.
- `prefers-reduced-motion: reduce` → collapses to static stack, no scroll hijack.
- Lighthouse Performance ≥ 90 on the full page.

---

## 5. Project layout (target end state)

```
landingPage/
├── PLAN.md                          # this file
├── DESIGN.md, designs/              # design system source of truth (untouched)
├── PRODUCT.md                       # copy/positioning source (untouched)
├── images/                          # patient + admin app screenshots (untouched)
├── CLAUDE.md                        # agent context pointer (between SPECKIT markers)
├── vercel.json                      # buildCommand/outputDirectory for monorepo
├── .github/
│   └── workflows/
│       └── web-ci.yml               # lint + typecheck + unit + build + e2e + lighthouse
├── .specify/
│   ├── memory/constitution.md       # v1.0.0
│   ├── templates/                   # spec / plan / tasks / checklist / constitution
│   ├── extensions/git/              # git hook scripts
│   ├── extensions.yml               # hook wiring
│   ├── feature.json                 # current feature directory pointer
│   └── scripts/bash/                # check-prerequisites, setup-plan, etc.
├── specs/
│   ├── 001-scaffold/                # ✅ specified, planned, tasked, partially clarified
│   ├── 002-static-sections/         # ⏸ not yet started
│   └── 003-scroll-animations/       # ⏸ not yet started
└── web/                             # Next.js app (created by Feature 001 T001)
    ├── public/
    │   ├── favicon.ico
    │   ├── og/                      # static OG fallbacks
    │   └── fonts/                   # Arabic woff2 for OG route
    ├── src/
    │   ├── app/
    │   │   ├── layout.tsx           # passthrough; <html> moves into [locale]/
    │   │   ├── [locale]/
    │   │   │   ├── layout.tsx       # <html lang dir>; NextIntlClientProvider
    │   │   │   ├── page.tsx         # placeholder hero (F001) → real sections (F002)
    │   │   │   └── not-found.tsx
    │   │   ├── api/og/route.ts      # @vercel/og Edge runtime
    │   │   ├── globals.css          # Tailwind layers + reduced-motion guard
    │   │   ├── robots.ts
    │   │   └── sitemap.ts
    │   ├── components/
    │   │   ├── ui/                  # shadcn primitives (button, card, accordion, sheet, navigation-menu)
    │   │   ├── layout/
    │   │   │   ├── locale-switcher.tsx
    │   │   │   └── placeholder-hero.tsx     # F001 only; replaced in F002
    │   │   ├── sections/            # F002: nav, hero, features, how-it-works, doctors, admin, faq, cta, footer
    │   │   └── animations/
    │   │       └── FeaturesScroller.tsx     # F003 GSAP-pinned core
    │   ├── i18n/
    │   │   ├── config.ts            # locales, defaultLocale, localeMeta
    │   │   ├── request.ts           # next-intl getRequestConfig
    │   │   └── messages/{en,ar}.json
    │   ├── lib/
    │   │   ├── seo.ts               # buildMetadata()
    │   │   ├── fonts.ts             # next/font Manrope + Inter
    │   │   ├── cn.ts                # clsx + tailwind-merge
    │   │   └── motion.ts            # F003 shared easing/duration tokens, reduced-motion helper
    │   └── middleware.ts            # next-intl locale negotiation
    ├── tests/
    │   ├── unit/                    # Vitest (seo helper, token sentinel)
    │   └── e2e/                     # Playwright + axe (locale switch, og, unknown locale, F003 perf)
    ├── scripts/
    │   └── audit-tokens.sh          # rg-based grep guard for raw hex
    ├── tailwind.config.ts           # all Tabibi tokens
    ├── postcss.config.mjs
    ├── next.config.mjs              # next-intl plugin + headers()
    ├── tsconfig.json                # strict + noUncheckedIndexedAccess
    ├── eslint.config.mjs            # incl. directional-utility guard
    ├── .prettierrc, .prettierignore
    ├── .lighthouserc.json           # local LH parity with CI
    ├── playwright.config.ts
    ├── vitest.config.ts
    ├── package.json                 # pnpm; scripts: dev, build, lint, typecheck, test, test:e2e, audit:tokens
    ├── pnpm-lock.yaml
    └── README.md                    # mirrors quickstart.md
```

---

## 6. Design tokens — what `tailwind.config.ts` must contain

From `data-model.md` and `designs/DESIGN.md`. Every component **must** consume these via
Tailwind utilities or shadcn CSS variables; raw hex codes are forbidden.

| Category | Keys | Source / values |
|---|---|---|
| `colors.brand` | `primary`, `accent`, `navy` | `#3B82F6`, `#10B981`, `#0F172A` |
| `colors.neutral` | `0`–`950` | Cool-toned scale per design system |
| `colors.surface` | `default`, `subtle`, `inverted` | Background semantics |
| `fontFamily` | `display` (Manrope), `sans` (Inter) | `next/font/google` via `lib/fonts.ts` (CSS vars `--font-display`, `--font-sans`) |
| `fontSize` | `xs` … `display-xl` | 12 → 60 px steps per design system |
| `spacing` | `0` … `40` | 8 px base scale |
| `borderRadius` | `sm`, `md`, `lg`, `xl`, `full` | 4 / 8 / 12 / 16 / 9999 |
| `boxShadow` | `ambient`, `elevated`, `overlay` | Soft cool shadows from design system |
| `transitionTimingFunction` | `ease-out-expo`, `ease-in-out-quart` | Motion curves |

---

## 7. Interface contracts (Feature 001)

### `lib/seo.ts → buildMetadata(input)`

Input shape (full text in `specs/001-scaffold/contracts/seo-metadata.md`):

```ts
interface BuildMetadataInput {
  title: string;            // page title (no site suffix)
  description: string;      // ≤ 160 chars; throws RangeError otherwise
  path: string;             // route path WITHOUT locale prefix, e.g. '/' or '/about'
  locale: 'en' | 'ar';
  ogTitle?: string;
  ogSubtitle?: string;
  noindex?: boolean;
  imageOverrideUrl?: string;
}
```

Output guarantees: site-suffixed title (`X · Tabibi`), `metadataBase` from
`NEXT_PUBLIC_SITE_URL`, `alternates.canonical` = `/${locale}${path}`,
`alternates.languages` per supported locale, full `openGraph` block (1200×630), Twitter
`summary_large_image`, robots flipped by `noindex`.

Five test cases enumerated in the contract — all required to pass before US4 closes.

### `app/api/og/route.ts` (Edge runtime)

Query schema: `?title` (≤ 80 chars, truncated otherwise), `?subtitle` (≤ 120 chars,
optional), `?locale=en|ar` (selects font + RTL direction).

Response: 200 PNG 1200×630, `Cache-Control: public, immutable, no-transform,
s-maxage=86400, stale-while-revalidate=604800`.

Visual contract: navy background + radial primary gradient, Manrope wordmark top-start,
title centered (auto-fit 64–80 px, 3-line clamp), Arabic glyphs via shipped woff2 in
`/public/fonts/`. Three e2e cases enumerated.

---

## 8. Where we are — current status

| Step | Status | Output |
|---|---|---|
| `/speckit-constitution` | ✅ done | `.specify/memory/constitution.md` v1.0.0 |
| Feature 001 `before_specify` git hook | ✅ ran | branch `001-scaffold` created |
| Feature 001 `/speckit-specify` | ✅ done | `specs/001-scaffold/spec.md` (4 stories, 15 FRs, 7 SCs) |
| Feature 001 `/speckit-plan` | ✅ done | `plan.md` + `research.md` + `data-model.md` + `contracts/*` + `quickstart.md`; `CLAUDE.md` agent context updated |
| Feature 001 `/speckit-tasks` | ✅ done | `tasks.md` with 46 tasks across 7 phases |
| Feature 001 `/speckit-clarify` | ✅ partial | Q1 + Q2 answered (added FR-016 + Assumptions edit + T028 widened); Q3 + Q4 deferred to implementation |
| Feature 001 `/speckit-analyze` | ⏸ pending | Recommended next |
| Feature 001 `/speckit-implement` | ⏸ pending | Starts code generation in `landingPage/web/` |
| Feature 002 chain | ⏸ blocked | Starts after Feature 001 ships green (build green, preview reviewed) |
| Feature 003 chain | ⏸ blocked | Starts after Feature 002 ships green |

`.specify/feature.json` contents: `{ "feature_directory": "specs/001-scaffold" }`.

---

## 9. Resume instructions

To continue from a fresh session, run these in order. Stop when something fails and fix
the underlying cause; **do not** skip with `--no-verify` or similar (constitution rule
forbids bypassing hooks).

### Continuing Feature 001

```bash
cd /root/repo/landingPage
git status                                # confirm 001-scaffold branch
git branch --show-current                 # → 001-scaffold

# Recommended: cross-artifact consistency check before implement
/speckit-analyze
# Reads spec.md + plan.md + tasks.md and reports inconsistencies / gaps. Non-destructive.

# Execute Feature 001 tasks
/speckit-implement
#   Picks up unchecked tasks in specs/001-scaffold/tasks.md.
#   Runs Phase 1 (T001–T006) → Phase 2 (T007–T019) → Phase 3 US1 (T020–T024) → …
#   Honors the optional before_implement git-commit hook.
#   If interrupted, just re-run — it picks up where it left off.

# After implementation completes:
cd web
pnpm install
pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm test:e2e
pnpm dev   # smoke-test http://localhost:3000

# Open the PR. CI (web-ci.yml) must show all six gates green; Vercel preview must
# pass Lighthouse ≥ 95. Then merge.
```

### Starting Feature 002 (after Feature 001 merges)

```bash
cd /root/repo/landingPage

/speckit-specify  "Build the static landing page sections for Tabibi: Nav (with mobile Sheet),
                   Hero (phone mockup + dual CTA + app-store badges), Features (vertical
                   stack of 6 patient + admin screen blocks; static for now — animation
                   lands in Feature 003), How It Works (3-step), Doctor Cards (with
                   verified badge), Admin Portal (two-column with dashboard screenshot
                   on navy bg), FAQ (Accordion driven by PRODUCT.md), Final CTA
                   (full-bleed navy + dual CTA), Footer (4-column + locale switcher +
                   social). Build reusable primitives first: <Section>, <PhoneFrame>,
                   <BrowserFrame>, <Eyebrow>, <GradientText>, <MutedText>,
                   <RevealOnView>. Copy from PRODUCT.md, imagery from images/. Each
                   section independently testable. Mobile-first verified at
                   375/768/1280/1536 in en + ar. WCAG 2.2 AA, reduced-motion respected,
                   Lighthouse Performance ≥ 90."

/speckit-clarify    # answer 0–5 questions; expect: section ordering, FAQ source-of-truth, CTA destination URLs
/speckit-plan
/speckit-tasks
/speckit-analyze
/speckit-implement
# Same merge bar as Feature 001.
```

### Starting Feature 003 (after Feature 002 merges)

```bash
cd /root/repo/landingPage

/speckit-specify  "Replace the static Features section with an Apple-style scroll-pinned
                   experience. One ScrollTrigger pins the whole section; a master GSAP
                   timeline chains segments (one per app screen) covering BOTH patient
                   and admin screens in one continuous timeline. Each segment crossfades
                   the phone-frame screenshot, slides the side-text out/in, advances a
                   step indicator. Lazy-load GSAP + ScrollTrigger so neither enters the
                   initial JS bundle. Use gsap.matchMedia to disable on
                   (max-width: 768px) and (prefers-reduced-motion: reduce), falling back
                   to the static stack from Feature 002. Mirror translate axes when
                   dir='rtl'. Preload first 2 screens; inject preload links for the
                   rest when the scroller pins. Add hero parallax (Framer Motion
                   useScroll), doctor-card fade-up stagger, and nav blur-on-scroll.
                   Acceptance: ≥50 fps at 4× CPU throttle, CLS=0, Lighthouse Performance
                   ≥90 on the full page, GSAP not in initial bundle (verify with
                   @next/bundle-analyzer), works in en (LTR) and ar (RTL)."

/speckit-clarify    # expect questions about segment count, scrub speed, mobile UX
/speckit-plan
/speckit-tasks
/speckit-analyze
/speckit-implement
```

---

## 10. Critical files (cheat sheet)

| Path | Purpose |
|---|---|
| `landingPage/PLAN.md` | This file (resume point) |
| `landingPage/CLAUDE.md` | Agent context pointer (between `<!-- SPECKIT START -->` markers) |
| `landingPage/.specify/memory/constitution.md` | Governance, immutable stack, blocking PR gates |
| `landingPage/.specify/feature.json` | Active feature directory pointer |
| `landingPage/.specify/extensions.yml` | Hook wiring (git initialize / feature / commit) |
| `landingPage/specs/001-scaffold/spec.md` | Feature 001 spec + Clarifications |
| `landingPage/specs/001-scaffold/plan.md` | Feature 001 plan + Constitution Check |
| `landingPage/specs/001-scaffold/research.md` | Feature 001 R1–R7 decisions |
| `landingPage/specs/001-scaffold/data-model.md` | `Locale`, `DesignToken`, `RouteMetadata` |
| `landingPage/specs/001-scaffold/contracts/seo-metadata.md` | `buildMetadata()` contract |
| `landingPage/specs/001-scaffold/contracts/og-image.md` | `/api/og` contract |
| `landingPage/specs/001-scaffold/quickstart.md` | Clone-to-running steps |
| `landingPage/specs/001-scaffold/tasks.md` | 46 tasks |
| `landingPage/specs/001-scaffold/checklists/requirements.md` | Spec-quality checklist |
| `landingPage/designs/DESIGN.md`, `landingPage/DESIGN.md` | Design system source of truth |
| `landingPage/PRODUCT.md` | Copy/positioning source for Feature 002 |
| `landingPage/images/` | App screenshots for Hero, Features scroller, Admin section |
| `/root/.claude/plans/parsed-pondering-lecun.md` | Original master plan from `/plan` mode |

---

## 11. Open items / follow-ups (do not lose track of these)

- **Q3 — production canonical domain.** Resolve when `NEXT_PUBLIC_SITE_URL` is wired up
  in T032 (Vercel config) or T036 (page metadata). Placeholder `https://tabibi.app`
  until marketing confirms. Affects every canonical URL, OG `url`, and sitemap entry.
- **Q4 — security headers / CSP.** Add a minimal `headers()` block in
  `landingPage/web/next.config.mjs` during Phase 5 (US3, T030–T034). Baseline:
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `X-Frame-Options: DENY`
  Defer a strict CSP until after analytics/embed decisions in Feature 002+.
- **Vercel project setup (out of spec).** A maintainer must:
  1. Create the Vercel project pointing at this repo.
  2. Set Root Directory = `landingPage`.
  3. Add env var `NEXT_PUBLIC_SITE_URL` (production + preview).
  4. Add Vercel deploy-hook URL to GitHub secrets if used by `web-ci.yml`.
- **GitHub repo settings (out of spec).** Branch protection on `main`:
  - Require PR + ≥1 review.
  - Require status checks: `lint`, `typecheck`, `unit`, `e2e`, `build`, `lighthouse`.
  - Require linear history.
- **Arabic font for OG route (T039).** Acquire a license-cleared Arabic-capable woff2
  (e.g., IBM Plex Sans Arabic or Cairo) and place at
  `landingPage/web/public/fonts/<name>.woff2`. Reference it in
  `app/api/og/route.ts` via `fetch(new URL(...))`.
- **Quarterly constitution audit** (per Governance section). First audit due
  **2026-08-04** — review most recent merged feature for principle drift; open
  follow-up issues per divergence.
- **Spec-Kit integration drift.** `git status` shows modifications to several
  `.specify/` files (script tweaks during init). Review whether these are intentional
  before Feature 001 PR is opened — clean repo = easier reviews.

---

## 12. Glossary

| Term | Meaning |
|---|---|
| **Tabibi** | Brand name of the healthcare booking platform |
| **Patient app** | The consumer mobile app (iOS + Android) for booking doctors |
| **Admin portal** | The web dashboard used by clinics and doctors to manage practice |
| **Design System** | The body of token + component decisions in `designs/DESIGN.md` and `DESIGN.md`; constitution-backed |
| **Spec-Kit** | The `.specify/` framework: `specify → clarify → plan → tasks → analyze → implement` workflow with git hooks |
| **Constitution** | `.specify/memory/constitution.md` — immutable rules; amendments require a version-bumped PR |
| **Feature** | One Spec-Kit chain producing one merged PR. We have three: 001-scaffold, 002-static-sections, 003-scroll-animations |
| **Token** | A named design value (color/font/spacing/radius/shadow/easing) sourced from the Design System; component code consumes only tokens |
| **Logical CSS properties** | Direction-agnostic CSS (`padding-inline-start`, `margin-inline-end`, `ms-*`, `me-*`, `text-start`); mandated by Principle IV |
| **MVP scope** | Inside Feature 001: Phases 1+2+3 (Setup + Foundational + US1). Across the project: Feature 001 itself |
| **Pinned scroll** | GSAP ScrollTrigger pattern where a section stays fixed in the viewport while page scroll progress drives an internal timeline (Apple-style) |
