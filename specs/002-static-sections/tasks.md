---
description: "Task list for Feature 002 — Static Landing Page Sections"
---

# Tasks: Static Landing Page Sections

**Input**: Design documents from `/specs/002-static-sections/`
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, contracts/section-api.md ✅, quickstart.md ✅

**Tests**: The spec's Acceptance Scenarios + Success Criteria + Edge Cases enumerate concrete test cases (sticky-nav offset, FAQ keyboard ops, RTL parity at 4 breakpoints, reduced-motion fallback, locale-switch round-trip, axe zero-criticals). Test tasks are therefore included alongside each user story; they are not strict TDD red-first tasks but each MUST exist for the corresponding gate to pass.

**Organization**: Tasks are grouped by user story. US1, US2, US3 are all P1 — the patient narrative (US1) is the natural MVP because it composes the nine-section page; admin (US2) and bilingual+RTL (US3) ride on top.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Different files, no dependency on incomplete tasks → can run in parallel.
- **[Story]**: US1 / US2 / US3 / US4 maps to the spec's user stories. Setup, Foundational, and Polish phases carry no story label.
- All paths are repo-relative (rooted at `landingPage/`).

## Path Conventions

Frontend-only Next.js app under `landingPage/web/`. All implementation paths below use that prefix; design artifacts live under `landingPage/specs/002-static-sections/`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Install the one new runtime dependency, widen the existing token-audit scope, and add the sticky-nav scroll utility from R1.

- [x] T001 Install `framer-motion` as a runtime dependency via `pnpm add framer-motion` in `landingPage/web/`
- [x] T002 [P] Extend the token-audit script `landingPage/web/scripts/audit-tokens.sh` to also scan `web/src/components/primitives/`, `web/src/components/sections/`, and `web/src/content/` for raw hex / non-token literals
- [x] T003 [P] Add a `--nav-h` CSS custom property and a `scroll-margin-block-start` utility (or Tailwind plugin entry) in `landingPage/web/src/app/globals.css` and/or `landingPage/web/tailwind.config.ts` so every section can clear the sticky Nav cleanly (R1)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Build the seven shared primitives, the typed sample-data tables, the i18n key skeleton, and a passthrough page composition so each story can be implemented and visually verified in isolation.

**⚠️ CRITICAL**: No user story phase begins until this phase is complete.

- [x] T004 Create empty (placeholder-content) section files for all nine sections under `landingPage/web/src/components/sections/` — `nav.tsx`, `hero.tsx`, `features.tsx`, `feature-block.tsx`, `how-it-works.tsx`, `doctor-cards.tsx`, `admin-portal.tsx`, `faq.tsx`, `final-cta.tsx`, `footer.tsx` — each exporting a default React component returning a labeled placeholder `<section id="…">` so the page import graph compiles before story phases begin
- [x] T005 [P] Implement the `<Section>` primitive at `landingPage/web/src/components/primitives/Section.tsx` per `contracts/section-api.md` §1 (id + tone + eyebrow/heading/sub + scroll-margin token class + logical inline padding)
- [x] T006 [P] Implement the `<PhoneFrame>` primitive at `landingPage/web/src/components/primitives/PhoneFrame.tsx` per contracts §2 (next/image, intrinsic width/height, priority flag, token-driven bezel)
- [x] T007 [P] Implement the `<BrowserFrame>` primitive at `landingPage/web/src/components/primitives/BrowserFrame.tsx` per contracts §3 (browser chrome with three decorative dots `aria-hidden`, wider aspect token)
- [x] T008 [P] Implement the `<Eyebrow>` primitive at `landingPage/web/src/components/primitives/Eyebrow.tsx` per contracts §4 (uppercase tracking, accent color, text-start logical)
- [x] T009 [P] Implement the `<GradientText>` primitive at `landingPage/web/src/components/primitives/GradientText.tsx` per contracts §5 (token gradient, `background-clip: text`, fallback solid color)
- [x] T010 [P] Implement the `<MutedText>` primitive at `landingPage/web/src/components/primitives/MutedText.tsx` per contracts §6 (muted-foreground token, body line-height)
- [x] T011 [P] Add motion tokens + reduced-motion helper at `landingPage/web/src/lib/motion.ts` (export `easing.outExpo`, `duration.reveal`, `prefersReducedMotion()` returning the live `matchMedia` result)
- [x] T012 Implement the `<RevealOnView>` primitive at `landingPage/web/src/components/primitives/RevealOnView.tsx` per contracts §7 and research R2 (SSR-safe static fallback, dynamic `import('framer-motion')` after mount when motion allowed); depends on T011
- [x] T013 [P] Create the typed sample data file `landingPage/web/src/content/doctors.ts` exporting `DoctorCardSample[]` (≥6 entries) and the pure `getInitials(localizedName)` helper from research R3
- [x] T014 [P] Create the typed sample data file `landingPage/web/src/content/faq.ts` exporting `FAQEntry[]` with stable kebab-case ids covering verification, privacy, regions, pricing (≥4 entries)
- [x] T015 [P] Create the typed sample data file `landingPage/web/src/content/nav-links.ts` exporting `NavLink[]` whose `href` values are same-page hashes pointing at section ids (`#features`, `#how-it-works`, `#for-clinics`, `#faq`)
- [x] T016 Replace the Feature-001 placeholder hero in `landingPage/web/src/app/[locale]/page.tsx` with a top-to-bottom composition of the nine section components in spec FR-001 order (Nav → Hero → Features → How It Works → Doctor Cards → Admin Portal → FAQ → Final CTA → Footer); placeholder content from T004 should now be visible end-to-end
- [x] T017 [P] Add the `sections.*` namespace skeleton (empty objects keyed per section) to `landingPage/web/src/i18n/messages/en.json` and `landingPage/web/src/i18n/messages/ar.json` so subsequent story tasks fill in the leaf keys

