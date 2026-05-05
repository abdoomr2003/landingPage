# Feature Specification: Static Landing Page Sections

**Feature Branch**: `002-static-sections`
**Created**: 2026-05-04
**Status**: Draft
**Input**: User description: "002-static-sections from PLAN.md"

## Clarifications

### Session 2026-05-04

- Q: What should the primary patient CTA in the Hero / Final CTA / Nav point to in this feature? → A: No conversion CTAs yet — replace them with in-page links that jump to the Features section. App-store badges and sign-up flows are deferred.
- Q: Where should the locale switcher live? → A: Both Nav and Footer (same component rendered in two places).
- Q: Should the Nav be sticky on scroll? → A: Yes — sticky/pinned to the top, with a solid token-based background once scrolled past the Hero; sections must use scroll-margin so hash links land cleanly below the Nav.
- Q: How should Doctor Cards present each doctor visually? → A: Initials/monogram avatar on a token-tinted circle. No photos in this feature.
- Q: How many blocks does the static Features section render? → A: Six — matches PLAN.md's "6 patient screens" reference and aligns 1:1 with Feature 003's six pinned segments.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Patient discovers Tabibi and understands the value within seconds (Priority: P1)

A first-time visitor (a patient looking for a specialist) opens the Tabibi landing page on their phone. Within seconds they see the brand, a clear promise ("find and book trusted doctors fast"), a primary call-to-action (download app or create account), and visual proof that the product exists (a phone mockup with the patient app on it). As they continue scrolling they encounter, in order, a "How It Works" 3-step explainer, a row of sample doctor cards with verified badges, and a final closing CTA — all consistent with the Tabibi design system.

**Why this priority**: This is the core conversion path the landing page exists to serve. Without a clear, trustworthy patient narrative on a single scroll, the page has no business reason to ship. Every other story (admin track, FAQ, footer) only matters if the patient narrative lands first.

**Independent Test**: Open `/en` on a 375px viewport. The Hero is fully comprehensible without scrolling (eyebrow, headline, sub-headline, dual CTA, phone mockup visible). Scrolling reveals — in order — How It Works (3 numbered steps), Doctor Cards (≥3 cards each showing name, specialty, verified badge, rating), and a Final CTA section repeating the primary action. The page is readable end-to-end with no horizontal scrollbar and no broken images.

**Acceptance Scenarios**:

1. **Given** a fresh visit to `/en` on a mobile viewport, **When** the page finishes loading, **Then** the Hero is visible without scrolling and shows the wordmark, an eyebrow tag, a primary headline, a one-sentence sub-headline, a primary action that scrolls to the Features section, and a phone mockup containing a patient-app screenshot from `images/`.
2. **Given** the visitor scrolls past the Hero, **When** they reach How It Works, **Then** they see exactly three sequentially numbered steps with concise labels (e.g., "Search", "Book", "Visit") sourced from `PRODUCT.md`-aligned copy.
3. **Given** the visitor scrolls past How It Works, **When** they reach Doctor Cards, **Then** they see at least three sample doctor cards, each rendering name, specialty, verified badge, and rating, using the design-system Card primitive.
4. **Given** the visitor reaches the bottom of the page, **When** the Final CTA section enters the viewport, **Then** they see a full-bleed navy panel with a closing headline and a primary action that mirrors the Hero's (jumps to the Features section).

---

### User Story 2 - Clinic administrator finds a dedicated track and trusts the platform (Priority: P1)

A clinic owner or doctor evaluating Tabibi for practice management arrives on the same landing page. After the patient narrative they reach an Admin Portal section that speaks directly to them: a two-column block with admin-focused copy on one side and a real dashboard screenshot on the other, against a navy background that visually separates this audience from the patient track. They leave with an obvious next step (request access / explore admin features).

**Why this priority**: PLAN.md's product context is explicit that the landing page serves both audiences on one page. Without a visible, credible Admin Portal block, the secondary audience has no reason to convert and the page fails its second product purpose.

**Independent Test**: Scroll to the Admin Portal section on `/en`. The section visually breaks from the patient track (navy background), shows admin-specific copy and a real admin dashboard screenshot from `images/image_2026-05-04_*.png`, and exposes an admin-targeted CTA distinct from the patient CTAs above.

