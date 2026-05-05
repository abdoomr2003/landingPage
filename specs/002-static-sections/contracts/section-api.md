# Contract: Reusable Section Primitives

**Date**: 2026-05-04
**Scope**: The seven shared primitives introduced under
`web/src/components/primitives/`. Section files in `components/sections/` MUST compose
these primitives rather than re-implementing their visual patterns (FR-003).

The contracts below are stable for Feature 002. Adding optional props is allowed;
removing or renaming props requires a spec-amendment PR.

---

## 1. `<Section>`

Vertical-rhythm wrapper that places a section's eyebrow / heading / sub-headline above
its body and applies consistent inline padding plus a max-width container.

**Input props**:

| Prop | Type | Required | Notes |
|---|---|---|---|
| `id` | `string` | yes | Used as the DOM id for hash navigation. |
| `tone` | `'default' \| 'navy'` | no (default `'default'`) | Picks token-driven background/foreground pair. |
| `eyebrow` | `string` | no | Already-translated text for the `<Eyebrow>`. Component does not call `t()`. |
| `heading` | `string` | no | Already-translated heading text. |
| `headingLevel` | `1 \| 2` | no (default `2`) | Hero is the only `1`. |
| `sub` | `string` | no | Already-translated sub-headline. |
| `children` | `ReactNode` | yes | Section body. |
| `className` | `string` | no | Token-class composition only — no raw style props. |

**Output guarantees**:
- Renders a `<section id={id} aria-labelledby={...}>` with `scroll-margin-block-start`
  set via Tailwind class to clear the sticky Nav (R1).
- When `tone === 'navy'`, applies the navy-background / inverted-foreground token classes;
  ensures contrast ≥ 4.5:1 against the navy background by selecting paired text tokens
  defined in `tailwind.config.ts`.
- Headings render with the `font-display` family (Manrope) and the size step from the
  design system; eyebrow renders uppercase via tracking + small caps tokens.
- Inline padding uses `padding-inline` (logical), never `padding-left`/`padding-right`.

**Test cases (unit)**:
1. Rendering with `id="hero"` produces a `<section>` whose `id` attribute is `"hero"`.
2. `headingLevel: 1` renders an `<h1>`; default renders an `<h2>`.
3. `tone: 'navy'` adds the navy-background token class and the inverted-foreground class.
4. Omitting `eyebrow` does not render an `<Eyebrow>` element.

---

## 2. `<PhoneFrame>`

Phone-mockup wrapper around a screenshot — used by Hero and each FeatureBlock.

**Input props**:

| Prop | Type | Required | Notes |
|---|---|---|---|
| `src` | `string` | yes | Path to image under `landingPage/images/`. |
| `alt` | `string` | yes | Already-translated alt text. |
| `width` | `number` | yes | Intrinsic width (passed to `next/image`). |
| `height` | `number` | yes | Intrinsic height (passed to `next/image`). |
| `priority` | `boolean` | no | When `true`, `next/image` preloads. Hero uses `true`; FeatureBlocks use `false`. |
| `className` | `string` | no | Token-class composition only. |

**Output guarantees**:
- Wraps an `<Image>` (next/image) inside a styled outer div that simulates a phone bezel
  using token radii and shadow.
- Reserves layout space using `width` × `height` so CLS = 0 (FR-026).
- Adds `loading="lazy"` automatically when `priority !== true`.

**Test cases (unit)**:
1. `priority: true` → rendered `<img>` carries `fetchpriority="high"` (or framework-equivalent).
2. Omitting `priority` → rendered `<img>` carries `loading="lazy"`.
3. Empty `alt` is rejected (TypeScript error or runtime `console.error` in dev).

---

## 3. `<BrowserFrame>`

Identical contract shape to `<PhoneFrame>` but renders a browser-window chrome (top bar
with three dots) around a wider screenshot. Used by the Admin Portal section.

**Input props**: same as `<PhoneFrame>`.

**Output guarantees**: same as `<PhoneFrame>` except the bezel mimics a browser window
instead of a phone, and the default aspect-ratio token is wider.

**Test cases (unit)**:
1. Renders three "dot" decorative elements (red/yellow/green) using token colors;
   `aria-hidden="true"` on each.
2. Bezel uses logical CSS for the address-bar-row spacing.

---

