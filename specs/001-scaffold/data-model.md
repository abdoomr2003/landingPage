# Phase 1 Data Model — 001-scaffold

This feature has no persistence layer. The "entities" below are configuration shapes and
typed contracts used across modules.

---

## Locale

| Field | Type | Notes |
|---|---|---|
| `code` | `'en' \| 'ar'` | ISO 639-1 |
| `dir` | `'ltr' \| 'rtl'` | Derived from `code`; `ar` → `rtl`, else `ltr` |
| `displayName` | `string` | Self-name (e.g., "English", "العربية") |
| `default` | `boolean` | Exactly one locale has `true` (`en`) |

**Rules**:
- Locale resolution: explicit URL prefix > `Accept-Language` negotiation > default.
- Unknown codes redirect (HTTP 308) to the default locale (FR-015).
- Locale list is the single source of truth declared in `src/i18n/config.ts`; middleware,
  metadata helper, and tests all import from there.

**State transitions**: none (locale is read-only request-scoped state).

---

## DesignToken (category map)

A token is identified by its category and key. The runtime form is the value Tailwind
emits; the source-of-truth form is the entry in `tailwind.config.ts`.

| Category | Example keys | Source |
|---|---|---|
| `color.brand` | `primary`, `accent`, `navy` | `designs/DESIGN.md` palette |
| `color.neutral` | `0` … `950` | Cool-toned scale per design system |
| `color.surface` | `default`, `subtle`, `inverted` | Background semantics |
| `font.family` | `display` (Manrope), `sans` (Inter) | `next/font` loaders in `lib/fonts.ts` |
| `font.size` | `xs` … `display-xl` | 12 → 60 px steps per design system |
| `spacing` | `0` … `40` | 8 px base scale |
| `radius` | `sm`, `md`, `lg`, `xl`, `full` | 4 / 8 / 12 / 16 / 9999 |
| `shadow` | `ambient`, `elevated`, `overlay` | Soft cool shadows from design system |
| `easing` | `ease-out-expo`, `ease-in-out-quart` | Motion curves |

**Rules**:
- Component code MUST consume tokens via Tailwind utilities or shadcn CSS variables.
- A repeatable grep audit (`rg '#[0-9a-fA-F]{3,8}\b' src/components`) MUST return zero
  hits (SC-004).

---

## RouteMetadata

Returned by `buildMetadata()` for each route's `generateMetadata` export.

| Field | Type | Notes |
|---|---|---|
| `title` | `string` | Page title; appended with site suffix `· Tabibi` |
| `description` | `string` | ≤ 160 chars; locale-aware |
| `path` | `string` | Path **without** locale prefix (e.g., `/`, `/about`) |
| `locale` | `Locale['code']` | Active locale |
| `ogTitle` | `string?` | Defaults to `title` |
| `ogSubtitle` | `string?` | Optional second line for OG image |
| `noindex` | `boolean?` | Defaults to `false` |

**Rules**:
- Helper MUST emit `alternates.languages` for every supported locale.
- Helper MUST emit `og:image` pointing to `/api/og?title=...&subtitle=...` when an OG
  payload is provided; otherwise the static fallback in `public/og/`.
- Canonical URL MUST be the absolute production URL (read from
  `NEXT_PUBLIC_SITE_URL`).

---

## Cross-entity relationships

- `RouteMetadata.locale` → references `Locale.code`.
- `Locale.dir` → consumed by `app/[locale]/layout.tsx` to set `<html dir>`.
- All entities are derived from configuration; nothing is persisted across requests.