**Checkpoint**: Foundation ready — `pnpm dev` shows a navigable page with nine placeholder sections at `/en` and `/ar`; user-story implementation can now begin in parallel.

---

## Phase 3: User Story 1 - Patient narrative (Priority: P1) 🎯 MVP

**Goal**: Replace the patient-track placeholders (Nav, Hero, Features, How It Works, Doctor Cards, Final CTA) with real, token-styled, copy-driven sections so a first-time visitor can read the patient story end-to-end on `/en`.

**Independent Test**: Open `/en` at 375px → Hero is fully comprehensible without scrolling (eyebrow, headline with `<GradientText>`, sub, in-page action linking to `#features`, `<PhoneFrame>` with patient-app screenshot). Scrolling reveals six Features blocks alternating sides, three numbered How It Works steps, ≥3 Doctor Cards with initials avatars + verified badges + ratings, and a navy Final CTA section. Sticky Nav stays pinned and a click on its "Features" link lands the section heading below the Nav (not behind it).

### Implementation for User Story 1

- [x] T018 [US1] Implement the sticky `<Nav>` at `landingPage/web/src/components/sections/nav.tsx`: brand wordmark, horizontal `NavigationMenu` (≥768px) + `Sheet` hamburger (<768px), link list driven by `content/nav-links.ts`, an instance of the existing `LocaleSwitcher`, sticky `top-0 inset-inline-0`, transparent background while Hero is in view, solid token background after scroll (using IntersectionObserver on the Hero element), no conversion CTA per FR-009
- [x] T019 [P] [US1] Implement `<Hero>` at `landingPage/web/src/components/sections/hero.tsx`: `<Section id="hero" headingLevel={1}>` with `<Eyebrow>`, an `<h1>` containing a `<GradientText>` highlight, a sub-line via `<MutedText>`, a single `<a href="#features">` styled with the shadcn `Button` `asChild` pattern (R5), and a `<PhoneFrame>` with `priority` true rendering a patient-app screenshot from `landingPage/images/Screenshot 2026-05-04 010857.png`
- [x] T020 [P] [US1] Implement the per-block `<FeatureBlock>` at `landingPage/web/src/components/sections/feature-block.tsx`: two-column on ≥768px (text + `<PhoneFrame>`) collapsing to stacked on <768px, alternating image side via a `reverse` prop (logical classes only, no `flex-row-reverse` directional), wrapped in `<RevealOnView>`
- [x] T021 [US1] Implement `<Features>` at `landingPage/web/src/components/sections/features.tsx`: `<Section id="features">` rendering exactly six `<FeatureBlock>` children mapped from a typed local config of six (copy-key, image-path, alt-key) tuples drawn from `landingPage/images/`; depends on T020
- [x] T022 [P] [US1] Implement `<HowItWorks>` at `landingPage/web/src/components/sections/how-it-works.tsx`: `<Section id="how-it-works">` with three numbered cards (search → book → visit), each wrapped in `<RevealOnView>` with staggered `delay`
- [x] T023 [P] [US1] Implement `<DoctorCards>` at `landingPage/web/src/components/sections/doctor-cards.tsx`: `<Section id="doctors">` rendering `content/doctors.ts` entries via the shadcn `Card` primitive — initials avatar (token-tinted circle, FR-014), localized name + specialty, verified badge, rating element
- [x] T024 [P] [US1] Implement `<FinalCTA>` at `landingPage/web/src/components/sections/final-cta.tsx`: `<Section id="final-cta" tone="navy">` with closing headline, optional `<MutedText>` sub-line, and a single `<a href="#features">` button (mirrors Hero, FR-018)
- [x] T025 [US1] Author the Nav, Hero, six Features blocks, How It Works, Doctor Cards, and Final CTA copy under the `sections.nav.*`, `sections.hero.*`, `sections.features.items.0..5.*`, `sections.howItWorks.*`, `sections.doctors.items.<id>.*` (incl. names + specialties), and `sections.finalCta.*` namespaces in BOTH `landingPage/web/src/i18n/messages/en.json` AND `landingPage/web/src/i18n/messages/ar.json`, drawing tone from `PRODUCT.md`