**Acceptance Scenarios**:

1. **Given** the visitor scrolls past the patient sections, **When** they reach the Admin Portal section, **Then** the section uses a navy background that distinguishes it from preceding sections.
2. **Given** the Admin Portal section is in view, **When** the visitor reads it, **Then** they see a two-column layout (text + dashboard screenshot) on viewports ≥ 768px and a stacked layout on viewports < 768px, with the screenshot sourced from the admin images in `images/`.
3. **Given** the Admin Portal section is rendered, **When** the visitor reads it, **Then** the section visually and copy-wise differentiates the admin audience from the patient track; no admin sign-up / request-access action is required in this feature (CTAs are deferred).

---

### User Story 3 - Bilingual parity in English (LTR) and Arabic (RTL) (Priority: P1)

A visitor with an Arabic browser arrives and sees the entire page in Arabic, mirrored. Every section (Nav, Hero, Features, How It Works, Doctor Cards, Admin Portal, FAQ, Final CTA, Footer) reads naturally right-to-left with no clipped text, broken layouts, or English fallbacks. They can switch to English from a switcher in either the navigation or the footer.

**Why this priority**: The constitution makes bilingual + RTL non-negotiable from day one. A landing page that ships English-only or with broken RTL fails Principle IV and cannot merge.

**Independent Test**: Visit `/ar`, walk through every section at 375 / 768 / 1280 / 1536 widths. All copy is Arabic, layouts mirror correctly (icons/arrows flip, numbered steps order right-to-left where appropriate, CTAs sit on the start side), no horizontal overflow at any breakpoint, no string is missing or shows a translation key. Locale switcher appears in nav and/or footer and switches `/ar` ↔ `/en`.

**Acceptance Scenarios**:

1. **Given** a visit to `/ar`, **When** the page renders, **Then** every visible string is Arabic, sourced from the i18n message catalog (no hardcoded English literals appear).
2. **Given** any section in `/ar`, **When** the visitor inspects layout at 375, 768, 1280, or 1536 px, **Then** the layout mirrors correctly using logical CSS properties (no horizontal scrollbar; iconography that implies direction flips appropriately).
3. **Given** a visitor on `/en`, **When** they activate the locale switcher, **Then** they navigate to the equivalent `/ar` route on the same page; and vice versa.
4. **Given** a long Arabic string in any section heading or CTA, **When** rendered at 375px, **Then** the text wraps cleanly within its container without overlapping adjacent elements.

---

### User Story 4 - Visitor builds confidence via FAQ and Footer (Priority: P2)

A cautious visitor (patient or admin) wants to resolve open questions before committing. They reach a FAQ section near the bottom of the page that exposes the questions directly drawn from `PRODUCT.md`'s positioning (privacy, doctor verification, pricing, regions). They expand individual questions to read answers without leaving the page. After the FAQ, the Footer provides supporting links (about, privacy, terms, contact, social), the locale switcher, and reinforces brand legitimacy.

**Why this priority**: FAQ and Footer significantly improve conversion by removing late-stage doubt, but the page still functions and converts without them — they are not on the critical patient path. Hence P2.

**Independent Test**: Scroll to the FAQ on `/en`. At least 4 question-answer pairs are present, each collapsed by default. Clicking a question expands its answer in place using a keyboard-accessible accordion pattern. Below the FAQ, the Footer shows a 4-column link grid (or stacked equivalent on mobile), the locale switcher, and brand/social elements.

**Acceptance Scenarios**:

1. **Given** the visitor reaches the FAQ, **When** they click or activate a question, **Then** the corresponding answer expands inline; activating it again collapses it.
2. **Given** the FAQ is rendered, **When** the visitor uses keyboard navigation (Tab + Enter/Space), **Then** every question is reachable and operable without a mouse, with a visible focus indicator.
3. **Given** the visitor reaches the Footer, **When** they look for supporting actions, **Then** they see a link grid (about, privacy, terms, contact at minimum), the locale switcher, and brand/social elements arranged across 4 columns on ≥ 1024px and stacked on < 768px.

