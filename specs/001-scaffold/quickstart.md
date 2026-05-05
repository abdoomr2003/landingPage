# Quickstart — Tabibi Landing Page (`landingPage/web/`)

Goal: a new contributor goes from clone to running, branded dev server in under 15 minutes
(SC-001).

## Prerequisites

- Node.js 20 LTS (`node -v` ≥ 20.10)
- pnpm 9+ (`corepack enable && corepack prepare pnpm@latest --activate`)
- Git

## First-time setup

```bash
git clone <repo-url>
cd <repo>/landingPage/web
pnpm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL=http://localhost:3000
pnpm dev
```

Open http://localhost:3000 — you'll be redirected to `/en` and see the Tabibi-branded
placeholder hero.

## Verify the design system is wired

1. Open devtools → Elements → click the hero heading.
2. Confirm `font-family` resolves to a Manrope variant.
3. Confirm any visible color (button, accent text) matches a token from
   `tailwind.config.ts` (no inline hex anywhere).
4. Run the audit:
   ```bash
   pnpm audit:tokens   # alias for: rg "#[0-9a-fA-F]{3,8}\b" src/components && exit 1 || exit 0
   ```
   It MUST exit 0 (zero raw hex codes).

## Verify locale switching + RTL

1. Click the locale switcher in the header → choose **العربية**.
2. URL changes to `/ar`. `<html lang="ar" dir="rtl">` in devtools.
3. The placeholder hero mirrors: heading aligns to the start (now the right edge), no
   horizontal overflow at any of 375 / 768 / 1280 / 1536.

## Verify reduced-motion

1. Devtools → Rendering → Emulate CSS media → `prefers-reduced-motion: reduce`.
2. Reload — no animation, transitions collapse instantly. (At this stage there are no
   animations to disable; this confirms the global CSS guard is in place for Feature 003.)

## Verify SEO + OG

```bash
curl -s http://localhost:3000/en | grep -E "og:|twitter:|canonical|alternate"
curl -s -o /tmp/og.png -D - "http://localhost:3000/api/og?title=Hello&subtitle=World" | grep -i "content-type\|cache-control"
file /tmp/og.png       # PNG image data, 1200 x 630
```

## Run the full local quality bar

```bash
pnpm lint         # ESLint, fails on directional CSS utilities (ml-/mr-/pl-/pr-/text-left/right)
pnpm typecheck    # tsc --noEmit, strict
pnpm test         # Vitest (seo helper unit tests)
pnpm test:e2e     # Playwright (locale-switch + axe + OG smoke)
pnpm build        # production build; budgets enforced
```

All five MUST pass before opening a PR.

## CI + preview deployment

Pushing to a branch and opening a PR:

1. `web-ci.yml` runs lint → typecheck → test → build → Playwright.
2. Vercel auto-deploys a preview; URL is posted on the PR.
3. Lighthouse CI runs against the preview; budgets ≥ 95 on all four categories or the
   check fails.

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| `pnpm dev` errors with "module not found: next-intl" | Stale install | `pnpm install --force` |
| Page renders unstyled | Tailwind not picking up source paths | check `content` in `tailwind.config.ts` |
| `/ar` shows 404 | Middleware not loading | confirm `src/middleware.ts` matcher includes `/((?!api|_next|.*\\..*).*)` |
| OG route returns 500 locally | Edge runtime + Node-only API used | inspect `app/api/og/route.ts`; only Web APIs allowed |