### Tests for User Story 1

- [x] T026 [US1] Add `landingPage/web/tests/e2e/sections.spec.ts`: navigates to `/en`, asserts the six patient-track sections (nav, hero, features with six children, how-it-works, doctors, final-cta) render in document order and each section is reachable by its id
- [x] T027 [US1] Add `landingPage/web/tests/e2e/sticky-nav.spec.ts`: navigates to `/en#features` and `/en#how-it-works` directly, asserts the targeted section heading is visible AND positioned below the sticky Nav (Y > Nav height); covers the R1 scroll-margin guarantee

**Checkpoint**: Patient narrative reads end-to-end on `/en`; the page is the MVP for Feature 002 even before US2/US3/US4 land.

---

## Phase 4: User Story 2 - Admin track (Priority: P1)

**Goal**: Replace the Admin Portal placeholder with a navy two-column section that visually distinguishes the admin audience and showcases a real admin-dashboard screenshot via `<BrowserFrame>`.

**Independent Test**: Scroll to `/en#for-clinics`. Section uses the navy tone (visually breaking from preceding sections), a two-column layout on ≥768px (admin-focused copy + `<BrowserFrame>`-wrapped admin screenshot from `landingPage/images/image_2026-05-04_*.png`), stacks to one column on <768px. No admin sign-up CTA renders (FR-015).

### Implementation for User Story 2

- [x] T028 [P] [US2] Implement `<AdminPortal>` at `landingPage/web/src/components/sections/admin-portal.tsx`: `<Section id="for-clinics" tone="navy">` with two-column grid (≥768px) / stacked (<768px), copy column using `<Eyebrow>` + `<h2>` + `<MutedText>`, image column using `<BrowserFrame>` pointing at an admin screenshot from `landingPage/images/image_2026-05-04_00-48-*.png`, wrapped in `<RevealOnView>`
- [x] T029 [US2] Author the `sections.adminPortal.*` namespace (eyebrow, heading, body paragraphs, image alt) in BOTH `landingPage/web/src/i18n/messages/en.json` AND `landingPage/web/src/i18n/messages/ar.json`, with admin-targeted positioning derived from `PRODUCT.md`

### Tests for User Story 2

- [x] T030 [US2] Extend `landingPage/web/tests/e2e/sections.spec.ts` with an `expect` block asserting `#for-clinics` section is present, has the navy-tone token class, and contains the admin screenshot's alt text

**Checkpoint**: Admin track sits between Doctor Cards and FAQ on `/en`; both audiences are now served on a single page.

---

## Phase 5: User Story 3 - Bilingual + RTL parity (Priority: P1)

**Goal**: Verify every section renders cleanly in `/ar` (mirrored, no overflow, no missing keys) at 375 / 768 / 1280 / 1536 px, and that switching locales from either the Nav or the Footer round-trips end-to-end.

**Independent Test**: Visit `/ar`, walk every section at the four breakpoints. All copy is Arabic; no horizontal scrollbar; no translation-key string visible; `<html lang="ar" dir="rtl">`. From the Nav switcher and the Footer switcher (US4 dependency), `/ar` ↔ `/en` round-trips.

### Implementation for User Story 3