---

### Edge Cases

- **Missing image asset**: A referenced screenshot in `images/` is absent or fails to load — the surrounding section must remain readable, layout must not collapse, and a graceful visual fallback (frame placeholder or solid-token background) renders in its place.
- **Long Arabic strings**: Arabic translations may run 30–40% longer than English. Section headings, CTA buttons, and step labels must not clip, overflow, or break the grid at 375px in `/ar`.
- **Reduced motion preference**: A visitor with `prefers-reduced-motion: reduce` must see all section content without scroll-triggered fade reveals or motion; static rendering must be the default for that user.
- **Empty or sparse content**: If a section's data source (e.g., FAQ entries) yields fewer items than expected, the section either renders the available items gracefully or hides itself — it never renders a broken or empty container.
- **Slow network / progressive loading**: Above-the-fold text and CTAs must be readable before images finish loading; the page must remain CLS-stable as media arrives.
- **Anchor / hash navigation**: A visitor arriving via a hash link (e.g., `/en#faq`) must land on the targeted section with correct scroll offset accounting for any sticky navigation.
- **Section ordering on RTL**: Numbered "How It Works" steps must remain logically ordered (1 → 2 → 3) for the reading direction; the visual sequence flows right-to-left in `/ar` without renumbering.

## Requirements *(mandatory)*

### Functional Requirements

#### Page composition

- **FR-001**: The landing page MUST render the following sections in this order on `/[locale]`: Nav, Hero, Features (static placeholder), How It Works, Doctor Cards, Admin Portal, FAQ, Final CTA, Footer.
- **FR-002**: Each section MUST be implemented as an independently testable, self-contained unit that can be rendered in isolation (component test or playground route) without depending on other sections.

#### Reusable primitives

- **FR-003**: The feature MUST introduce reusable primitives — `Section`, `PhoneFrame`, `BrowserFrame`, `Eyebrow`, `GradientText`, `MutedText`, and `RevealOnView` — and use them consistently across sections rather than re-implementing visual patterns per section.
- **FR-004**: `RevealOnView` MUST trigger a fade/translate reveal when its element enters the viewport AND MUST collapse to a static, no-motion render when the visitor's `prefers-reduced-motion` preference is `reduce`.

#### Content sources

- **FR-005**: All user-facing copy MUST be sourced from i18n message catalogs (`en` + `ar`); the codebase MUST contain no hardcoded user-facing strings in component files.
- **FR-006**: Marketing copy (Hero headline, sub-headline, How It Works steps, FAQ entries, CTA labels) MUST be derived from `PRODUCT.md` positioning and tone — not invented from scratch.
- **FR-007**: All screenshot imagery MUST be sourced from the existing `landingPage/images/` directory (patient screens for Hero/Features, admin screens for Admin Portal); no new external image assets are introduced in this feature.

#### Navigation

- **FR-008**: The Nav MUST render as a horizontal navigation menu on viewports ≥ 768px and as a slide-in mobile sheet (hamburger trigger) on viewports < 768px. The Nav MUST be sticky/pinned to the top of the viewport on scroll across all breakpoints, render with a transparent (or near-transparent) background while the Hero is in view, and switch to a solid token-based background once the visitor has scrolled past the Hero.
- **FR-008a**: Every in-page anchor target (Features, How It Works, For Clinics, FAQ, etc.) MUST use logical scroll-margin so that hash navigation (`/[locale]#section-id`) lands the section start visibly below the sticky Nav, not behind it.
- **FR-009**: The Nav MUST contain at minimum: brand wordmark, in-page section anchors (e.g., Features, How It Works, For Clinics, FAQ), and a locale switcher. The Footer MUST also render the same locale switcher component (so the control is reachable from both ends of the page). No conversion CTA (sign-up / app download) is rendered in this feature.

#### Hero

- **FR-010**: The Hero MUST display a phone mockup (using the `PhoneFrame` primitive) containing a patient-app screenshot from `images/` and MUST present a primary in-page action whose target is the Features section anchor on the same page. No sign-up or app-download action is rendered in this feature.
- **FR-011**: The Hero MUST NOT render app-store badges (Apple App Store / Google Play) in this feature — store badges and the conversion CTAs they imply are deferred to a later feature.

