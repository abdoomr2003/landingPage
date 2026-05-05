# Research: Feature 002 — Static Landing Page Sections

**Date**: 2026-05-04
**Spec**: [spec.md](./spec.md)
**Plan**: [plan.md](./plan.md)

All open questions from the spec's clarification session (Q1–Q5) are resolved upstream.
This document records the seven research decisions the plan depends on, in the format
constitution-mandated for research artifacts (Decision / Rationale / Alternatives).

---

## R1. Sticky Nav offset strategy for hash navigation

**Decision**: Apply `scroll-margin-block-start: var(--nav-h)` to every `<section>` that
exposes a hash anchor. The Nav itself is `position: sticky; top: 0; inset-inline: 0` with
its height bound to a Tailwind spacing token (e.g., `h-14`/`h-16`). `globals.css` already
sets `html { scroll-behavior: smooth }` from Feature 001.

**Rationale**: Pure CSS — no JS scroll listener, no risk of frame drops or layout shift.
Browsers honor `scroll-margin` for native `#hash` navigation, programmatic
`element.scrollIntoView()`, and even browser "back to anchor" on reload. The Nav height
token keeps the offset visually correct after any future Nav-height tweak without
touching every section.

**Alternatives considered**:
- *JavaScript scroll-to handler intercepting `<a href="#…">` clicks.* Rejected: adds
  hydration cost, breaks middle-click and keyboard-shortcut flows, and the user only sees
  a benefit on click — direct URL `/en#faq` arrivals remain misaligned.
- *Padding the section top instead of scroll-margin.* Rejected: pollutes the visual
  rhythm; the offset is logically a scroll concern, not a layout concern.

---

## R2. `RevealOnView` motion implementation

**Decision**: `RevealOnView` is a small wrapper that:
1. Renders its children as a normal `<div>` during SSR and on the first client paint.
2. After mount, checks `window.matchMedia('(prefers-reduced-motion: reduce)')`.
3. If motion is allowed, dynamically `await import('framer-motion')` and swap the inner
   element to a `motion.div` with `initial={{ opacity: 0, y: 16 }}`,
   `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true, margin: '0px 0px -10% 0px' }}`,
   `transition={{ duration: 0.5, ease: motion.easing.outExpo }}`.
4. If motion is reduced, leave the static `<div>` mounted and render nothing else.

The wrapper exposes `as` (default `'div'`), `delay`, and `className` props. It does not
accept arbitrary motion props — keeps the surface tight and predictable.

**Rationale**: Honors Principle II (`prefers-reduced-motion`) and Principle III
(framer-motion is dynamically imported inside this component, so the library never enters
the initial document JS payload — verifiable via `@next/bundle-analyzer`). The
"static-then-enhance" path also means a pre-hydration view (slow JS, JS disabled, or
reduced-motion) reads exactly the same content as the animated one — no flash of hidden
content.

**Alternatives considered**:
- *Always render `motion.div` and gate animation via `useReducedMotion()` only.* Rejected:
  framer-motion lands in the initial bundle; first contentful paint cost rises.
- *CSS-only fade via `IntersectionObserver` + class toggle.* Rejected: framer-motion is
  already constitution-locked for small reveals, and we will reuse its primitives in
  Feature 003. Introducing a parallel CSS reveal mechanism here would be churn.

---

## R3. Initials derivation for Doctor Cards

**Decision**: A pure helper `getInitials(localizedName: string): string` runs at module
load inside `content/doctors.ts` and produces uppercase first-letter-first-name +
first-letter-last-name (e.g., "Dr. Sara Khan" → "SK"; "د. سارة خان" → "س خ"). Falls back
to a single character if the name has no whitespace.

**Rationale**: Removes a redundant `initials` field from the data table; eliminates a
class of bugs where translators forget to update initials when they translate names.
Works correctly for both `en` and `ar` because the helper operates on grapheme positions,
not on Latin-only assumptions. Keeps avatars and names in lockstep automatically.

**Alternatives considered**:
- *Hardcoded `initials` per doctor in each locale catalog.* Rejected: doubles the strings
  to translate and creates desync risk.
- *Avatar generation via a third-party service (DiceBear, etc.).* Rejected: external
  network call, contradicts "no new image assets" assumption, and a deterministic
  monogram is already on-brand for healthcare professionalism.

