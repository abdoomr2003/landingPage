---

description: "Tasks for 001-scaffold — Tabibi landing page Next.js shell"
---

# Tasks: Project Scaffold & Design-System Shell

**Input**: Design documents from `/specs/001-scaffold/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Test tasks ARE included — the spec mandates a Vitest unit suite for the SEO
helper, a Playwright e2e for locale switching + OG smoke, and axe-core a11y assertions.

**Organization**: Tasks are grouped by user story (US1–US4) so each can be implemented,
tested, and previewed independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: User story label — required for Phase 3+ tasks
- All paths are repo-relative from `landingPage/`

## Path Conventions

This is a frontend-only web app. All application code lives under `landingPage/web/`.
Repo-level config (CI workflow, Vercel config) lives under `landingPage/.github/` and
`landingPage/`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the Next.js workspace and code-style tooling.

- [x] T001 Create directory `landingPage/web/` and initialize a Next.js 15 App Router project with TypeScript strict mode, Tailwind CSS, ESLint, `src/` dir, and `@/*` path alias by running `pnpm create next-app@latest web --ts --tailwind --eslint --app --src-dir --import-alias "@/*"` from `landingPage/`; commit the generated scaffold unmodified
- [x] T002 Update `landingPage/web/package.json` to pin Node ≥ 20, add `pnpm` as `packageManager`, and declare scripts: `dev`, `build`, `start`, `lint`, `typecheck` (`tsc --noEmit`), `test` (`vitest run`), `test:e2e` (`playwright test`), `audit:tokens` (rg-based grep guard from quickstart.md)
- [x] T003 [P] Add `landingPage/web/.prettierrc`, `landingPage/web/.prettierignore`, and a `prettier` + `eslint-config-prettier` dev-dep wiring in `landingPage/web/eslint.config.mjs`
- [x] T004 [P] Tighten `landingPage/web/tsconfig.json` to `"strict": true`, `"noUncheckedIndexedAccess": true`, `"noImplicitOverride": true`, `"exactOptionalPropertyTypes": true`
- [x] T005 [P] Add `landingPage/web/.env.example` declaring `NEXT_PUBLIC_SITE_URL=http://localhost:3000` and document it in the README placeholder
- [x] T006 [P] Install runtime deps in `landingPage/web/`: `next-intl@^3`, `@vercel/og`, `clsx`, `tailwind-merge`, `class-variance-authority`, plus dev deps `vitest`, `@vitest/ui`, `@playwright/test`, `axe-playwright`, `@types/node`

**Checkpoint**: `pnpm install && pnpm dev` boots the stock Next.js starter at
http://localhost:3000.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Design tokens, fonts, locale plumbing, primitives, and global CSS — every
user story below depends on these.

**⚠️ CRITICAL**: No user-story work in Phase 3+ may begin until this phase completes.

- [x] T007 Translate the Tabibi Design System into `landingPage/web/tailwind.config.ts` per `data-model.md` DesignToken table: `colors` (brand primary `#3B82F6`, accent `#10B981`, navy `#0F172A`, neutral 0–950 cool scale, surface tokens), `fontFamily` (display, sans), `fontSize` (xs → display-xl), `spacing` (8 px scale, keys 0–40), `borderRadius` (sm/md/lg/xl/full), `boxShadow` (ambient/elevated/overlay), `transitionTimingFunction` (ease-out-expo, ease-in-out-quart); set Tailwind `content` paths and disable JIT dynamic-arbitrary by leaving `safelist` empty
- [x] T008 Create `landingPage/web/src/lib/fonts.ts` exporting `manrope` (display) and `inter` (sans) loaders via `next/font/google` with `variable` CSS vars `--font-display` and `--font-sans`, `display: 'swap'`, `subsets: ['latin','arabic']` for Inter
- [x] T009 Create `landingPage/web/src/lib/cn.ts` exporting `cn(...inputs)` that composes `clsx` + `tailwind-merge`
- [x] T010 Create `landingPage/web/src/i18n/config.ts` exporting `locales = ['en','ar'] as const`, `defaultLocale = 'en'`, `localeMeta: Record<Locale, { dir: 'ltr'|'rtl'; displayName: string }>` matching `data-model.md` Locale entity
- [x] T011 [P] Create `landingPage/web/src/i18n/messages/en.json` and `landingPage/web/src/i18n/messages/ar.json` as empty objects `{}` (valid JSON, no copy yet)
- [x] T012 Create `landingPage/web/src/i18n/request.ts` (next-intl `getRequestConfig`) that loads the messages JSON for the active locale and falls back to `en` on unknown
- [x] T013 Create `landingPage/web/src/middleware.ts` using `next-intl/middleware` with `localePrefix: 'always'`, `defaultLocale: 'en'`, `localeDetection: true`; export `config = { matcher: ['/((?!api|_next|.*\\..*).*)'] }` so `/api/og` is excluded
- [x] T014 Update `landingPage/web/next.config.mjs` to wrap config in `createNextIntlPlugin('./src/i18n/request.ts')`
- [x] T015 Replace `landingPage/web/src/app/layout.tsx` with a minimal root layout that ONLY renders `{children}` (the real `<html>`/`<body>` move to `[locale]/layout.tsx`), and create `landingPage/web/src/app/[locale]/layout.tsx` that: emits `<html lang={params.locale} dir={localeMeta[params.locale].dir}>`, applies `manrope.variable` and `inter.variable` to `<body>`, sets `body` font to `font-sans`, wraps children in `NextIntlClientProvider`, returns `notFound()` if `params.locale` is not in `locales`
- [x] T016 Replace `landingPage/web/src/app/globals.css` with: Tailwind `@layer base` defaults, `:root { --color-* }` mirroring tokens for shadcn, a global `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.001ms !important; transition-duration: 0.001ms !important; scroll-behavior: auto !important; } }` block (FR-014), and `body { @apply bg-surface-default text-neutral-900; }`
- [x] T017 [P] Initialize shadcn/ui in `landingPage/web/`: run `pnpm dlx shadcn@latest init` non-interactively with `style: default`, `baseColor: slate`, `cssVariables: true`, `tailwindCssPath: src/app/globals.css`, `tailwindConfigPath: tailwind.config.ts`, `componentsAlias: @/components`, `utilsAlias: @/lib/cn`
- [x] T018 [P] Generate shadcn primitives into `landingPage/web/src/components/ui/`: `button`, `card`, `accordion`, `sheet`, `navigation-menu` via `pnpm dlx shadcn@latest add button card accordion sheet navigation-menu`
- [x] T019 Add an ESLint custom rule (or `no-restricted-syntax` regex) in `landingPage/web/eslint.config.mjs` that fails on directional Tailwind utility class names (`ml-`, `mr-`, `pl-`, `pr-`, `left-`, `right-`, `text-left`, `text-right`) inside JSX `className` strings/template literals (research R3)

**Checkpoint**: Tokens, fonts, locale routing, primitives, and the directional-CSS guard
are live. `pnpm typecheck && pnpm lint && pnpm build` all green; `/en` redirects from `/`
and renders an empty body with brand fonts loaded.

---

## Phase 3: User Story 1 — Branded shell renders locally (Priority: P1) 🎯 MVP

**Goal**: A clone-and-run produces a Tabibi-branded page with a placeholder hero whose
fonts/colors/spacing all resolve through tokens, with zero raw hex codes anywhere.

**Independent Test**: `pnpm dev` → http://localhost:3000/en shows the hero. `pnpm
audit:tokens` exits 0. Devtools confirms `font-family: Manrope` on the heading and
`background-color` derived from `tokens.colors.brand.primary`.

- [x] T020 [US1] Create `landingPage/web/src/components/layout/placeholder-hero.tsx` — a server component rendering a centered `<section>` with: an eyebrow ("Coming soon"), an h1 in `font-display text-display-xl text-navy`, a sub-paragraph in `font-sans text-neutral-700`, and a primary `<Button variant="default">` from shadcn. Use only token-derived utilities (no hex)
- [x] T021 [US1] Replace `landingPage/web/src/app/[locale]/page.tsx` to render `<PlaceholderHero />` and export `generateMetadata` returning a stub Metadata `{ title: 'Tabibi · Coming soon', description: 'Find and book trusted doctors.' }` (the real SEO helper lands in US4)
- [x] T022 [US1] Create `landingPage/web/src/app/[locale]/not-found.tsx` rendering a minimal token-styled "Page not found" message with a link back to `/`
- [x] T023 [P] [US1] Add an `audit:tokens` shell script at `landingPage/web/scripts/audit-tokens.sh` that runs `rg --pcre2 '#[0-9a-fA-F]{3,8}\b' src/components src/app && exit 1 || exit 0`; wire it into the `audit:tokens` package script from T002
- [x] T024 [P] [US1] Add a Vitest smoke test `landingPage/web/tests/unit/tokens.test.ts` that asserts `tailwind.config.ts` exports `theme.extend.colors.brand.primary === '#3B82F6'` and `accent === '#10B981'` and `navy === '#0F172A'` (guards against accidental token edits)

**Checkpoint**: US1 shippable. The branded shell renders, the token audit passes, and the
sentinel test guards against drift. SC-004 verifiable now.

---

## Phase 4: User Story 2 — RTL/Arabic toggle flips layout (Priority: P1)

**Goal**: Switching locale to `ar` flips `<html dir>` and mirrors the placeholder hero
without overflow at all four breakpoints, proving the logical-CSS discipline.

**Independent Test**: Visit `/en`, click locale switcher → `/ar`, confirm `<html
lang="ar" dir="rtl">` and visual mirror at 375 / 768 / 1280 / 1536. Playwright e2e
asserts the same automatically.

- [x] T025 [US2] Create `landingPage/web/src/components/layout/locale-switcher.tsx` — a client component using `useLocale` and `useRouter` from `next-intl` to render a `<Sheet>`-or-`<NavigationMenu>` switcher listing both locales with their `displayName`, navigating to the same path under the chosen prefix
- [x] T026 [US2] Update `landingPage/web/src/app/[locale]/layout.tsx` to render `<LocaleSwitcher />` in a small top bar above `{children}`; ensure the bar uses logical positioning utilities only (`ms-auto`, `pe-4`)
- [x] T027 [US2] Add `landingPage/web/playwright.config.ts` configuring `webServer: { command: 'pnpm dev', url: 'http://localhost:3000', reuseExistingServer: !process.env.CI }`, `projects: [{ name: 'chromium', use: devices['Desktop Chrome'] }, { name: 'mobile', use: devices['iPhone 14'] }]`, and a `tests/e2e/` testDir
- [x] T028 [US2] Write `landingPage/web/tests/e2e/locale-switch.spec.ts` covering: (a) `/` with `Accept-Language: en` redirects to `/en` and `<html lang="en" dir="ltr">`; (b) `/` with `Accept-Language: ar` redirects to `/ar` and `<html lang="ar" dir="rtl">` (FR-016); (c) clicking the switcher from `/en` to Arabic navigates to `/ar` and flips `<html dir>`; (d) `document.scrollingElement.scrollWidth <= window.innerWidth` (no horizontal overflow) at viewports 375 / 768 / 1280 / 1536; (e) injects axe-core via `axe-playwright` and asserts zero serious/critical violations on both locales
- [x] T029 [US2] Add `landingPage/web/tests/e2e/unknown-locale.spec.ts` asserting that `/fr` returns a redirect to `/en` (FR-015)

**Checkpoint**: US2 shippable. Locale switching is end-to-end verified, RTL layout is
guarded, and Principle IV is enforced in CI.

---

## Phase 5: User Story 3 — Quality gates protect the default branch (Priority: P1)

**Goal**: Every PR runs lint/typecheck/test/build, deploys a Vercel preview, and gets a
Lighthouse audit asserting all four scores ≥ 95.

**Independent Test**: Push a branch, open a PR. Confirm CI runs all five jobs, the
preview URL is posted, and the Lighthouse step's report shows ≥ 95 across categories.

- [x] T030 [US3] Create `landingPage/.github/workflows/web-ci.yml` with jobs: `setup` (checkout, setup-node@v4 with Node 20 + pnpm cache), `lint` (`pnpm --dir landingPage/web lint`), `typecheck` (`pnpm --dir landingPage/web typecheck`), `unit` (`pnpm --dir landingPage/web test`), `build` (`pnpm --dir landingPage/web build`), `e2e` (`pnpm --dir landingPage/web exec playwright install --with-deps && pnpm --dir landingPage/web test:e2e`); jobs run on `pull_request` to any branch and on `push` to `main`; concurrency cancels in-progress on the same ref
- [x] T031 [US3] Add a `lighthouse` job to `landingPage/.github/workflows/web-ci.yml` using `treosh/lighthouse-ci-action@v12` against `${{ steps.vercel.outputs.preview-url }}`, with assertions: Performance ≥ 95, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95; depends on the Vercel deployment-status webhook (use `patrickedqvist/wait-for-vercel-preview@v1.3.x` to discover the URL)
- [x] T032 [P] [US3] Create `landingPage/vercel.json` with `{ "framework": "nextjs", "buildCommand": "pnpm --filter ./web build", "installCommand": "pnpm install --frozen-lockfile", "outputDirectory": "web/.next" }` and document in README that the Vercel project's "Root Directory" must be set to `landingPage` (research R6)
- [x] T033 [P] [US3] Create `landingPage/web/.lighthouserc.json` with category budgets matching T031 so local runs (`pnpm dlx @lhci/cli autorun`) reproduce CI gating
- [x] T034 [P] [US3] Add a CODEOWNERS-style block to `landingPage/.github/workflows/web-ci.yml` `permissions:` (least privilege: `contents: read`, `pull-requests: write` only for the Lighthouse-comment step)

**Checkpoint**: US3 shippable. The PR-gating bar from the constitution is automated end
to end; SC-002 and SC-006 are continuously verified.

---

## Phase 6: User Story 4 — Shareable links render correct previews (Priority: P2)

**Goal**: Every page emits locale-aware OG/Twitter/canonical/alternate tags, and a
`/api/og` Edge route returns a Tabibi-branded 1200×630 PNG with proper cache headers.

**Independent Test**: `curl /en | grep og:` shows the helper output. `curl /api/og?...`
returns a 200 PNG of correct dimensions with `Cache-Control: ... s-maxage=86400`.

- [x] T035 [US4] Implement `landingPage/web/src/lib/seo.ts` `buildMetadata(input)` per `contracts/seo-metadata.md`: validate description length (throw `RangeError` > 160), build canonical from `NEXT_PUBLIC_SITE_URL`, emit `alternates.languages` for every locale in `i18n/config.ts`, build `openGraph` and `twitter` blocks, map locale → BCP-47 tag, point `openGraph.images[0].url` at `/api/og?...` unless `imageOverrideUrl` is provided
- [x] T036 [US4] Update `landingPage/web/src/app/[locale]/page.tsx` `generateMetadata` to call `buildMetadata({ title: 'Find and book trusted doctors', description: '...', path: '/', locale: params.locale })`
- [x] T037 [P] [US4] Write `landingPage/web/tests/unit/seo.test.ts` covering all five cases enumerated in `contracts/seo-metadata.md` Test coverage section
- [x] T038 [US4] Implement `landingPage/web/src/app/api/og/route.ts` per `contracts/og-image.md`: `export const runtime = 'edge'`, parse `title`/`subtitle`/`locale` query, render with `@vercel/og`'s `ImageResponse` at 1200×630, return with `Cache-Control: public, immutable, no-transform, s-maxage=86400, stale-while-revalidate=604800`
- [x] T039 [P] [US4] Add Arabic-capable woff2 font asset to `landingPage/web/public/fonts/` and load it in `route.ts` via `fetch(new URL('./...', import.meta.url))` for the `?locale=ar` branch (research R4)
- [x] T040 [P] [US4] Add `landingPage/web/tests/e2e/og-image.spec.ts` covering the three assertions in `contracts/og-image.md` Test coverage section
- [x] T041 [P] [US4] Create `landingPage/web/src/app/robots.ts` and `landingPage/web/src/app/sitemap.ts` emitting per-locale entries derived from `i18n/config.ts`; sitemap MUST list both `/en` and `/ar` URLs with `xhtml:link rel="alternate"`

**Checkpoint**: US4 shippable. SC-007 verifiable; social shares render branded cards.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Documentation, env wiring, and the final acceptance walkthrough.

- [x] T042 [P] Write `landingPage/web/README.md` mirroring `quickstart.md` (Prerequisites → First-time setup → Verify design system / locale / reduced-motion / SEO+OG → Local quality bar → Troubleshooting); add a brief "Where to put what" map referencing `src/app`, `src/components`, `src/i18n`, `src/lib`
- [x] T043 [P] Add `landingPage/web/.gitignore` entries for `.next/`, `node_modules/`, `.env.local`, `playwright-report/`, `test-results/`, `.lighthouseci/`
- [x] T044 [P] Add a brief `landingPage/web/CONTRIBUTING.md` linking to the constitution and the active spec/plan, and listing the six PR gates from the constitution Quality Gates section
- [x] T045 Run the full quickstart manually end-to-end on a fresh clone in a scratch directory, time it, and confirm SC-001 (≤ 15 minutes); record the actual time in the PR description for review
- [x] T046 Open the draft PR for `001-scaffold`, attach a Vercel preview screenshot at all four breakpoints in both locales plus a `prefers-reduced-motion: reduce` screenshot, and confirm the Lighthouse CI report shows all four scores ≥ 95

---

## Dependencies

**Phase order**: 1 → 2 → (3, 4, 5 in parallel) → 6 → 7.

- Phase 2 blocks all of Phase 3+ (tokens/fonts/locale/middleware/primitives required).
- Phase 3 (US1), Phase 4 (US2), and Phase 5 (US3) are independent of each other once
  Phase 2 is done — three reviewers could pick them up in parallel.
- Phase 6 (US4) depends on US1 (page exists to attach metadata to) and on Phase 2 locale
  config; it does NOT depend on US2 or US3.
- Phase 7 polish runs last to capture documentation aligned with the final shape.

**Per-task `[P]` markers** indicate parallelizable WITHIN a phase (different files, no
inter-task dependencies on incomplete work).

## Parallel Execution Examples

- Phase 1 setup: T003, T004, T005, T006 in parallel after T002.
- Phase 2 foundations: T011, T017, T018 can run alongside T013–T016.
- Phase 3 (US1): T023 + T024 in parallel after T020–T022 land.
- Phase 5 (US3): T032, T033, T034 in parallel with T030/T031.
- Phase 6 (US4): T037, T039, T040, T041 in parallel after T035 + T038 land.

## Implementation Strategy

**MVP scope = Phase 1 + Phase 2 + Phase 3 (US1)**: a developer can clone, run, and see
the branded shell. This proves the design system is wired and unblocks Feature 002
exploratory work even before US2/US3/US4 land.

**Incremental delivery**: ship US1 first; layer US2 (RTL guarantee) and US3 (CI gates)
in either order; finish with US4 (SEO/OG) since it has the lowest blast radius and
benefits from real metadata only after US1 has settled. Polish (Phase 7) is the final
PR — no rework for content already merged.

---

## Format Validation

Every task above conforms to `- [ ] TNNN [P?] [USx?] Description with file path`:

- All 46 tasks start with `- [ ]` checkbox.
- IDs run T001 → T046 sequentially in execution order.
- `[P]` applied only where the task touches a different file from siblings in the same
  phase and has no incomplete dependency.
- `[US1]` … `[US4]` applied to every Phase 3–6 task; omitted on Phases 1, 2, 7.
- Every task names an exact repo-relative path.