#### Features (static placeholder)

- **FR-012**: The Features section MUST render as a vertical stack of exactly six feature blocks (one block per major patient capability) using static layout — no scroll-pinned timeline. Each block pairs copy with a representative patient-app screenshot from `images/`, and the six-block count MUST align 1:1 with the six segments planned for Feature 003's scroll-pinned timeline so that Feature 003 becomes a presentation swap rather than a content rewrite. Scroll-pinned animation is deferred to Feature 003.

#### How It Works

- **FR-013**: How It Works MUST render exactly three numbered, sequentially labeled steps that summarize the patient journey (e.g., search → book → visit), using the same primitives as other sections (Section + Eyebrow + heading).

#### Doctor Cards

- **FR-014**: The Doctor Cards section MUST render at least three sample doctor cards. Each card MUST show name, specialty, a verified badge consistent with the design system, a rating element, and an initials/monogram avatar (a circular element containing the doctor's initials over a brand-token-tinted background). No portrait photography is rendered in this feature. Sample data is hardcoded inside the feature (no backend integration).

#### Admin Portal

- **FR-015**: The Admin Portal section MUST render with a navy background (visually distinct from preceding patient-track sections) and a two-column layout on ≥ 768px (admin-focused copy + admin dashboard screenshot from `images/`) collapsing to a single stacked column on < 768px. No admin-specific conversion CTA is rendered in this feature.

#### FAQ

- **FR-016**: The FAQ MUST render at least four question-answer pairs as an accordion. Questions MUST be collapsed by default; activating one expands its answer in place. The accordion MUST be operable via keyboard (Tab to focus, Enter/Space to toggle).
- **FR-017**: FAQ content MUST come from `PRODUCT.md` themes (verification, privacy, regions, pricing, or equivalent) translated for both locales.

#### Final CTA

- **FR-018**: The Final CTA section MUST render a full-bleed navy background with a closing headline, an optional supporting line, and a single primary action that mirrors the Hero's (jumps to the Features section anchor on the same page). No sign-up or app-download action is rendered in this feature.

#### Footer

- **FR-019**: The Footer MUST render a 4-column link grid (about, product, legal, contact or equivalent groupings) on ≥ 1024px collapsing to stacked groups on < 768px, plus the locale switcher (same component used in the Nav) and brand/social elements.

#### Bilingual + RTL

- **FR-020**: Every section MUST render correctly under `dir="rtl"` at 375 / 768 / 1280 / 1536 px without horizontal overflow, clipped text, or visual regressions versus the `/en` rendering.
- **FR-021**: The implementation MUST use logical CSS properties exclusively (`padding-inline`, `margin-inline-start`, `ms-*`, `me-*`, `text-start`, `text-end`); directional utilities (`ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*`, `text-left`, `text-right`) are forbidden in component code.

#### Design system fidelity

- **FR-022**: All visual values (colors, typography, spacing, radii, shadows) MUST come from the Tailwind token layer established in Feature 001; no raw hex codes, raw px font sizes, or one-off color literals appear in component code (validated by `pnpm audit:tokens`).

#### Accessibility

- **FR-023**: Every section MUST meet WCAG 2.2 AA: semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), heading hierarchy (one `<h1>` on the page, descending levels per section), text/background contrast ≥ 4.5:1, visible keyboard focus rings on every interactive element, and zero serious/critical axe-core issues on `/en` and `/ar`.
- **FR-024**: All images MUST carry meaningful `alt` text in both locales (or empty `alt=""` if decorative); icons used as the sole label for an interactive element MUST also expose an accessible name.

#### Performance

- **FR-025**: The full landing page MUST achieve Lighthouse Performance ≥ 90 on simulated mobile (4G mid-tier) for both `/en` and `/ar`.
- **FR-026**: Cumulative Layout Shift MUST equal 0 across the full scroll; image and media containers MUST reserve space before assets load.
- **FR-027**: All images MUST be served via the framework's image optimization pipeline (responsive sizing, modern formats, lazy-loading below the fold).

### Key Entities *(include if feature involves data)*

