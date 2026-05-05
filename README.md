# Tabibi — Landing Page

The "front door" for Tabibi, a healthcare platform connecting patients with trusted doctors. This repository contains the landing page web app plus the [Spec Kit](https://github.com/github/spec-kit) workflow that drives feature delivery.

## Repository layout

| Path | Purpose |
| --- | --- |
| `web/` | The Next.js 15 landing page app. See [`web/README.md`](web/README.md) for setup, scripts, and architecture. |
| `specs/` | Per-feature spec, plan, tasks, and contracts (Spec Kit artifacts). |
| `.specify/` | Spec Kit configuration, templates, scripts, and extensions (constitution, branching, auto-commit, etc.). |
| `.agents/skills/` | Skill definitions used by the Spec Kit workflow agents. |
| `designs/`, `images/` | Reference designs and visual assets. |
| `PRODUCT.md` | Product brief — users, purpose, brand personality, design principles. |
| `DESIGN.md` | Design system notes. |
| `PLAN.md` | High-level program plan across features. |
| `CLAUDE.md` | Project instructions for Claude Code (active feature, invariants). |

## Quick start

```bash
cd web
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The full set of scripts (lint, typecheck, unit/E2E tests, token audit) lives in `web/README.md`.

## Tech stack

- **Framework**: Next.js 15 (App Router), TypeScript strict mode
- **Styling**: Tailwind CSS with a token-based design system, shadcn/ui primitives
- **i18n**: `next-intl` with English (LTR) and Arabic (RTL) locales
- **Animation**: `framer-motion` for reveal/parallax; GSAP 3.13 + ScrollTrigger (lazy-loaded) for scroll-driven sequences
- **Testing**: Vitest (unit), Playwright + axe (E2E and accessibility), Lighthouse CI
- **Tooling**: pnpm, ESLint, Prettier

## Spec-driven workflow

Features are developed through the Spec Kit lifecycle:

1. **`/speckit.specify`** — capture the feature in `specs/<NNN>-<slug>/spec.md`.
2. **`/speckit.clarify`** — resolve underspecified areas.
3. **`/speckit.plan`** — produce `plan.md` plus design artifacts (data model, contracts, quickstart).
4. **`/speckit.tasks`** — generate a dependency-ordered `tasks.md`.
5. **`/speckit.analyze`** — cross-artifact consistency check.
6. **`/speckit.implement`** — execute the tasks.

The active feature is recorded in [`CLAUDE.md`](CLAUDE.md). Project-wide rules (accessibility, RTL integrity, motion gates, performance budgets) live in [`.specify/memory/constitution.md`](.specify/memory/constitution.md).

## Accessibility & internationalization

- WCAG AA contrast minimum, full keyboard navigability, semantic HTML.
- RTL-first architecture: logical CSS properties, sign-flipped horizontal translates in motion.
- Motion is gated by `prefers-reduced-motion`, viewport ≤ 768 px, and keyboard `:focus-visible` — any one forces the static fallback.

## License

Proprietary — internal Tabibi project. All rights reserved.
