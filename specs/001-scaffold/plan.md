# Implementation Plan: Project Scaffold & Design-System Shell

**Branch**: `001-scaffold` | **Date**: 2026-05-04 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `specs/001-scaffold/spec.md`

## Summary

Stand up a deployable Next.js 15 (App Router) shell at `landingPage/web/` that proves the
Tabibi Design System is wired end-to-end: brand fonts via `next/font`, all visual values
sourced from `tailwind.config.ts` design tokens, shadcn/ui primitive set generated and
ready, `next-intl` plumbed for `en` and `ar` with `<html lang dir>` driven by an active
locale (logical CSS properties enforce mirror-able layout), an SEO metadata helper plus a
dynamic OG image route, and a CI pipeline (lint + typecheck + build) gated to a Vercel
preview deployment per pull request. Outcome: a Tabibi-branded blank page with a
placeholder hero scoring ≥ 95 across all four Lighthouse categories.

## Technical Context

**Language/Version**: TypeScript 5.6+ (strict), Node.js 20 LTS
**Primary Dependencies**: Next.js 15 (App Router), React 19, Tailwind CSS 3.4, shadcn/ui
(Radix primitives), `next-intl` 3.x, `next/font` (Manrope + Inter), `@vercel/og` (OG image
route), `clsx` + `tailwind-merge`
**Storage**: N/A (static marketing shell; no persistence in this feature)
**Testing**: Vitest for unit/utility tests; Playwright smoke (locale switch + RTL render);
axe-core via Playwright; Lighthouse CI in PR workflow
**Target Platform**: Modern evergreen browsers (Chrome/Edge/Firefox/Safari, last 2
versions) + iOS Safari 16+ on mobile; Vercel Edge runtime for OG route
**Project Type**: Web application (frontend-only marketing site; no backend service)
**Performance Goals**: Lighthouse ≥ 95 in Performance/Accessibility/Best Practices/SEO on
the empty shell; LCP ≤ 2.5 s and FCP ≤ 1.5 s on simulated 4G mid-tier mobile; CLS = 0;
initial JS ≤ 200 KB gzipped
**Constraints**: No external font requests at runtime; no raw hex codes in component code;
all directional CSS via logical properties; honors `prefers-reduced-motion: reduce`
globally; unknown locales redirect to `en`
**Scale/Scope**: One marketing page (placeholder hero only at this stage), 2 locales,
~5 shadcn primitives, ~12 implementation tasks

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Evaluated against `.specify/memory/constitution.md` v1.0.0.

| # | Principle / Rule | Status | Evidence |
|---|---|---|---|
| I | Design System Fidelity (NON-NEGOTIABLE) | ✅ PASS | All tokens consumed from `tailwind.config.ts`; FR-002 forbids raw hex; SC-004 enforces grep audit. |
| II | Accessibility & Inclusive Motion | ✅ PASS | Lighthouse a11y ≥ 95 (SC-002); `prefers-reduced-motion` honored globally (FR-014); axe-core in CI. |
| III | Performance Budget | ✅ PASS | SC-002/003 lock LCP/FCP/Lighthouse; `next/font` self-hosts; no animation libs in initial bundle (none used in this feature). |
| IV | Bilingual & RTL by Default | ✅ PASS | `next-intl` with `en` + `ar` (FR-004); logical properties only (FR-005); locale-switch acceptance test (US 2). |
| V | Spec-Driven, Phased Delivery | ✅ PASS | This is feature 001 of the 3-feature pipeline; predecessor: none; downstream features blocked until this ships green. |
| Stack constraints | Next.js 15 + Tailwind + shadcn + pnpm + Vercel + next-intl | ✅ PASS | Locked in Technical Context above; no substitutions. |
| Quality gates | lint/typecheck/build CI + visual review + axe + Lighthouse + reduced-motion screenshot | ✅ PASS | CI workflow scoped in this plan (FR-010, FR-011); Lighthouse CI added. |

**Result**: All gates pass. No entries required in Complexity Tracking.

## Project Structure

### Documentation (this feature)

```text
specs/001-scaffold/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/
│   ├── og-image.md      # /api/og query contract
│   └── seo-metadata.md  # SEO helper input/output contract
├── checklists/
│   └── requirements.md  # Spec quality checklist (already created)
└── tasks.md             # Created by /speckit-tasks (not yet)
```

### Source Code (repository root)

