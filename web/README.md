# Tabibi Landing Page

Tabibi is a healthcare platform connecting patients with trusted doctors. This repository contains the landing page codebase.

## Prerequisites

- Node.js 20+
- pnpm 9+

## First-time Setup

1. Install dependencies:
   ```bash
   pnpm install
   ```
2. Start the development server:
   ```bash
   pnpm dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) to view the result.

## Core Features & Verification

### Design System
We use a token-based design system defined in `tailwind.config.ts`. To ensure compliance, run the token audit:
```bash
pnpm audit:tokens
```

### Internationalization (i18n)
Supported locales: English (`/en`) and Arabic (`/ar`).
- **RTL Support**: Arabic locale automatically applies `dir="rtl"` and uses logical CSS properties.
- **Middleware**: Redirection logic is handled in `src/middleware.ts`.

### SEO & OG Images
- **Metadata**: Managed via `src/lib/seo.ts` using the `buildMetadata` helper.
- **OG Images**: Dynamically generated via the Edge-ready API at `/api/og`.
- **Sitemap/Robots**: Automatically generated via `src/app/sitemap.ts` and `src/app/robots.ts`.

### Quality Gates
We enforce strict quality gates via CI:
- **Linting**: `pnpm lint`
- **Typechecking**: `pnpm typecheck`
- **Unit Tests**: `pnpm test` (Vitest)
- **E2E Tests**: `pnpm test:e2e` (Playwright)
- **Accessibility**: Audited via `axe-playwright` and Lighthouse.

## Project Structure

- `src/app`: Next.js App Router pages and API routes.
- `src/components/sections`: Landing page sections (Hero, Features, How it Works, etc.).
- `src/components/primitives`: Shared design primitives (Section, PhoneFrame, RevealOnView, etc.).
- `src/content`: Typed sample data for doctors, FAQs, and navigation.
- `src/i18n`: Internationalization configuration and message files.
- `src/lib`: Shared utilities and helpers (SEO, motion tokens, etc.).
- `tests/`: Unit and E2E test suites (including reduced-motion verification).

## Motion & Accessibility

We use `framer-motion` for reveal animations. To respect user preferences, animations are automatically disabled if `prefers-reduced-motion` is detected. The `<RevealOnView>` primitive handles this by rendering statically on the server and during client-side hydration if motion is disallowed.

## Troubleshooting

- **Tailwind classes not applying**: Ensure you are using the token-based classes defined in `tailwind.config.ts`.
- **E2E failures**: Check the `test-results` directory for trace files and screenshots.
