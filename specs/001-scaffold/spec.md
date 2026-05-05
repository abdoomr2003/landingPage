# Feature Specification: Project Scaffold & Design-System Shell

**Feature Branch**: `001-scaffold`
**Created**: 2026-05-04
**Status**: Draft
**Input**: User description: "Scaffold the Tabibi landing page Next.js project with design tokens, shadcn primitives, next-intl (en + ar), SEO/OG helpers, ESLint/Prettier, GitHub Actions CI, and Vercel config. Outcome: a Tabibi-branded blank shell with a placeholder hero, working RTL toggle, and Lighthouse ≥ 95."

## Clarifications

### Session 2026-05-04

- Q: When a visitor hits the bare root URL `/`, how should the locale be chosen? → A: Auto-detect from `Accept-Language`; redirect `/` → `/ar` for Arabic-preferring browsers, else `/en`.
- Q: Should this feature ship a cookie / consent banner? → A: No — defer. The shell sets only the strictly-necessary `next-intl` locale cookie, which is exempt from consent under GDPR/ePrivacy. A banner becomes required the moment any analytics or tracking cookie is introduced.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Branded shell renders locally (Priority: P1)

A developer joining the Tabibi landing-page repo clones it, installs dependencies, runs the
dev server, and sees a Tabibi-branded blank page (correct fonts, colors, spacing) with a
placeholder hero. They have proof that the design system is wired end to end before any
marketing content is written.

**Why this priority**: Without this, no later feature (static sections, scroll animations)
can begin. It is the gate that proves the design tokens, font loading, and routing baseline
all work together.

**Independent Test**: From a clean clone, run the documented install + dev commands. The
page MUST render the brand fonts, the brand color palette, and a placeholder hero using
tokens from the design system — no raw hex codes anywhere in component code.

**Acceptance Scenarios**:

1. **Given** a clean clone, **When** the developer runs install + dev, **Then** the home
   route renders without console errors and shows brand-typeface text on a brand-color
   background.
2. **Given** the running dev server, **When** the developer inspects any rendered element,
   **Then** the computed colors and font families match the values declared in the Tabibi
   Design System.

---

### User Story 2 - RTL/Arabic toggle flips layout correctly (Priority: P1)

A reviewer switches the locale from English to Arabic and confirms the entire shell mirrors
correctly: the document direction is `rtl`, the language attribute is `ar`, and any
horizontal spacing/alignment that was on the left now sits on the right (because the layout
uses logical CSS properties, not directional ones).

**Why this priority**: Bilingual + RTL support is a constitution-level non-negotiable.
Catching a directional CSS leak now is trivial; catching it after dozens of components ship
is expensive.

**Independent Test**: Visit the site at `/en` and `/ar` (or use the locale switcher).
Confirm `<html lang dir>` flips, the placeholder hero mirrors, and no element uses
`margin-left`/`padding-left` in a way that breaks under RTL.

**Acceptance Scenarios**:

1. **Given** the site loaded under the English locale, **When** the locale is changed to
   Arabic, **Then** `<html>` has `lang="ar"` and `dir="rtl"`.
2. **Given** the Arabic locale is active, **When** the placeholder hero is inspected,
   **Then** its content is mirrored without any horizontal overflow or clipped edges.

---

### User Story 3 - Quality gates protect the default branch (Priority: P1)

A contributor opens a pull request. Continuous integration automatically runs lint, type
checks, and a production build. A Vercel preview deployment is generated and linked on the
PR. A reviewer can open the preview and run a Lighthouse audit; the empty shell scores
≥ 95 on Performance, Accessibility, Best Practices, and SEO.

**Why this priority**: The constitution mandates blocking PR gates. Establishing them in the
scaffold ensures every later feature inherits them automatically.

**Independent Test**: Push a commit to a feature branch. Confirm CI runs and reports
pass/fail, a preview URL is posted, and a manual Lighthouse run on that URL hits the
score thresholds.

**Acceptance Scenarios**:

1. **Given** a pull request is opened, **When** CI completes, **Then** lint, type-check,
   and build steps all report success and block merge if any fail.
2. **Given** CI succeeds, **When** the reviewer opens the linked preview URL, **Then** a
   Lighthouse audit reports ≥ 95 in all four standard categories.

---

### User Story 4 - Shareable links render correct previews (Priority: P2)

A marketer pastes the production URL into Slack, WhatsApp, X, and LinkedIn. Each platform
renders a Tabibi-branded preview card with title, description, and an Open Graph image
generated dynamically by the site itself.

**Why this priority**: Social shares are an early conversion channel. The scaffold should
prove the SEO/OG plumbing works before content writers depend on it.

