# Contract — `buildMetadata` (SEO helper)

**Module**: `src/lib/seo.ts`
**Consumers**: every route's `generateMetadata` export.

## Signature

```ts
import type { Metadata } from 'next';
import type { Locale } from '@/i18n/config';

export interface BuildMetadataInput {
  title: string;            // page-specific title (no site suffix)
  description: string;      // ≤ 160 chars
  path: string;             // route path WITHOUT locale prefix, e.g. '/' or '/about'
  locale: Locale;           // active locale
  ogTitle?: string;         // overrides title in the OG image
  ogSubtitle?: string;      // optional second line in OG image
  noindex?: boolean;        // default false
  imageOverrideUrl?: string; // skip dynamic OG; use this absolute URL instead
}

export function buildMetadata(input: BuildMetadataInput): Metadata;
```

## Output guarantees

The returned `Metadata` object MUST include:

| Field | Value |
|---|---|
| `title` | `` `${input.title} · Tabibi` `` |
| `description` | `input.description` (truncated/asserted ≤ 160 chars) |
| `metadataBase` | `new URL(process.env.NEXT_PUBLIC_SITE_URL!)` |
| `alternates.canonical` | `/${locale}${path}` |
| `alternates.languages` | one entry per supported locale, e.g. `{ 'en': '/en${path}', 'ar': '/ar${path}' }` |
| `openGraph.title` | `ogTitle ?? title` |
| `openGraph.description` | `description` |
| `openGraph.url` | absolute canonical |
| `openGraph.siteName` | `'Tabibi'` |
| `openGraph.locale` | mapped (`'en' → 'en_US'`, `'ar' → 'ar_AE'`) |
| `openGraph.images[0].url` | dynamic `/api/og?title=...&subtitle=...` (URL-encoded), unless `imageOverrideUrl` set |
| `openGraph.images[0].width` / `.height` | `1200` / `630` |
| `twitter.card` | `'summary_large_image'` |
| `robots.index` | `!noindex` |
| `robots.follow` | `!noindex` |

## Error cases

- `description.length > 160` → throw `RangeError('description exceeds 160 chars')` at
  build time so it fails CI rather than ships a truncated meta tag.
- Missing `NEXT_PUBLIC_SITE_URL` → throw at module load.

## Test coverage

`tests/unit/seo.test.ts` MUST cover:

1. Default English call returns canonical `/en/...` and both `alternates.languages` keys.
2. Arabic call returns `og:locale = 'ar_AE'` and canonical `/ar/...`.
3. `noindex: true` flips `robots.index` and `robots.follow` to false.
4. `description` exceeding 160 chars throws.
5. `imageOverrideUrl` bypasses `/api/og` URL construction.
