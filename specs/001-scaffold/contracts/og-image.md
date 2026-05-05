# Contract — `/api/og` (dynamic Open Graph image)

**Module**: `src/app/api/og/route.ts`
**Runtime**: `edge`
**Method**: `GET`

## Request

| Query param | Type | Required | Default | Notes |
|---|---|---|---|---|
| `title` | string | no | `'Tabibi — Find and book trusted doctors'` | Max 80 chars; truncated with ellipsis if longer |
| `subtitle` | string | no | empty | Max 120 chars; renders only if provided |
| `locale` | `'en' \| 'ar'` | no | `'en'` | Selects font (Manrope/Inter for `en`, Arabic-script fallback for `ar`) and text direction in the rendered image |

Unknown query params are ignored.

## Response

| Aspect | Value |
|---|---|
| Status | `200 OK` |
| `Content-Type` | `image/png` |
| Body | 1200 × 630 PNG, generated via `@vercel/og` `ImageResponse` |
| `Cache-Control` | `public, immutable, no-transform, s-maxage=86400, stale-while-revalidate=604800` |

## Visual contract

- Background: `color.surface.inverted` (deep navy `#0F172A`) with a subtle radial gradient
  using `color.brand.primary`.
- Wordmark "Tabibi" top-start in Manrope display weight; tagline bottom-start in Inter
  regular if `subtitle` provided.
- Title centered, Manrope display, 64–80 px depending on length (auto-fit), with line
  clamping at 3 lines.
- Locale `ar` swaps `direction` to `rtl`, mirrors the wordmark/title alignment to
  end-side, and uses an Arabic-capable font fallback shipped from `/public/fonts/`.

## Error cases

- `title` > 80 chars → truncate with `…`, do not error.
- Font asset missing → fall back to system sans-serif and log a server-side warning;
  still return 200 with a usable image (Principle II: degrade gracefully).

## Test coverage

`tests/e2e/og-image.spec.ts` MUST verify:

1. `GET /api/og` returns 200 PNG of size 1200×630.
2. `Cache-Control` header includes `s-maxage=86400`.
3. `?locale=ar` returns 200 PNG (visual diff is out of scope at this stage).
