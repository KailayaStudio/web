/**
 * Catalog data model.
 *
 * ENGLISH ONLY: the site contains no Chinese characters anywhere. Names of
 * things appear romanised (`NativeName.romanized`, in italics) with an English
 * gloss; collections and intentions are marked by a symbol icon (`icon`), not
 * by a seal character.
 *
 * Everything the storefront renders comes through these types. The content
 * currently lives in local TypeScript modules under `src/content`, but all
 * reads go through `src/lib/catalog.ts`, so the source can later be swapped
 * for a commerce backend (Shopify Storefront API, Medusa…) without touching
 * the pages.
 */

import type { SymbolIconName } from "@/components/icons/symbols";

export type CollectionSlug =
  | "tao"
  | "himalayan"
  | "sacred-lotus"
  | "fortune"
  | "sacred-earth"
  | "sacred-bonds";

export type IntentionSlug =
  | "protection"
  | "abundance"
  | "inner-peace"
  | "balance-harmony"
  | "love-connection"
  | "strength-courage"
  | "new-beginnings";

export type CategorySlug =
  | "bracelets"
  | "necklaces"
  | "rings"
  | "pendants-charms"
  | "pet-charms"
  | "home-living"
  | "gift-sets";

export type SymbolSlug =
  | "taiji"
  | "bagua"
  | "wuxing"
  | "lotus"
  | "bodhi"
  | "hulu"
  | "xiangyun"
  | "five-emperor-coins"
  | "ping-an-kou"
  | "endless-knot"
  | "dorje"
  | "dzi"
  | "pixiu"
  | "red-thread"
  | "jade"
  | "crystal"
  | "sacred-mountain"
  | "singing-bowl";

/** Price ladder from the brand plan. Used for merchandising, never shown as a label. */
export type Tier = "essential" | "signature" | "premium" | "artisan";

export type Badge = "new" | "signature" | "limited";

/**
 * The original name of a thing in romanised form, with a short English gloss.
 * The site is English-only: there are no Chinese characters anywhere, only
 * romanisation (pinyin with tone marks; standard transliteration for Sanskrit
 * and Tibetan), set in italics.
 */
export interface NativeName {
  /** e.g. "píng'ān kòu", "vajra" */
  romanized: string;
  /** Lower-case English gloss, e.g. "the clasp of peace" */
  gloss: string;
}

export type ProductImageKind = "main" | "scene" | "detail";

export interface ProductImage {
  /** Path under /public, e.g. /images/products/jade-taiji-bracelet/main.webp */
  src: string;
  alt: string;
  kind: ProductImageKind;
  /** Intrinsic pixel size of the file. */
  width: number;
  height: number;
}

export interface ProductOption {
  /** e.g. "Size", "Length" */
  name: string;
  values: string[];
  /** One line of fitting advice shown under the selector. */
  hint?: string;
}

export interface Product {
  slug: string;
  sku: string;
  name: string;
  /** Only where the piece carries a thing with a real name of its own (taiji, hulu, ping an kou…). */
  nativeName?: NativeName;
  /** Material line shown under the name, e.g. "Nephrite jade & gold vermeil". */
  subtitle: string;
  collection: CollectionSlug;
  category: CategorySlug;
  /** First entry is the primary intention. */
  intentions: IntentionSlug[];
  tier: Tier;
  /** Whole US dollars. */
  price: number;
  badges: Badge[];
  featured: boolean;
  /** One or two sentences (max ~160 characters) for cards, search and meta descriptions. */
  summary: string;
  /** Two or three short paragraphs describing the piece itself. */
  description: string[];
  /** The cultural story behind the symbol. */
  meaning: {
    title: string;
    body: string[];
  };
  symbols: SymbolSlug[];
  /** Bullet list. */
  materials: string[];
  /** Bullet list. */
  dimensions: string[];
  options: ProductOption[];
  /** How to wear or use it, one or two sentences. */
  ritual: string;
  /** Bullet list. */
  care: string[];
  /** Contents, for gift sets. */
  includes?: string[];
  images: ProductImage[];
  /** Slugs of pieces that pair well. */
  related: string[];
  seo?: {
    title?: string;
    description?: string;
  };
}

