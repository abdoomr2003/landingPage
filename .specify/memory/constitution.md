<!--
SYNC IMPACT REPORT
==================
Version change: (none) → 1.0.0
Bump rationale: Initial ratification of the Tabibi Landing Page constitution.

Modified principles: (none — initial ratification)
Added principles:
  - I. Design System Fidelity (NON-NEGOTIABLE)
  - II. Accessibility & Inclusive Motion
  - III. Performance Budget
  - IV. Bilingual & RTL by Default
  - V. Spec-Driven, Phased Delivery

Added sections:
  - Technology & Stack Constraints
  - Quality Gates & Development Workflow
  - Governance

Removed sections: (none)

Templates requiring updates:
  ✅ .specify/templates/plan-template.md — Constitution Check gate already references this file generically; no edits needed
  ✅ .specify/templates/spec-template.md — no constitution-specific references; no edits needed
  ✅ .specify/templates/tasks-template.md — no constitution-specific references; no edits needed
  ✅ .specify/templates/checklist-template.md — no constitution-specific references; no edits needed

Follow-up TODOs: (none)
-->

# Tabibi Landing Page Constitution

## Core Principles

### I. Design System Fidelity (NON-NEGOTIABLE)

The Tabibi Design System defined in `designs/DESIGN.md` and `DESIGN.md` is the single source
of truth for color, typography, spacing, elevation, radius, and motion. Implementations MUST
consume design tokens from a centralized config (e.g., `tailwind.config.ts`) — raw hex codes,
ad-hoc font sizes, or magic spacing values are forbidden in component code. New visual
patterns MUST be added to the design system first, then to the token layer, then to
components, in that order.

**Rationale:** Tabibi's brand is trust-driven healthcare; visual drift erodes that trust and
multiplies rework when screens are reused across the patient app, admin portal, and marketing
site.

### II. Accessibility & Inclusive Motion

Every shipped page MUST meet WCAG 2.2 AA: keyboard-reachable interactive elements, visible
focus rings, semantic landmarks, color contrast ≥ 4.5:1 for body text, and `alt` text on all
informational imagery. All scroll-linked, pinned, or auto-playing animations MUST honor
`prefers-reduced-motion: reduce` by collapsing to a static, non-hijacking fallback. Motion
exists to clarify, never to gate content access.

**Rationale:** Healthcare audiences include older patients, assistive-tech users, and
vestibular-sensitive visitors. Accessibility failures here are reputational and regulatory
risk, not polish.

### III. Performance Budget

Every page MUST ship with: Lighthouse Performance ≥ 90 on mobile, LCP ≤ 2.5 s on a simulated
4G mid-tier device, CLS = 0, and total initial JS ≤ 200 KB gzipped. Heavy animation libraries
(GSAP, Lottie) MUST be code-split and lazy-loaded after the LCP element renders. Images MUST
go through `next/image` with explicit dimensions; raw `<img>` tags are reserved for
animation-internal swaps where `next/image` would interfere. Performance regressions caught
in CI are blocking, not advisory.

**Rationale:** The landing page is the conversion funnel. Each second of LCP measurably costs
sign-ups, and bloat is easier to prevent than to remove.

### IV. Bilingual & RTL by Default

The product targets English and Arabic speakers. All layout MUST use CSS logical properties
(`padding-inline`, `margin-inline-start`, etc.) rather than directional ones. Strings MUST
flow through `next-intl` from day one — no hard-coded user-facing copy in components.
Animations with directional translation MUST mirror their axis when `dir="rtl"`. A locale
switch MUST be testable on every page before that page is considered done.

**Rationale:** Retrofitting RTL after the fact reliably breaks layouts and motion timelines;
designing bidirectionally from the first commit is materially cheaper.

### V. Spec-Driven, Phased Delivery