## 4. `<Eyebrow>`

Small uppercase tag that prefixes section headings.

**Input props**:

| Prop | Type | Required | Notes |
|---|---|---|---|
| `children` | `ReactNode` | yes | Already-translated text. |
| `className` | `string` | no | Token-class composition only. |

**Output guarantees**:
- Renders a `<span>` with the eyebrow tracking, size, color (brand accent), and
  uppercase transform tokens.
- Uses logical text-start alignment by default; section files do not pass directional
  classes.

**Test cases (unit)**:
1. Renders a `<span>` whose computed class string contains the eyebrow tracking token.
2. Does not introduce any directional utility class.

---

## 5. `<GradientText>`

Wraps an inline phrase inside a heading and paints it with the brand gradient (primary →
accent). Used in the Hero headline.

**Input props**:

| Prop | Type | Required | Notes |
|---|---|---|---|
| `children` | `ReactNode` | yes | The phrase to highlight. |
| `as` | `'span' \| 'em'` | no (default `'span'`) | |
| `className` | `string` | no | |

**Output guarantees**:
- Renders an inline element with `background-image: linear-gradient(...)` driven from
  Tailwind token classes (no raw hex), `background-clip: text`, and transparent text fill.
- Falls back to a solid token color in browsers that do not support `background-clip:
  text` (handled by the cascade — the fallback is the primary brand token color).

**Test cases (unit)**:
1. Computed class string contains a Tailwind gradient utility token.
2. Renders the children string verbatim (no transformation).

---

## 6. `<MutedText>`

Secondary-color body copy. Used for sub-headlines, FAQ answers, footer copyright, etc.

**Input props**: `children`, `className`, `as` (`'p' \| 'span'`, default `'p'`).

**Output guarantees**:
- Computed class includes the muted-foreground token color.
- Default line-height token is the body line-height, not the heading line-height.

---

## 7. `<RevealOnView>`

Lightweight reveal wrapper that fades + translates its children into view on scroll
intersection — see [research.md R2](../research.md).

**Input props**:

| Prop | Type | Required | Notes |
|---|---|---|---|
| `children` | `ReactNode` | yes | |
| `as` | keyof JSX.IntrinsicElements | no (default `'div'`) | |
| `delay` | `number` (seconds) | no (default `0`) | Stagger neighboring reveals. |
| `className` | `string` | no | |

**Output guarantees**:
- During SSR and the first client paint, renders children inside a plain `<div>` (or
  `as`) with no opacity/transform — content is visible by default.
- After client mount, if `prefers-reduced-motion: reduce` is NOT set, dynamically
  imports `framer-motion`, replaces the wrapper with a `motion.div`, and runs an
  in-view fade+translateY (`y: 16 → 0`, `opacity: 0 → 1`, `duration: 0.5`) once.
- Under `prefers-reduced-motion: reduce`, the static `<div>` remains; framer-motion is
  never imported in that browsing session.
- The component MUST NOT block layout: ResizeObserver / IntersectionObserver costs are
  amortized across all reveals; importing framer-motion is dynamic so it lands in a
  separate chunk and never touches the initial document JS.

**Test cases (unit + e2e)**:
1. (unit) Server-rendered HTML for `<RevealOnView>foo</RevealOnView>` shows `foo`
   without any opacity-zero class.
2. (e2e, normal motion) After scrolling into view, the element ends with
   `opacity: 1, transform: translateY(0)`.
3. (e2e, reduced motion) Under `prefers-reduced-motion: reduce` emulation, the element
   is fully visible from first paint AND the framer-motion chunk is NOT requested by the
   browser (verified via Playwright network log).

---

## Composition rules

The contracts above interact only through their public props. The following rules apply
across the section layer:

- Section files MUST NOT pass `style={{}}` to any primitive — token classes only.
- Section files MUST NOT consume framer-motion directly. All reveal motion goes through
  `<RevealOnView>`.
- Section files MUST resolve their copy by calling `useTranslations(...)` from
  `next-intl` and forwarding already-translated strings into primitives — primitives
  themselves never touch the i18n layer.
- The `[locale]/page.tsx` page composes the nine sections in the order Nav → Hero →
  Features → How It Works → Doctor Cards → Admin Portal → FAQ → Final CTA → Footer
  (FR-001).