/**
 * The compact product shape passed to client components (cards, bag, search).
 * Built by `toSummary()` in src/lib/catalog.ts — keeps long copy out of the
 * client bundle.
 */
export interface ProductSummary {
  slug: string;
  name: string;
  nativeName?: NativeName;
  subtitle: string;
  collection: CollectionSlug;
  category: CategorySlug;
  intentions: IntentionSlug[];
  price: number;
  badges: Badge[];
  options: ProductOption[];
  image: ProductImage;
  hoverImage?: ProductImage;
}

export interface EditorialImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Collection {
  slug: CollectionSlug;
  /** Catalogue number, "01"–"06". */
  number: string;
  name: string;
  /** The collection's mark: a key of `symbolIcons` (src/components/icons/symbols.tsx). */
  icon: SymbolIconName;
  /** Three core values, e.g. ["Balance", "Harmony", "Inner strength"]. */
  values: [string, string, string];
  /** Short line used on cards and in navigation. */
  tagline: string;
  /** One or two sentences for listings and meta descriptions. */
  summary: string;
  /** Long-form story for the collection page, three or four paragraphs. */
  story: string[];
  /** The motifs the collection draws on. */
  motifs: string[];
  cover: EditorialImage;
  /** Wide image for the collection page header. */
  banner: EditorialImage;
}

export interface Intention {
  slug: IntentionSlug;
  name: string;
  /** The intention's mark: a key of `symbolIcons` (src/components/icons/symbols.tsx). */
  icon: SymbolIconName;
  /** A short line completing "For…" e.g. "For safe passage and a guarded heart." */
  tagline: string;
  summary: string;
  /** Two short paragraphs for the intention page. */
  story: string[];
  image: EditorialImage;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  /** Singular noun for copy, e.g. "bracelet". */
  singular: string;
  /** The page title in search results and the browser tab, e.g. "Jade, stone and red thread bracelets". */
  title: string;
  /** Heading over the category's story under the grid, e.g. "About our bracelets". */
  storyHeading: string;
  summary: string;
  /** Two short paragraphs for the category page, written for search as much as for readers. */
  story: string[];
}

export interface SymbolEntry {
  slug: SymbolSlug;
  /** English name, e.g. "Ping An Kou". */
  name: string;
  nativeName?: NativeName;
  /** Key in `symbolIcons` (src/components/icons/symbols.tsx). Typed, so every entry has a drawing. */
  icon: SymbolIconName;
  /** Cultural family the symbol belongs to. */
  tradition: string;
  /** Two or three words, e.g. "Peace · Wholeness · Safe passage". */
  keywords: string[];
  /** One sentence. */
  summary: string;
  /** Three to five paragraphs: origin, meaning, how it is worn or placed. */
  body: string[];
}

export interface ArticleSection {
  heading?: string;
  paragraphs: string[];
  /** Optional pull quote shown after the paragraphs. */
  quote?: string;
  /** Optional bullet list shown after the paragraphs. */
  list?: string[];
}

export interface Article {
  slug: string;
  title: string;
  /** Short kicker above the title, e.g. "Symbols". */
  topic: string;
  /** ISO date. */
  publishedAt: string;
  readingMinutes: number;
  /** Standfirst, one or two sentences. */
  excerpt: string;
  cover: EditorialImage;
  sections: ArticleSection[];
  /** Product slugs featured at the end of the article. */
  products: string[];
  /** Symbol slugs referenced. */
  symbols: SymbolSlug[];
}

/** A line in the bag. */
export interface CartLine {
  /** `${slug}::${optionValue|...}` */
  id: string;
  slug: string;
  /** Selected option values keyed by option name. */
  options: Record<string, string>;
  quantity: number;
}
