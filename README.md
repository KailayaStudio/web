# Kailaya Studio — storefront

English-language boutique storefront for KAILAYA (*Ancient Wisdom. Inner Power.*): 36 pieces in 6 collections,
shop by product / intention / collection, an 18-entry symbol glossary and an 8-article journal.

Next.js 16.4 (App Router, Cache Components) · React 19.3 · TypeScript · Tailwind CSS 4 · pnpm.

```bash
pnpm install
pnpm dev            # http://localhost:3000
pnpm build          # every page is prerendered; only /api/subscribe is dynamic
pnpm start          # serve the build (needed: a Node server — static export is not supported)
pnpm lint
pnpm next typegen && pnpm exec tsc --noEmit
```

If `pnpm dev` ever serves an old stylesheet or image after you edit a file, restart it (or delete `.next/dev`).

## Where things live

| What | Where |
|---|---|
| Site-wide settings (URL, email, social, announcements, checkout switch, mailing-list switch) | `src/lib/site.ts` |
| Products (one file each), collections, intentions, categories, symbols, journal | `src/content/` |
| Shipping, returns, warranty and other commercial terms (PRE-LAUNCH placeholders) | `src/content/policies.ts` |
| Data model / read-only access layer | `src/lib/types.ts` / `src/lib/catalog.ts` |
| SEO: metadata builder and JSON-LD | `src/lib/seo.ts` |
| Design tokens and type scale | `src/app/globals.css` |
| Fonts (Noto Serif Display + Nunito Sans, OFL, subset) | `src/fonts/`, `src/app/fonts.ts`, `scripts/subset-latin.mjs` |
| Logo, symbol icons | `src/components/brand/logo.tsx`, `src/components/icons/symbols.tsx` |
| Web images | `public/images/{products,collections,intentions,editorial,journal}/` |

Pages read every catalog fact from `src/lib/catalog.ts`. To move to a commerce backend (Shopify Storefront API,
Medusa…), re-implement that one file.

## Before launch — things the brand must fill in or confirm

- `src/lib/site.ts`: the real domain (`NEXT_PUBLIC_SITE_URL`), contact email, social links.
- `site.commerce.checkoutEnabled` is `false`: the bag works, the checkout button is disabled and structured data
  reports products as not yet orderable. Wire up checkout, then flip it.
- `MAILING_LIST_CONNECTED` is `false`: `/api/subscribe` validates and **discards** addresses, and the form says so.
  Connect a provider in `src/app/api/subscribe/route.ts`, then flip the flag.
- Every constant marked PRE-LAUNCH in `src/content/policies.ts` (delivery, returns, warranty, legal entity…).
- `/privacy` and `/terms` are drafts that need legal review.
- `/about` copy is a draft, especially the passage about the name.
- Product copy describes packaging (a linen-wrapped box with a blessing card), materials (18k gold vermeil over
  sterling silver, natural nephrite jade, modern etched-agate dzi) and measurements. All of it is a proposal — check
  it against the real products and suppliers.
- All photography is AI-generated concept imagery. Replace it with real product photography before selling.

## Images

Full-resolution originals are kept in `art/originals/` (git-ignored); `public/images/` holds the WebP files the
site serves. To make a new image with the local Codex CLI:

```bash
scripts/images/gen-image.sh out.png portrait prompt.txt style:scripts/images/style-anchor.png product:art/originals/products/<slug>/main.png
scripts/images/to-webp.sh out.png public/images/products/<slug>/main.webp     # portrait → 1024×1280 crop
```

The shot lists and product descriptions used for the current set are in `scripts/images/plans/`. Pages pick up a
new editorial image automatically once its file exists (see `src/lib/public-files.ts`); rebuild for production.

## Content rules

- English only — no Chinese characters anywhere. Romanised names (*píng'ān kòu*, *vajra*) are allowed, in italics,
  with an English gloss.
- Cultural meaning is described as tradition, never as a promise (no "protects", "attracts wealth", "healing").
- No invented reviews, ratings, discounts or company facts.
