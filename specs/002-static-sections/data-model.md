# Data Model: Feature 002 — Static Landing Page Sections

**Date**: 2026-05-04

This feature introduces no persistence and no API. The "data model" is therefore the set
of typed, in-repo content tables that drive section rendering, plus the shape of the
per-section configuration the primitives accept.

User-facing strings are NOT modeled here — they live exclusively in
`web/src/i18n/messages/{en,ar}.json`. The structures below carry IDs, references, and
purely structural fields.

---

## Entities

### `Section` (logical, not a stored type)

A logical grouping consumed by the `<Section>` primitive. Section files in
`components/sections/` each render one of these.

| Field | Type | Notes |
|---|---|---|
| `id` | `string` | DOM id used for hash navigation (e.g., `"features"`, `"faq"`). Lowercase, kebab-case, stable across releases. |
| `eyebrowKey` | `string \| undefined` | i18n key for the `<Eyebrow>` text (e.g., `"sections.hero.eyebrow"`). |
| `headingKey` | `string` | i18n key for the section's primary heading (`<h2>` for non-Hero sections; `<h1>` for Hero). |
| `subKey` | `string \| undefined` | i18n key for the optional sub-headline below the heading. |
| `tone` | `'default' \| 'navy'` | Background/foreground swap. `'navy'` is used by Admin Portal and Final CTA. |

**Validation rules**:
- Every section MUST set `id`; the page MUST contain no duplicate ids.
- Exactly one section on the page (the Hero) renders its heading as `<h1>`; all others
  render `<h2>`. The primitive does not enforce this — it is a page-composition
  invariant validated by an e2e test.

---

### `DoctorCardSample`

Sample-only record powering the Doctor Cards section. Hardcoded; not persisted.

| Field | Type | Notes |
|---|---|---|
| `id` | `string` | Stable per-doctor id (e.g., `"sara-khan"`). Used as the i18n namespace `sections.doctors.items.<id>.*`. |
| `nameKey` | `string` | i18n key for the localized name (e.g., `"sections.doctors.items.sara-khan.name"`). |
| `specialtyKey` | `string` | i18n key for the localized specialty. |
| `verified` | `boolean` | Drives the verified badge. All current samples are `true`. |
| `rating` | `number` | 0–5, one decimal (e.g., `4.8`). |

**Derived fields** (computed at render time, not stored):
- `initials: string` — `getInitials(t(nameKey))`. Uppercase grapheme initials of the
  localized name (see [research.md R3](./research.md)).

**Validation rules**:
- `id` MUST be unique within `content/doctors.ts` and a valid object key under
  `sections.doctors.items` in both locale catalogs.
- `rating` MUST be in `[0, 5]`; values outside this range fail a Vitest unit test.
- `verified === true` is the v1 invariant; if a future entry sets it to `false`, the card
  must hide the badge — exercised by a unit test.

---

### `FAQEntry`

Sample-only record powering the FAQ accordion.

| Field | Type | Notes |
|---|---|---|
| `id` | `string` | Stable id, kebab-case (e.g., `"how-verified"`, `"data-privacy"`, `"pricing"`, `"regions"`). |
| `questionKey` | `string` | i18n key under `sections.faq.items.<id>.question`. |
| `answerKey` | `string` | i18n key under `sections.faq.items.<id>.answer`. |

**Validation rules**:
- The exported array MUST contain ≥ 4 entries (FR-016) and ≤ 8 entries (Assumption).
- Every `id` MUST resolve to a present `question` AND `answer` string in both `en.json`
  and `ar.json` — verified by a Vitest snapshot that imports the catalogs and the
  content array.

---

### `NavLink`

Entry in the navigation menu (and reused inside the mobile sheet).

| Field | Type | Notes |
|---|---|---|
| `id` | `string` | Stable id matching a section `id` for in-page anchors (e.g., `"features"`). |
| `labelKey` | `string` | i18n key for the link label. |
| `href` | `` `#${string}` `` | Always a same-page hash for this feature; no external routes. |

**Validation rules**:
- Every `href` MUST point at an `id` rendered on the same page; an e2e test asserts no
  Nav link 404s when clicked.

---

### `FooterLinkGroup`

A column in the Footer's link grid.

| Field | Type | Notes |
|---|---|---|
| `id` | `string` | Stable group id (e.g., `"product"`, `"legal"`). |
| `headingKey` | `string` | i18n key for the column heading. |
| `links` | `FooterLink[]` | At least one entry. |

`FooterLink`:

| Field | Type | Notes |
|---|---|---|
| `labelKey` | `string` | i18n key. |
| `href` | `string` | Either an in-page hash, a route under `/[locale]/…`, or a placeholder `#`. External destinations require future approval per the constitution. |

**Validation rules**:
- The footer MUST render at least one group; on ≥ 1024px the grid is exactly 4 columns
  (FR-019). Groups are flowed into the grid in array order.

---

## Cross-cutting validation

The following invariants are enforced by tests, not by types:

1. **Locale parity** — every i18n key referenced by `content/*.ts` MUST exist in both
   `messages/en.json` and `messages/ar.json`. `tests/unit/content.test.ts` verifies this.
2. **Token-only styling** — section files and primitives MUST consume design-system
   tokens; `pnpm audit:tokens` exits 0 (Feature 001's grep audit, scope expanded by
   default to the new directories).
3. **No directional CSS** — the ESLint guard from Feature 001 covers
   `components/primitives/` and `components/sections/` automatically (no path allowlist
   change required).
4. **Hash targets resolved** — every `NavLink.href` and every `<a href="#…">` in section
   files MUST point at a `Section.id` rendered on the same page. `e2e/sticky-nav.spec.ts`
   verifies this end-to-end.