**Independent Test**: Use any standard link-preview debugger (e.g., the major social
platforms' link inspectors) against the deployed shell URL and confirm a non-default OG
image and meta description are returned.

**Acceptance Scenarios**:

1. **Given** the deployed shell, **When** the OG image route is requested, **Then** a PNG
   image with Tabibi branding is returned with appropriate cache headers.
2. **Given** the deployed shell, **When** standard `<meta>` and `<link>` tags are inspected,
   **Then** title, description, canonical URL, locale alternates, and OG/Twitter card tags
   are all present and locale-aware.

---

### Edge Cases

- A reviewer disables JavaScript: the placeholder hero MUST still render via server-side
  output; no critical content depends on client hydration.
- A reviewer enables `prefers-reduced-motion: reduce`: the shell MUST NOT trigger any
  motion (only static content exists at this stage; this guards against accidental defaults
  in primitives).
- A reviewer requests an unsupported locale (e.g., `/fr`): the system MUST redirect to the
  default locale (English) rather than render a 500.
- A reviewer requests the OG image route at high traffic: caching headers MUST allow
  downstream CDNs to serve repeat requests without re-rendering.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The project MUST live in a dedicated directory under the existing
  `landingPage/` folder so design and code coexist in one repo.
- **FR-002**: The project MUST consume design tokens (color, typography, spacing, radius,
  shadow, motion easing) from a single configuration file derived verbatim from the Tabibi
  Design System; component code MUST NOT contain raw hex codes or magic spacing numbers.
- **FR-003**: The project MUST self-host the brand typefaces (Manrope for display, Inter
  for body) with no external font requests at runtime.
- **FR-004**: The project MUST expose two locales — English (`en`) and Arabic (`ar`) —
  with locale-aware routing, a working locale switcher in the placeholder layout, and
  message catalogs that are empty but valid (no UI copy is required at this stage).
- **FR-005**: The root document MUST emit correct `lang` and `dir` attributes per active
  locale, and all layout MUST use CSS logical properties such that switching locale
  visually mirrors the layout without code changes.
- **FR-006**: The project MUST ship a placeholder hero on the home route that demonstrates
  the brand fonts, primary color, and spacing scale in use.
- **FR-007**: The project MUST provide a reusable SEO metadata helper that emits title,
  description, canonical URL, OG, and Twitter card tags per route, with locale alternates.
- **FR-008**: The project MUST expose an Open Graph image endpoint that returns a Tabibi-
  branded PNG sized 1200×630 with appropriate cache headers.
- **FR-009**: The project MUST ship a baseline component primitive set sufficient for
  Feature 002 to consume (button, card, accordion, sheet/drawer, navigation menu).
- **FR-010**: The project MUST include code-style enforcement (linting and formatting) that
  fails CI when violated.
- **FR-011**: The project MUST include a continuous-integration workflow that runs on every
  pull request and blocks merge when lint, type-check, or production-build steps fail.
- **FR-012**: The project MUST be configured to produce a preview deployment per pull
  request on the chosen hosting platform, with the preview URL discoverable from the PR.
- **FR-013**: The project MUST document the install/dev/build commands and the locale-
  switching workflow in a top-level README so a new contributor can be productive in
  under 15 minutes.
- **FR-014**: The project MUST honor `prefers-reduced-motion: reduce` at the global CSS
  layer so any primitive that later adopts motion inherits a safe default.
- **FR-015**: Unknown or unsupported locales MUST resolve to the default English locale
  rather than producing a server error.
- **FR-016**: Requests to the bare root URL `/` MUST resolve the locale by parsing the
  `Accept-Language` header — Arabic-preferring browsers MUST redirect to `/ar`, all other
  browsers MUST redirect to `/en` (the default). Both target URLs MUST remain
  independently indexable and canonical.

### Key Entities

- **Locale**: One of `en` or `ar`. Determines `lang`/`dir`, message catalog, and metadata
  alternates.
- **Design Token**: A named brand value (color, font, spacing, radius, shadow, easing)
  sourced from the Tabibi Design System and consumed by every component.
- **Route Metadata**: Per-route title, description, canonical URL, OG image URL, locale
  alternates — produced by the SEO metadata helper.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A new contributor can clone the repo and reach a running, branded dev server
  in under 15 minutes following only the README.
- **SC-002**: Lighthouse audit of the deployed empty shell scores ≥ 95 in Performance,
  Accessibility, Best Practices, and SEO on a simulated mid-tier mobile device.
- **SC-003**: First Contentful Paint on the empty shell is ≤ 1.5 s and Largest Contentful
  Paint is ≤ 2.5 s on a simulated 4G connection.
- **SC-004**: Zero raw color hex codes or font-family literals exist in component source
  files (verified by a repeatable grep audit); all visual values resolve through tokens.
- **SC-005**: Switching locale to Arabic mirrors the entire visible layout with zero
  horizontal overflow and zero clipped elements at viewport widths 375, 768, 1280, 1536.
- **SC-006**: Every pull request produces a preview URL within 5 minutes of push, and CI
  blocks merge when any of lint, type-check, or build fails.
- **SC-007**: The OG image endpoint returns a valid 1200×630 PNG in under 1 second on a
  cache miss and is cacheable by downstream CDNs.

## Assumptions

- The technology stack (Next.js 15 App Router, TypeScript strict, Tailwind CSS, shadcn/ui,
  GSAP + Framer Motion, next-intl, pnpm, Vercel) is fixed by the project constitution and
  is not in scope for re-evaluation here.
- The project root for code is `landingPage/web/`; the existing `landingPage/designs/`,
  `landingPage/images/`, and `landingPage/PRODUCT.md` remain untouched.
- No marketing copy, no real OG content, and no real navigation links are required in this
  feature; downstream features (002, 003) own those.
- Analytics, A/B testing, error tracking, and consent management are out of scope for this
  feature and will be added later via constitution-amending PRs if needed. The strictly-
  necessary `next-intl` locale cookie does not require a consent banner; the first
  introduction of any non-essential cookie/tracker triggers the banner work.
- The Vercel project, GitHub repo secrets, and DNS are assumed to be set up by a
  maintainer outside the scope of this spec.
- Both locales render Latin/Arabic glyphs only; additional scripts (e.g., CJK) are out of
  scope.