- **Section**: A vertical, full-width band of the landing page identified by an ID (used for in-page anchors), an optional eyebrow, a heading, optional sub-heading, and a body composition. Sections share consistent vertical rhythm and container width.
- **DoctorCardSample**: A static record representing a sample doctor: localized name, localized specialty, verified flag, rating value, and a derived `initials` field (computed from the name; e.g., "Dr. Sara Khan" → "SK"). No photo field is included in this feature. Used only for Doctor Cards rendering — not persisted, not fetched.
- **FAQEntry**: A static record representing one FAQ item: localized question, localized answer. Drawn from `PRODUCT.md` themes.
- **NavLink**: An entry in the navigation menu: localized label, in-page anchor or route, optional CTA flag.
- **FooterLinkGroup**: A grouping of footer links under a localized heading: contains link entries (label + href).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time visitor on `/en` mobile can identify Tabibi's purpose (find and book trusted doctors) within 5 seconds of page load, verified by reading only the Hero above the fold.
- **SC-002**: All nine sections (Nav, Hero, Features, How It Works, Doctor Cards, Admin Portal, FAQ, Final CTA, Footer) render correctly on `/en` and `/ar` at 375, 768, 1280, and 1536 px — i.e., 9 sections × 2 locales × 4 breakpoints = 72 visual states with zero horizontal overflow and zero visibly broken layouts.
- **SC-003**: Lighthouse Performance score ≥ 90 (mobile, 4G simulated) on `/en` and `/ar`; Accessibility score ≥ 95 on both routes.
- **SC-004**: axe-core reports zero serious or critical accessibility violations on `/en` and `/ar`.
- **SC-005**: 100% of user-facing strings load through the i18n catalog — verified by a test-time check that finds no hardcoded English literals inside section components.
- **SC-006**: 100% of visual values consumed by section components resolve to design-system tokens — verified by `pnpm audit:tokens` exiting 0.
- **SC-007**: Cumulative Layout Shift on the full page is 0.00 on both `/en` and `/ar`, mobile and desktop, measured via Lighthouse.
- **SC-008**: Switching locale via the switcher round-trips `/en` ↔ `/ar` on every section in under 1 second, with no broken anchors or 404s.
- **SC-009**: A visitor with `prefers-reduced-motion: reduce` sees the full page rendered statically — no fade/translate reveals fire — confirmed by a Playwright snapshot under that media-query emulation.

## Assumptions

- **Feature 001 has shipped**: This feature builds on the design tokens, font setup, locale routing, shadcn primitives (button, card, accordion, sheet, navigation-menu), `RevealOnView`-style motion guard, ESLint directional-utility guard, and CI gates established in Feature 001. Any gaps there are fixed in Feature 001, not patched here.
- **Static content only**: All data (doctors, FAQ, copy) is hardcoded inside the i18n catalogs and section components for this feature. No backend, CMS, or API integration is in scope.
- **No scroll-pinned animation**: The Features section ships as a static vertical stack. The Apple-style scroll-pinned timeline is deferred to Feature 003 and explicitly out of scope here.
- **No new image assets**: All screenshots used come from the existing `landingPage/images/` directory. Sourcing additional photography (e.g., real doctor photos for Doctor Cards) is out of scope; placeholder/illustrative imagery from the design system is acceptable.
- **Conversion CTAs deferred**: Per Q1 of the 2026-05-04 clarification session, this feature ships **no** conversion CTAs (no sign-up button, no app-download button, no app-store badges, no admin-access button). Wherever a CTA-shaped action appears (Hero, Final CTA, Nav), it points only to the in-page Features section anchor. The actual conversion surface is deferred to a later feature.
- **Reveal motion uses the existing motion library**: Lightweight in-view fade/translate reveals use the small-reveal motion library already locked by the constitution (Framer Motion); no new animation dependency is introduced in this feature.
- **FAQ content scope**: 4–8 questions are sufficient for v1 of this feature; comprehensive coverage of every possible question is not required.
- **Admin track is single-section**: The admin audience is served by the dedicated Admin Portal section plus optional admin-targeted CTAs in Nav/Footer. A separate `/admin` marketing page is out of scope.
