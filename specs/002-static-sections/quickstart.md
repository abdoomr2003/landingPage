# Quickstart: Feature 002 — Static Landing Page Sections

**Date**: 2026-05-04
**Audience**: A contributor (or fresh Claude session) running the new landing page
locally for the first time, after Feature 001 has shipped.

---

## Prerequisites

- Feature 001 (`001-scaffold`) merged to `main` and the `web/` app builds and serves
  cleanly via `pnpm dev`.
- Node.js 20 LTS, pnpm installed, repo cloned at `/root/repo/landingPage` (or your local
  equivalent).

---

## 1. Run the dev server

```bash
cd landingPage/web
pnpm install        # picks up framer-motion (the only new runtime dep added by F002)
pnpm dev            # → http://localhost:3000
```

Visit:

- `http://localhost:3000/` — should redirect to `/en` or `/ar` based on your
  `Accept-Language`.
- `http://localhost:3000/en` — full English landing page, 9 sections in order.
- `http://localhost:3000/ar` — full Arabic landing page, mirrored RTL.

---

## 2. Verify the section order

Scrolling either route should show, top to bottom:

1. **Nav** — sticky, transparent over the Hero, solid token-bg after scrolling past it.
2. **Hero** — eyebrow, h1 with a `<GradientText>` highlight, sub-line, single in-page
   action ("See features" → `#features`), `<PhoneFrame>` with a patient-app screenshot.
3. **Features** — exactly six `FeatureBlock` rows alternating image-side via logical
   classes (no `ml-/mr-`).
4. **How It Works** — three numbered steps.
5. **Doctor Cards** — at least three cards with initials avatars, verified badges,
   ratings.
6. **Admin Portal** — navy two-column, `<BrowserFrame>` with admin dashboard image.
7. **FAQ** — shadcn Accordion, ≥4 questions collapsed by default.
8. **Final CTA** — full-bleed navy, single in-page action mirroring the Hero's.
9. **Footer** — 4-column link grid, `LocaleSwitcher`, brand/social.

---

## 3. Click a hash anchor

In the Nav, click "FAQ" (or visit `http://localhost:3000/en#faq` directly). The FAQ
section heading should land just below the sticky Nav, not behind it. (R1 in research —
`scroll-margin-block-start` is the mechanism.)

---

## 4. Switch locales

Click the locale switcher in the Nav. URL should change `/en` ↔ `/ar`, every section
should re-render translated, and layout should mirror at every breakpoint. Repeat from
the switcher in the Footer — same behavior.

---

## 5. Run the test suite

```bash
pnpm lint
pnpm typecheck
pnpm test                          # vitest unit tests (primitives, content shape, locale parity)
pnpm build
pnpm test:e2e                      # Playwright: sections, sticky nav, FAQ keyboard, RTL parity, reduced-motion
pnpm audit:tokens                  # grep audit for raw hex / px / non-token literals
```

All commands MUST exit 0 before the PR can merge (gates 1, 4, 5 from the constitution).

---

## 6. Reduced-motion sanity check

```bash
# In a Playwright-driven browser (or DevTools "Rendering → Emulate CSS prefers-reduced-motion: reduce"):
# Reload http://localhost:3000/en. Every <RevealOnView> child should be fully visible
# from first paint — no fade-up. The framer-motion chunk should NOT appear in the network
# tab. (R2 in research.)
```

The `tests/e2e/reduced-motion.spec.ts` e2e covers this automatically; the manual check is
useful when adding new reveal-wrapped components.

---

## 7. Manual visual review (the 72-state matrix)

Before opening the PR (gate 3), verify the page at four widths × two locales:

| Width | `/en` | `/ar` |
|---|---|---|
| 375 | ☐ | ☐ |
| 768 | ☐ | ☐ |
| 1280 | ☐ | ☐ |
| 1536 | ☐ | ☐ |

For each cell, walk all nine sections. Look for:
- horizontal scrollbar (must be absent),
- clipped or overlapping headings,
- broken images,
- token drift (hex codes inspector — should not appear in component classes),
- focus rings reachable on every button/link via `Tab`.

Capture a screenshot per cell and attach to the PR description.

---

## 8. Lighthouse parity

```bash
# In Chrome DevTools → Lighthouse → Mobile, "4G Slow" simulated throttle:
# Run on /en. Performance ≥ 90, Accessibility ≥ 95, CLS = 0.00.
# Repeat on /ar.
```

CI runs Lighthouse against the Vercel preview automatically; this manual run is to catch
regressions before pushing.

---

## 9. PR checklist (mirrors the constitution gates)

- [ ] `pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm test:e2e` all green
- [ ] `pnpm audit:tokens` exits 0
- [ ] axe-core: zero serious/critical issues on `/en` and `/ar`
- [ ] Lighthouse Performance ≥ 90, Accessibility ≥ 95 on Vercel preview, both locales
- [ ] 72-state visual review screenshots attached
- [ ] `prefers-reduced-motion: reduce` recording attached (Principle II)
- [ ] No raw hex codes, no directional utilities, no hardcoded user-facing strings in
      changed component files
- [ ] CHANGELOG / PR body explains 6-block alignment with Feature 003's pinned segments