Work MUST flow through the Spec-Kit pipeline: `specify → clarify → plan → tasks → analyze →
implement`. The landing page is decomposed into three sequential features — `001-scaffold`,
`002-static-sections`, `003-scroll-animations` — and a downstream feature MUST NOT begin
until its predecessor's acceptance criteria are demonstrably green (build passes, preview
deployed, manual review signed off). No feature merges to the default branch with
`TODO`-blocked spec items unresolved.

**Rationale:** Phased delivery keeps each spec small enough to review honestly and prevents
the animation layer from being built on an unstable static foundation.

## Technology & Stack Constraints

The project MUST use the following stack; substitutions require a constitution amendment:

- **Framework:** Next.js 15 (App Router) with TypeScript in strict mode.
- **Styling:** Tailwind CSS with all design tokens declared in `tailwind.config.ts`.
- **Components:** shadcn/ui as the primitive layer; custom components compose primitives,
  they do not reimplement them.
- **Motion:** GSAP 3.13+ with ScrollTrigger for pinned/scrubbed timelines; Framer Motion for
  small in-view reveals. Both MUST be lazy-loaded; neither may appear in the initial
  document JS payload.
- **i18n:** `next-intl` for English (`en`) and Arabic (`ar`) locales.
- **Hosting:** Vercel; every PR MUST produce a preview deployment.
- **Package manager:** pnpm.

External assets (fonts, icons, images) MUST be self-hosted or served via `next/font` /
`next/image`. Third-party trackers and analytics SDKs require explicit approval and MUST load
asynchronously after the page is interactive.

## Quality Gates & Development Workflow

The following gates are blocking on every pull request:

1. **Static checks:** `pnpm lint`, `pnpm typecheck`, `pnpm build` MUST all pass in CI.
2. **Constitution Check:** the `/speckit-plan` Constitution Check section MUST list zero
   unresolved violations, or every violation MUST be justified in the Complexity Tracking
   section with a concrete simpler-alternative analysis.
3. **Visual review:** at least one reviewer MUST verify the Vercel preview at the four
   breakpoints 375 / 768 / 1280 / 1536 in both `en` and `ar` locales.
4. **Accessibility scan:** axe-core (or equivalent) MUST report zero serious or critical
   issues on any modified route.
5. **Performance scan:** Lighthouse CI MUST report Performance ≥ 90 on the affected route;
   any regression > 5 points from the baseline is blocking.
6. **Reduced-motion verification:** any PR touching animation MUST include a screenshot or
   recording of the `prefers-reduced-motion: reduce` fallback.

Branch naming follows Spec-Kit conventions (`NNN-short-slug`). Direct pushes to the default
branch are forbidden; all changes flow through reviewed pull requests.

## Governance

This constitution supersedes ad-hoc conventions, individual preferences, and prior informal
practices. When guidance in this file conflicts with another document, this file wins until
amended.

**Amendment procedure.** Proposed amendments MUST be raised as a pull request that updates
this file, bumps the version per the policy below, updates the Sync Impact Report comment at
the top of the file, and propagates changes to dependent templates under
`.specify/templates/`. At least one maintainer review is required to merge.

**Versioning policy.** The constitution uses semantic versioning:

- **MAJOR** — a principle is removed or its meaning is materially redefined in a backward-
  incompatible way; or a non-negotiable rule is relaxed.
- **MINOR** — a new principle or section is added; existing guidance is materially expanded.
- **PATCH** — wording, typo, or non-semantic clarification.

**Compliance review.** Every `/speckit-plan` run MUST execute the Constitution Check gate
against this file. Quarterly, maintainers MUST audit the most recently merged feature for
drift from the principles above and open follow-up issues for any divergence.

**Runtime guidance.** For day-to-day development conventions not encoded here (file layout,
naming, commit style), consult `CLAUDE.md` and the active Spec-Kit plan in `specs/`. Those
documents MUST defer to this constitution where they overlap.

**Version**: 1.0.0 | **Ratified**: 2026-05-04 | **Last Amended**: 2026-05-04
