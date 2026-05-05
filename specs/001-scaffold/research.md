# Phase 0 Research — 001-scaffold

All decisions below resolve open questions surfaced while drafting Technical Context. There
are no remaining `NEEDS CLARIFICATION` markers.

---

## R1. Locale routing strategy

**Decision**: Path-segment routing under an `[locale]` dynamic segment
(`/en/...`, `/ar/...`), driven by `next-intl` middleware that detects the preferred
locale from the `Accept-Language` header and redirects `/` to the matching locale prefix.

**Rationale**:
- Each locale gets a distinct, indexable URL — improves SEO and locale alternates.
- Works on Vercel previews with zero DNS configuration.
- Aligns with `next-intl`'s App Router conventions, minimizing custom code.

**Alternatives considered**:
- *Domain-based routing* (`tabibi.com` vs `ar.tabibi.com`): heavier ops setup, redundant
  for a single marketing site, and harder to preview per-PR.
- *Cookie-only locale with single URL*: hides locale from search engines, hurts indexing,
  and breaks shareable Arabic links.

---

## R2. shadcn/ui integration in App Router

**Decision**: Generate primitives into `src/components/ui/` via the shadcn CLI; keep the
default CSS-variables theme on `:root`, but override the variable values from
`tailwind.config.ts` Tabibi tokens so Tailwind utilities and shadcn primitives draw from
the same source.

**Rationale**:
- shadcn is "copy in, own it" — fits Principle I (own the design system, no opaque
  third-party themes).
- CSS variables on `:root` allow a later dark-mode or contrast-mode theme to override
  without touching component code.

**Alternatives considered**:
- *Skip shadcn, hand-roll primitives*: more code to maintain for no win; we still want
  Radix accessibility behind the scenes.
- *Material UI / Chakra*: violates Principle I (heavy opinionated theme system) and
  bloats initial bundle (Principle III).

---

## R3. RTL implementation

**Decision**: Use Tailwind 3.4's logical-property utilities (`ms-*`, `me-*`, `ps-*`,
`pe-*`, `start-*`, `end-*`, `text-start`, `text-end`) exclusively. No `tailwindcss-rtl`
plugin. Add a custom ESLint rule (or simple grep in CI) that fails on `ml-`, `mr-`,
`pl-`, `pr-`, `left-`, `right-`, `text-left`, `text-right` in component source.

**Rationale**:
- Tailwind 3.4 native support means zero runtime cost and no plugin churn.
- A lint guard catches violations at PR time rather than during reviewer testing.

**Alternatives considered**:
- *`tailwindcss-rtl` plugin*: useful when supporting both LTR-only and RTL-only utilities,
  but our policy is logical-only — the plugin would tempt contributors to keep using
  directional utilities.

---

## R4. OG image generation

**Decision**: One App Router route at `app/api/og/route.ts` using `@vercel/og`'s
`ImageResponse`. Runtime: `edge`. Cache headers: `Cache-Control: public, immutable,
no-transform, s-maxage=86400, stale-while-revalidate=604800`. Accepts `?title` and
`?subtitle` query params; falls back to brand defaults.

**Rationale**:
- Edge runtime keeps cold-start near-zero (SC-007: < 1 s on cache miss).
- `@vercel/og` is the de-facto standard for Next.js dynamic OG; outputs PNG at 1200×630.
- One route serves all pages; per-route metadata helper points at `/api/og?title=...`.

**Alternatives considered**:
- *Static OG image per route*: flexible only at build time; would force re-deploy per
  copy change. Not future-proof for Feature 002+.
- *Third-party OG service*: introduces an external dependency and analytics surface.

---

## R5. Lighthouse CI in pull requests

**Decision**: Use `treosh/lighthouse-ci-action@v12` in `.github/workflows/web-ci.yml`.
Trigger after the Vercel preview deployment is ready (resolved via the
`amondnet/vercel-action` output or the `pull_request` deployment-status event). Assert
budgets: Performance ≥ 95, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95. Fail the
job on regression.

**Rationale**:
- Lighthouse against the actual Vercel preview matches user experience, not local builds.
- `treosh/lighthouse-ci-action` is well-maintained and supports budget assertions.

**Alternatives considered**:
- *PageSpeed Insights API*: rate-limited, less predictable in CI.
- *unlighthouse*: better for multi-route audits — overkill for a single-page shell.

---

## R6. Vercel monorepo configuration

**Decision**: Add `vercel.json` at `landingPage/` (the project root from Vercel's
perspective) with:
```json
{
  "buildCommand": "pnpm --filter ./web build",
  "installCommand": "pnpm install --frozen-lockfile",
  "outputDirectory": "web/.next",
  "framework": "nextjs"
}
```
Configure the Vercel project's "Root Directory" setting to `landingPage` so Vercel only
watches this subtree.

**Rationale**:
- The host repo `/root/repo` contains dozens of unrelated projects; Vercel must scope to
  this subtree to avoid spurious deploys.
- Keeps build/install commands declarative for reproducibility.

**Alternatives considered**:
- *Move `web/` to repo root*: violates the user's explicit instruction that designs and
  code coexist under `landingPage/`.
- *Vercel turbo monorepo template*: heavier than needed for a single app.

---

## R7. Testing surface for the scaffold

**Decision**: Minimal but representative — Vitest for `lib/seo.ts` unit tests; Playwright
for one e2e (`/en` loads, locale-switch to `/ar` flips `<html dir>`); axe-core injected
in the same Playwright run. No visual regression tooling at this stage; defer to Feature
002 when real components ship.

**Rationale**:
- Each test directly maps to a constitution principle (SEO helper → Principle I metadata;
  locale switch → Principle IV; axe → Principle II).
- Keeps CI fast (< 2 minutes) so it doesn't become a friction point.

**Alternatives considered**:
- *Storybook + Chromatic*: valuable for Feature 002+; not needed for an empty shell.
- *Jest*: replaced by Vitest project-wide for ESM compatibility and speed.