```text
landingPage/
├── designs/                       # untouched — design system source of truth
├── images/                        # untouched — screen mockups
├── web/                           # NEW — Next.js app for this feature onward
│   ├── public/
│   │   ├── favicon.ico
│   │   └── og/                    # static OG fallback assets
│   ├── src/
│   │   ├── app/
│   │   │   ├── [locale]/
│   │   │   │   ├── layout.tsx     # <html lang dir> via params.locale
│   │   │   │   ├── page.tsx       # placeholder hero
│   │   │   │   └── not-found.tsx
│   │   │   ├── api/
│   │   │   │   └── og/route.ts    # @vercel/og dynamic image
│   │   │   ├── globals.css        # Tailwind layers + reduced-motion guard
│   │   │   └── robots.ts, sitemap.ts
│   │   ├── components/
│   │   │   ├── ui/                # shadcn primitives (button, card, accordion, sheet, navigation-menu)
│   │   │   ├── layout/
│   │   │   │   ├── locale-switcher.tsx
│   │   │   │   └── placeholder-hero.tsx
│   │   │   └── providers/
│   │   │       └── locale-provider.tsx
│   │   ├── i18n/
│   │   │   ├── config.ts          # locales = ['en','ar'], defaultLocale = 'en'
│   │   │   ├── request.ts         # next-intl request config
│   │   │   └── messages/{en,ar}.json   # empty objects, valid JSON
│   │   ├── lib/
│   │   │   ├── seo.ts             # buildMetadata({ title, description, path, locale })
│   │   │   ├── fonts.ts           # next/font Manrope + Inter
│   │   │   └── cn.ts              # clsx + tailwind-merge
│   │   └── middleware.ts          # next-intl locale negotiation
│   ├── tests/
│   │   ├── unit/seo.test.ts
│   │   └── e2e/locale-switch.spec.ts
│   ├── tailwind.config.ts         # all Tabibi tokens
│   ├── postcss.config.mjs
│   ├── next.config.mjs            # next-intl plugin
│   ├── tsconfig.json              # strict
│   ├── eslint.config.mjs
│   ├── .prettierrc
│   ├── package.json
│   ├── pnpm-lock.yaml
│   └── README.md                  # quickstart for new contributors
├── .github/
│   └── workflows/
│       └── web-ci.yml             # lint + typecheck + build + lighthouse-ci
├── vercel.json                    # rootDirectory: landingPage/web
└── specs/001-scaffold/...
```

**Structure Decision**: Frontend-only web app. Code lives in `landingPage/web/` so the
existing design artifacts (`designs/`, `images/`, `PRODUCT.md`) remain alongside the
implementation in one repo. No backend; the only server route is the OG image endpoint,
which runs on Vercel's edge runtime.

## Phase 0: Outline & Research

See [research.md](./research.md). Topics resolved:

1. App Router locale routing pattern (`[locale]` segment vs. domain-based) — chose
   path-segment routing for SEO + zero-config previews.
2. shadcn/ui style system in App Router — generate primitives into `src/components/ui/`,
   keep CSS variables on `:root` to allow future theme swaps.
3. RTL strategy — pure logical-property CSS via Tailwind plugin; no `tailwindcss-rtl`
   needed because Tailwind 3.4 already supports `ms-*`, `me-*`, `ps-*`, `pe-*`, etc.
4. OG image route — `@vercel/og` on Edge runtime; cache `s-maxage=86400`.
5. Lighthouse CI — `treosh/lighthouse-ci-action` against the Vercel preview URL extracted
   from the deployment status.
6. Vercel monorepo configuration — `vercel.json` at repo root sets
   `rootDirectory: "landingPage/web"` so the existing repo (which holds many sibling
   projects) can deploy only this app.

All NEEDS CLARIFICATION resolved.

## Phase 1: Design & Contracts

**Prerequisites**: `research.md` complete ✅

Outputs created:

- [data-model.md](./data-model.md) — entities (Locale, DesignToken category map, RouteMetadata)
- [contracts/seo-metadata.md](./contracts/seo-metadata.md) — `buildMetadata` input/output
- [contracts/og-image.md](./contracts/og-image.md) — `/api/og` query schema + response
- [quickstart.md](./quickstart.md) — clone-to-running-server in under 15 minutes (SC-001)

**Agent context update**: `CLAUDE.md` between `<!-- SPECKIT START -->` /
`<!-- SPECKIT END -->` markers updated to point at this plan.

### Post-design Constitution Re-check

| # | Principle | Status | Notes |
|---|---|---|---|
| I | Design System Fidelity | ✅ | data-model.md enumerates token categories; quickstart documents the grep audit. |
| II | Accessibility & Motion | ✅ | quickstart includes axe + reduced-motion screenshot steps. |
| III | Performance Budget | ✅ | OG route on Edge; no animation libs imported; bundle budget asserted in CI. |
| IV | Bilingual & RTL | ✅ | Locale entity + middleware contract; e2e test enumerated in tasks. |
| V | Phased Delivery | ✅ | tasks.md will be generated next via `/speckit-tasks`. |

All gates still pass. Complexity Tracking remains empty.

## Complexity Tracking

> No violations.