---

## R4. Sample doctor name strategy

**Decision**: Use clearly-fictional doctor names ("Dr. Sara Khan", "Dr. Omar Haddad",
"Dr. Layla Mansour", "Dr. Khaled Younis", "Dr. Mariam Saleh", "Dr. Adam Ng") with parallel
Arabic transliterations under `sections.doctors.items.<id>.name`. Specialties draw from a
short controlled vocabulary (Cardiology, Pediatrics, Dermatology, GP, Dentistry,
Orthopedics) translated for both locales.

**Rationale**: No likeness/consent exposure; visibly fictional yet plausible enough to
read as real-world; covers two cultural reading registers (Western-style + Arabic
diaspora) consistent with Tabibi's MENA + English-speaking audience definition in
`PRODUCT.md`. Initials work in both scripts.

**Alternatives considered**:
- *Pull seed data from a public faker library.* Rejected: pulls in a build-time dep we
  do not need; deterministic curated names are easier to translate and review.
- *Use single-letter initials only (no names).* Rejected: under-delivers the trust
  signal Doctor Cards exist to convey.

---

## R5. Hero "scroll to Features" anchor

**Decision**: The Hero's primary action is a real `<a href="#features">` styled as a
button via the shadcn `Button` primitive's `asChild` pattern (or equivalent class-based
styling). No `onClick`, no `useRouter().push`, no JavaScript-driven scroll. The CSS
`scroll-behavior: smooth` declared in `globals.css` provides the smooth glide; the
reduced-motion media query in the same stylesheet automatically degrades it to instant
jumps for users who request it.

**Rationale**: Per Q1 there is no conversion CTA in this feature, so the action's only
job is moving the viewport to the Features section. A logical `href` is the most
accessible and resilient way to do that — middle-click opens a tab, right-click "copy
link", screen readers announce the destination, and SSR HTML is functional before
hydration. Smooth-scroll-then-instant under reduced-motion satisfies SC-009.

**Alternatives considered**:
- *Render a `<button>` with an onClick handler that calls `scrollIntoView`.* Rejected:
  loses semantic affordances above; needs JS to work; harder to test without hydration.
- *Use Next.js `Link` to `/[locale]#features`.* Rejected: triggers a route change that
  Next.js may treat as a navigation; raw `<a>` to a same-page hash is the cleanest.

---

## R6. Locale switcher reuse in Footer

**Decision**: Render the Feature 001 `LocaleSwitcher` component (already at
`components/layout/locale-switcher.tsx`) verbatim in two places: inside `nav.tsx` (mobile
sheet on < 768px, inline on ≥ 768px) and inside `footer.tsx` (one of the columns).

**Rationale**: The switcher is link-based — each instance renders independent `<a>`
elements pointing at the alternate locale. Two instances do not need shared state; no
provider, no context. Trivial to test (each instance is the same component used in
isolation).

**Alternatives considered**:
- *Lift state into a context provider.* Rejected: there is no state to lift; the switcher
  is purely declarative.
- *Render only in the Nav and rely on browser back-button to scroll back.* Rejected: Q2
  explicitly chose "both Nav and Footer."

---

## R7. FAQ data shape

**Decision**: `content/faq.ts` exports a typed `FAQEntry[]` containing only stable IDs
(e.g., `'how-verified'`, `'data-privacy'`, `'pricing'`, `'regions'`). The localized
question and answer text lives under `sections.faq.items.<id>.question` and
`sections.faq.items.<id>.answer` in `messages/{en,ar}.json`.

**Rationale**: Decouples ordering and visual layout (controlled by `content/faq.ts`)
from translation lifecycle (controlled by the message catalogs). Lets a non-engineer
reorder, add, or temporarily hide an FAQ entry without touching translation files —
and lets translators work on stable keys without worrying about array indices.

**Alternatives considered**:
- *Inline questions/answers as raw strings in `faq.tsx`.* Rejected: violates FR-005
  (no hardcoded user-facing strings in components).
- *Store the full localized text in the data file as `{ en, ar }` maps.* Rejected:
  bypasses `next-intl` and breaks the single-source-of-translation invariant the
  constitution implies.

---

## Summary

All NEEDS CLARIFICATION items resolved. Plan can proceed to Phase 1.