- [x] T031 [P] [US3] Add a Vitest unit test `landingPage/web/tests/unit/content.test.ts` that imports `content/doctors.ts`, `content/faq.ts`, `content/nav-links.ts`, and both `messages/en.json` + `messages/ar.json`, then asserts every i18n key referenced by the content tables resolves to a non-empty string in BOTH catalogs (cross-cutting validation #1 in `data-model.md`)
- [x] T032 [P] [US3] Add `landingPage/web/tests/e2e/rtl-parity.spec.ts`: for each of `/en` and `/ar`, set viewport to 375 / 768 / 1280 / 1536, scroll through the page, assert `document.documentElement.scrollWidth === clientWidth` (zero horizontal overflow) and assert each section's heading is non-empty
- [x] T033 [US3] Add `landingPage/web/tests/e2e/locale-switch.spec.ts` (or extend the Feature 001 file): from `/en` activate the Nav switcher → expect `/ar`; from `/ar` activate the Footer switcher → expect `/en`; on each side, confirm the Hero heading is in the expected script

**Checkpoint**: 9 sections × 2 locales × 4 breakpoints = 72 visual states all pass automated and manual checks; SC-002 satisfied.

---

## Phase 6: User Story 4 - FAQ + Footer (Priority: P2)

**Goal**: Replace the FAQ + Footer placeholders with real components: a keyboard-accessible accordion drawn from `content/faq.ts`, and a 4-column footer link grid that hosts the second `LocaleSwitcher` instance.

**Independent Test**: Scroll to `/en#faq` — ≥4 questions render collapsed; clicking or pressing Enter/Space on a question expands its answer in place; Tab cycles through every question with a visible focus ring. Below it, the Footer shows a 4-column link grid on ≥1024px (stacked on <768px), the locale switcher, and brand/social.

### Implementation for User Story 4

- [x] T034 [P] [US4] Implement `<FAQ>` at `landingPage/web/src/components/sections/faq.tsx`: `<Section id="faq">` rendering the shadcn `Accordion` (type=single, collapsible) over `content/faq.ts` entries; each `AccordionItem` resolves question/answer via `useTranslations('sections.faq.items.<id>')`
- [x] T035 [P] [US4] Implement `<Footer>` at `landingPage/web/src/components/sections/footer.tsx`: 4-column link grid on ≥1024px / stacked groups on <768px, columns driven by a typed local `FooterLinkGroup[]` (about / product / legal / contact), an instance of the existing `LocaleSwitcher`, and brand/social elements; wrapped in `<footer>` landmark
- [x] T036 [US4] Author the `sections.faq.items.<id>.{question,answer}` keys (≥4 entries from research R7) and the `sections.footer.*` namespace (column headings, link labels, copyright, social labels) in BOTH `landingPage/web/src/i18n/messages/en.json` AND `landingPage/web/src/i18n/messages/ar.json`, drawing FAQ themes from `PRODUCT.md`

### Tests for User Story 4

- [x] T037 [US4] Add `landingPage/web/tests/e2e/faq-keyboard.spec.ts`: navigate to `/en#faq`, Tab to the first question, press Enter → answer expands; press Enter again → collapses; assert visible focus ring on each question; assert Tab order matches DOM order

**Checkpoint**: All four user stories ship; the page is feature-complete for Feature 002.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Lock in motion-fallback verification, primitive unit coverage, the token-audit gate, and the manual review artifacts the constitution PR gates require.

- [x] T038 [P] Add `landingPage/web/tests/e2e/reduced-motion.spec.ts`: set browser context to `prefersReducedMotion: 'reduce'`, navigate to `/en`, assert every `<RevealOnView>`-wrapped element is fully visible from first paint AND that no network request matches `framer-motion` (via Playwright's request interception); covers SC-009
- [x] T039 [P] Add `landingPage/web/tests/unit/primitives.test.ts` covering each test case enumerated in `contracts/section-api.md` (Section id/headingLevel/tone, PhoneFrame priority/lazy, Eyebrow no-directional-classes, GradientText gradient class present, RevealOnView SSR static)
- [x] T040 Run `pnpm audit:tokens` (extended in T002) over the new code; fix any raw hex / non-token literals found until the script exits 0; covers SC-006 and Principle I
- [x] T041 Run the full local gate sequence (`pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm test:e2e`) and ensure all six commands exit 0; capture any axe-core failures from the e2e run and fix them in place
- [ ] T042 [P] Run Lighthouse (Chrome DevTools mobile, 4G slow throttling) on `/en` and `/ar` against the Vercel preview; record Performance, Accessibility, and CLS scores in the PR description; ensure Performance ≥ 90, Accessibility ≥ 95, CLS = 0.00 (SC-003, SC-007)
- [ ] T043 [P] Manual 72-state visual review: walk `/en` and `/ar` at 375 / 768 / 1280 / 1536 in the Vercel preview per `quickstart.md` §7; capture eight screenshots and attach to the PR
- [ ] T044 Capture a `prefers-reduced-motion: reduce` screenshot or screen recording of the page (constitution gate 6) and attach to the PR
- [ ] T045 Update `landingPage/web/README.md` to mention the new section composition, the `framer-motion` dependency, and the new test files; open the PR with the gate-checklist body from `quickstart.md` §9

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No predecessors — can start immediately.
- **Foundational (Phase 2)**: Depends on Setup. Blocks all user stories. Internally, T012 depends on T011; T016 depends on T004 + T005; everything else marked `[P]` is parallelizable.
- **US1 (Phase 3)**: Depends on Foundational. T021 depends on T020; T025 depends on T018–T024 (so the keys it authors map to actual section consumers); T026/T027 depend on T018, T021.
- **US2 (Phase 4)**: Depends on Foundational. Independent of US1 implementation, but its e2e test (T030) extends the file created in T026, so T030 follows T026.
- **US3 (Phase 5)**: Depends on Foundational + on US1/US2/US4 having authored their en+ar keys (since parity tests assert key coverage). T031 should run after T025 + T029 + T036; T032/T033 should run after every section is real (post-US4).
- **US4 (Phase 6)**: Depends on Foundational. Independent of US1/US2 implementation; T035's `LocaleSwitcher` instance is what US3's Footer-side switch test exercises.
- **Polish (Phase 7)**: Depends on US1+US2+US3+US4 complete.

### User Story Dependencies (independent test viability)

- **US1 (P1)**: Independently testable as soon as T025 is in (the patient narrative on `/en` reads end-to-end even with placeholder Admin/FAQ/Footer left over from Foundational). MVP candidate.
- **US2 (P1)**: Independently testable as soon as T029 is in; only needs Foundational + US2 own tasks.
- **US3 (P1)**: Hard-dependency on US1 + US2 + US4 having authored their keys, because parity is a property of the whole catalog. Recommended sequence: US1 → US2 → US4 → US3.
- **US4 (P2)**: Independently testable as soon as T036 is in.

### Parallel Opportunities

Within each phase, all tasks marked `[P]` can run in parallel (different files, no incomplete-task dependency). High-leverage parallel windows:

- **Foundational primitives**: T005, T006, T007, T008, T009, T010, T011, T013, T014, T015, T017 are all `[P]`.
- **US1 sections**: After T018 (Nav) lands, T019, T020, T022, T023, T024 are `[P]`. T021 (Features) waits on T020.
- **US2 vs US4**: Once Foundational is done, US2 and US4 are mutually independent — two contributors can build them in parallel.
- **Polish**: T038, T039, T042, T043 are all `[P]`.

---

## Parallel Example: User Story 1

```bash
# Once T018 (Nav) is committed, four section files are independent:
Task: "Implement <Hero> in landingPage/web/src/components/sections/hero.tsx"
Task: "Implement <FeatureBlock> in landingPage/web/src/components/sections/feature-block.tsx"
Task: "Implement <HowItWorks> in landingPage/web/src/components/sections/how-it-works.tsx"
Task: "Implement <DoctorCards> in landingPage/web/src/components/sections/doctor-cards.tsx"
Task: "Implement <FinalCTA> in landingPage/web/src/components/sections/final-cta.tsx"
```

---

## Implementation Strategy

### MVP First (US1 only)

1. Phase 1: Setup → 2. Phase 2: Foundational → 3. Phase 3: US1 → STOP and validate the patient narrative on `/en` end-to-end. Deploy preview, take Lighthouse snapshot, gather feedback. This is shippable as a partial preview.

### Incremental delivery

1. Setup + Foundational
2. US1 → preview review
3. US2 → preview review (admin track now visible)
4. US4 → preview review (FAQ + Footer fill out the page)
5. US3 → automated parity gates pass; Polish → PR

### Parallel team strategy

Once Foundational completes, three contributors can split work:

- Dev A → US1 (largest scope; owns Nav + 5 sections)
- Dev B → US2 (single section)
- Dev C → US4 (FAQ + Footer)

US3 + Polish are integration phases run after all three converge.

---

## Notes

- `[P]` = different files, no dependency on incomplete tasks.
- `[Story]` label maps the task to the exact user story it serves; Setup / Foundational / Polish carry no label.
- Every story-phase keeps an Independent-Test checkpoint that is satisfiable without the other stories.
- Commit after each task or per logical group (a section + its keys + its tests).
- Token-audit (T040) and reduced-motion (T038) gates are non-negotiable per the constitution — fix at root, never bypass.
