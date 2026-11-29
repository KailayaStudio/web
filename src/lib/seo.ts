/**
 * The SEO layer: page metadata and schema.org structured data.
 *
 * - `rootMetadata` is spread into the root layout's `metadata` export.
 * - Every page calls `buildMetadata()` for its own title, description, canonical and
 *   social card. Next merges metadata SHALLOWLY, so the object returned here is complete:
 *   it never relies on inheriting part of `openGraph` or `twitter` from the layout.
 * - The `*JsonLd()` builders return plain objects for `<JsonLd data={…} />`
 *   (src/components/seo/json-ld.tsx).
 *
 * Rules that hold for everything in this file:
 * - every URL is absolute and built with `absoluteUrl()`, so one env var moves the site;
 * - nothing is invented — no ratings, reviews, stock claims, founding dates or addresses;
 * - no clock: nothing here reads the current time, so every route stays static.
 *
 * This module deliberately imports only `site.ts` and types (never the catalog), so a
 * component that needs one builder does not pull the whole catalogue in with it.
 */

import type { Metadata } from "next";

import { absoluteUrl, site } from "@/lib/site";
import type { Article, CategorySlug, Product, ProductImageKind, SymbolEntry } from "@/lib/types";

/* ------------------------------------------------------------------ *
 * Constants
 * ------------------------------------------------------------------ */

/** Title of the home page and of any page that sets none. */
export const DEFAULT_TITLE = `${site.name} — Jewelry rooted in Eastern symbolism`;

/** Appended to every inner page title: "Bracelets — Kailaya". */
const TITLE_SUFFIX = ` — ${site.name}`;

/** Past this length the brand suffix is dropped rather than letting the title truncate. */
const TITLE_MAX = 60;

/** Search engines show roughly this much of a meta description. */
const DESCRIPTION_MAX = 160;

/** A sentence that closes at or after this point is long enough to stand as the description. */
const DESCRIPTION_MIN_SENTENCE = 90;

/** en_US → en-US (Open Graph wants the underscore, schema.org the hyphen). */
const LANGUAGE = site.locale.replace("_", "-");

const HOME_URL = absoluteUrl("/");

/** Stable node ids, so any page can point at the house: `{ "@id": ORGANIZATION_ID }`. */
export const ORGANIZATION_ID = `${HOME_URL}#organization`;
export const WEBSITE_ID = `${HOME_URL}#website`;
export const GLOSSARY_ID = `${absoluteUrl("/symbols")}#glossary`;

/** The social card used when a page has no photograph of its own. */
const DEFAULT_OG_IMAGE = {
  url: absoluteUrl("/brand/og-default.png"),
  width: 1200,
  height: 630,
  alt: DEFAULT_TITLE,
  type: "image/png",
} as const;

/**
 * The square brand mark published as the Organization's logo (Google asks for a crawlable
 * raster or SVG of at least 112 × 112 px). Served by Next from `src/app/apple-icon.png`.
 */
const LOGO = {
  url: absoluteUrl("/apple-icon.png"),
  width: 180,
  height: 180,
} as const;

/**
 * Where each shop category sits, written the way schema.org suggests for `category`
 * ("greater-than signs can be used to informally indicate a hierarchy"). This is our own
 * shelf order, not a claim about any external taxonomy.
 */
const PRODUCT_CATEGORY: Record<CategorySlug, string> = {
  bracelets: "Jewelry > Bracelets",
  necklaces: "Jewelry > Necklaces",
  rings: "Jewelry > Rings",
  "pendants-charms": "Jewelry > Pendants & Charms",
  "pet-charms": "Pet Accessories > Pet Charms",
  "home-living": "Home & Living",
  "gift-sets": "Gift Sets",
};

/** Gallery order: packshot, worn, macro. The first image is the one search results show. */
const IMAGE_ORDER: Record<ProductImageKind, number> = { main: 0, scene: 1, detail: 2 };

/* ------------------------------------------------------------------ *
 * Text helpers
 * ------------------------------------------------------------------ */

/**
 * Catalog copy may carry the inline markup understood by <RichText>:
 * `[label](/path)` and `*italic*`. Metadata and structured data want plain text.
 */
export function plainText(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1")
    .replace(/\*([^*\n]+)\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * A meta description of at most ~160 characters. Ends on a whole sentence when one
 * closes late enough; otherwise on a whole word, with an ellipsis.
 */
export function trimDescription(text: string, max: number = DESCRIPTION_MAX): string {
  const clean = plainText(text);
  if (clean.length <= max) return clean;

  // The last sentence that ends inside the limit (". " followed by a new sentence).
  const head = clean.slice(0, max + 1);
  let sentenceEnd = -1;
  for (const match of head.matchAll(/[a-zà-ÿ)”’"'][.!?](?=\s+[A-Z“‘"'(])/g)) {
    sentenceEnd = match.index + match[0].length;
  }
  if (sentenceEnd >= DESCRIPTION_MIN_SENTENCE) return clean.slice(0, sentenceEnd);

  // Otherwise the last whole word, leaving room for the ellipsis…
  const room = clean.slice(0, max - 1);
  const endsOnWord = clean.charAt(max - 1) === " ";
  const lastSpace = room.lastIndexOf(" ");
  let words = endsOnWord || lastSpace < max / 2 ? room : room.slice(0, lastSpace);

  // …and never a dangling "for…" or "and the…": step back past trailing joining words.
  const trailing = /[\s,;:.·&(–—-]+$/u;
  const joiner = /\s(?:a|an|and|as|at|by|for|from|in|into|of|on|or|the|to|with)$/i;
  words = words.replace(trailing, "");
  while (joiner.test(words)) words = words.replace(joiner, "").replace(trailing, "");

  return `${words}…`;
}

function clip(text: string, max: number): string {
  return text.length <= max ? text : trimDescription(text, max);
}

/** "2026-11-18" → "2026-11-18T00:00:00Z". Content dates are calendar days, read as UTC. */
function isoDateTime(value: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00Z` : value;
}

function toAbsolute(pathOrUrl: string): string {
  return /^https?:\/\//i.test(pathOrUrl) ? pathOrUrl : absoluteUrl(pathOrUrl);
}

/** "/shop/" → "/shop", "shop?sort=price" → "/shop". The root stays "/". */
function canonicalPath(path: string): string {
  const clean = `/${path}`.replace(/[?#].*$/, "").replace(/\/{2,}/g, "/");
  return clean.length > 1 ? clean.replace(/\/$/, "") : "/";
}

function mimeType(src: string): string | undefined {
  const extension = src.split(/[?#]/)[0].split(".").pop()?.toLowerCase();
  switch (extension) {
    case "webp":
      return "image/webp";
    case "png":
      return "image/png";
    case "jpg":
    case "jpeg":
      return "image/jpeg";
    case "avif":
      return "image/avif";
    default:
      return undefined;
  }
}

/* ------------------------------------------------------------------ *
 * Metadata
 * ------------------------------------------------------------------ */

/**
 * Site-wide defaults for the root layout:
 *
 *   export const metadata: Metadata = rootMetadata;
 *
 * There is deliberately NO canonical and NO `openGraph.url` here: a page that sets neither
 * would inherit them, and every such page would then declare itself to be the home page.
 */
export const rootMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: DEFAULT_TITLE,
    template: `%s${TITLE_SUFFIX}`,
  },
  description: trimDescription(site.description),
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    title: DEFAULT_TITLE,
    description: trimDescription(site.description),
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: trimDescription(site.description),
    images: [{ url: DEFAULT_OG_IMAGE.url, alt: DEFAULT_OG_IMAGE.alt }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // Stops iOS turning SKUs and dimensions into telephone links.
  formatDetection: { telephone: false },
};

/** A photograph for the social card: any catalog image (`ProductImage`, `EditorialImage`) fits. */
export interface SeoImage {
  src: string;
  width?: number;
  height?: number;
  alt?: string;
}

export interface PageMetadataInput {
  /**
   * The page's own title, WITHOUT the brand: "Bracelets", "Jade Taiji Bracelet — Nephrite jade".
   * " — Kailaya" is added for you, unless the title already names the house or would run
   * past ~60 characters with it. Pass `{ absolute }` to set the exact string yourself.
   */
  title: string | { absolute: string };
  /** Plain sentence(s); trimmed to ~160 characters at a sentence or word boundary. */
  description: string;
  /** The page's canonical path, e.g. "/shop/bracelets". No query string. */
  path: string;
  /** A path under /public, or a catalog image object. Defaults to the brand card. */
  image?: string | SeoImage;
  type?: "website" | "article";
  /** For pages that must stay out of search: the bag, search results, previews. */
  noindex?: boolean;
  /** Articles only: ISO dates for `article:published_time` / `article:modified_time`. */
  publishedTime?: string;
  modifiedTime?: string;
}

function resolveTitle(input: PageMetadataInput["title"], path: string): { document: string; social: string } {
  if (typeof input !== "string") return { document: input.absolute, social: input.absolute };

  // Tolerate a title that already carries the suffix, so it is never doubled.
  const suffixPattern = new RegExp(`\\s*[\\u2014\\u2013|·-]\\s*${site.name}\\s*$`, "i");
  const bare = input.replace(suffixPattern, "").trim();
  const namesTheHouse = new RegExp(`\\b${site.name}\\b`, "i").test(bare);

  // The home page leads with the name; everything else ends with it.
  if (path === "/") {
    const full = namesTheHouse ? bare : `${site.name} — ${bare}`;
    return { document: full, social: full };
  }

  const withBrand = `${bare}${TITLE_SUFFIX}`;
  const document = namesTheHouse || withBrand.length > TITLE_MAX ? bare : withBrand;
  // Social cards show the site name on its own line, so the title goes without it.
  return { document, social: bare };
}

function resolveImage(image: PageMetadataInput["image"], fallbackAlt: string) {
  if (!image) return DEFAULT_OG_IMAGE;
  const source: SeoImage = typeof image === "string" ? { src: image } : image;
  return {
    url: toAbsolute(source.src),
    ...(source.width && source.height ? { width: source.width, height: source.height } : {}),
    alt: source.alt?.trim() || fallbackAlt,
    ...(mimeType(source.src) ? { type: mimeType(source.src) } : {}),
  };
}

/**
 * The complete metadata for one page.
 *
 *   export const metadata = buildMetadata({
 *     title: "Bracelets",
 *     description: category.summary,
 *     path: "/shop/bracelets",
 *   });
 *
 * In a dynamic route, return it from `generateMetadata`. Titles are emitted as absolute
 * strings and URLs as absolute URLs, so the result does not depend on what the layout sets.
 */
export function buildMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  noindex = false,
  publishedTime,
  modifiedTime,
}: PageMetadataInput): Metadata {
  const canonical = canonicalPath(path);
  const url = absoluteUrl(canonical);
  const titles = resolveTitle(title, canonical);
  // Copy that has not arrived yet must not leave an empty description tag behind.
  const summary = trimDescription(description) || trimDescription(site.description);
  const card = resolveImage(image, titles.social);

  const openGraphBase = {
    title: titles.social,
    description: summary,
    url,
    siteName: site.name,
    locale: site.locale,
    images: [card],
  };

  const openGraph: NonNullable<Metadata["openGraph"]> =
    type === "article"
      ? {
          ...openGraphBase,
          type: "article",
          ...(publishedTime ? { publishedTime: isoDateTime(publishedTime) } : {}),
          ...(modifiedTime || publishedTime
            ? { modifiedTime: isoDateTime(modifiedTime ?? publishedTime ?? "") }
            : {}),
        }
      : { ...openGraphBase, type: "website" };

  return {
    title: { absolute: titles.document },
    description: summary,
    alternates: { canonical: url },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: titles.social,
      description: summary,
      images: [{ url: card.url, alt: card.alt }],
    },
    ...(noindex
      ? {
          robots: {
            index: false,
            follow: false,
            googleBot: { index: false, follow: false },
          },
        }
      : {}),
  };
}

/* ------------------------------------------------------------------ *
 * Structured data (schema.org JSON-LD)
 * ------------------------------------------------------------------ */

/** One schema.org node, ready for `<JsonLd data={…} />`. */
export type JsonLdObject = Record<string, unknown>;

const SCHEMA_CONTEXT = "https://schema.org";

/** Drops empty values so placeholder content never becomes an empty property. */
function compact(node: Record<string, unknown>): JsonLdObject {
  const out: JsonLdObject = {};
  for (const [key, value] of Object.entries(node)) {
    if (value === undefined || value === null || value === "") continue;
    if (Array.isArray(value) && value.length === 0) continue;
    out[key] = value;
  }
  return out;
}

/** The house as an embedded reference: self-sufficient, and merged by @id with the full node. */
function organizationReference(): JsonLdObject {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: site.name,
    url: HOME_URL,
  };
}

function websiteReference(): JsonLdObject {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: site.name,
    url: HOME_URL,
  };
}

function logoObject(): JsonLdObject {
  return {
    "@type": "ImageObject",
    url: LOGO.url,
    width: LOGO.width,
    height: LOGO.height,
  };
}

/**
 * The house. Emitted once, by the root layout.
 * Only what `site.ts` actually states: no address, founding date, founders or phone number.
 */
export function organizationJsonLd(): JsonLdObject {
  const profiles = Object.values(site.social).filter((value) => value.length > 0);
  const email: string = site.contact.email;

  return compact({
    "@context": SCHEMA_CONTEXT,
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: site.name,
    alternateName: site.legalName,
    url: HOME_URL,
    logo: logoObject(),
    image: DEFAULT_OG_IMAGE.url,
    description: site.description,
    slogan: site.tagline,
    email,
    contactPoint: email
      ? {
          "@type": "ContactPoint",
          contactType: "customer service",
          email,
          availableLanguage: "English",
        }
      : undefined,
    sameAs: profiles,
  });
}

/** The site, with its search box. Emitted once, by the root layout. */
export function websiteJsonLd(): JsonLdObject {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: HOME_URL,
    name: site.name,
    alternateName: site.legalName,
    description: site.description,
    inLanguage: LANGUAGE,
    publisher: { "@id": ORGANIZATION_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${absoluteUrl("/search")}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  /** A site path ("/shop") or an absolute URL. Give one for every crumb, the current page included. */
  href?: string;
  /** Alias of `href`. */
  url?: string;
}

/**
 * The trail to a page, from Home down. Nothing is skipped: every crumb becomes a ListItem
 * and each one that has a URL — the last included — carries it as an absolute `item`.
 */
export function breadcrumbJsonLd(items: ReadonlyArray<BreadcrumbItem>): JsonLdObject {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, index) => {
      const target = crumb.href ?? crumb.url;
      return compact({
        "@type": "ListItem",
        position: index + 1,
        name: plainText(crumb.name),
        item: target ? toAbsolute(target) : undefined,
      });
    }),
  };
}

/**
 * One piece. NEVER add `aggregateRating` or `review`: the house has no reviews, and
 * inventing them is banned outright (DESIGN-SPEC §2).
 */
export function productJsonLd(product: Product): JsonLdObject {
  const url = absoluteUrl(`/products/${product.slug}`);
  const images = [...product.images]
    .sort((a, b) => IMAGE_ORDER[a.kind] - IMAGE_ORDER[b.kind])
    .map((image) => absoluteUrl(image.src));

  // Checkout is not open yet (`site.commerce.checkoutEnabled`). Until it is, nobody can buy
  // the piece, so the offer must not say "InStock": structured data that promises what the
  // page cannot do is a policy violation for merchant listings and, more simply, untrue.
  // `OutOfStock` is the honest state; it turns to `InStock` the moment the switch is flipped.
  const checkoutOpen: boolean = site.commerce.checkoutEnabled;

  return compact({
    "@context": SCHEMA_CONTEXT,
    "@type": "Product",
    "@id": `${url}#product`,
    name: product.name,
    description: plainText(product.summary || product.description[0] || ""),
    sku: product.sku,
    brand: { "@type": "Brand", name: site.name },
    category: PRODUCT_CATEGORY[product.category],
    // The material line shown under the name ("Nephrite jade & gold vermeil"). The longer
    // `materials` list is a specification — construction, natural-variation and packaging
    // notes among the materials — and reads wrongly as the value of a single property.
    material: plainText(product.subtitle),
    image: images,
    url,
    offers: {
      "@type": "Offer",
      url,
      price: product.price.toFixed(2),
      priceCurrency: site.currency,
      itemCondition: "https://schema.org/NewCondition",
      availability: checkoutOpen ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      seller: organizationReference(),
    },
  });
}

/**
 * An entry in an ItemList: a product (anything with `slug`, `name` and `price` — `Product`
 * and `ProductSummary` both fit), or any other page as `{ name, href }`.
 */
export type ItemListEntry =
  | { name: string; slug: string; price: number }
  | { name: string; href: string };

/**
 * The ordered contents of a listing page.
 *
 *   itemListJsonLd("Bracelets", products, "/shop/bracelets")
 *   itemListJsonLd("The collections", collections.map((c) => ({ name: c.name, href: `/collections/${c.slug}` })), "/collections")
 */
export function itemListJsonLd(name: string, items: ReadonlyArray<ItemListEntry>, path: string): JsonLdObject {
  const url = absoluteUrl(canonicalPath(path));
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "ItemList",
    "@id": `${url}#list`,
    name: plainText(name),
    url,
    numberOfItems: items.length,
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      url: "href" in entry ? toAbsolute(entry.href) : absoluteUrl(`/products/${entry.slug}`),
    })),
  };
}

export interface WebPageInput {
  name: string;
  description: string;
  path: string;
  /** Lead photograph of the page, if it has one. */
  image?: string | SeoImage;
}

type WebPageType = "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage";

/**
 * A page as a node of the site. `collectionPageJsonLd` covers listings; use this directly
 * for the others: `webPageJsonLd("AboutPage", { name, description, path })`.
 * About and Contact pages are marked as being about the house itself.
 */
export function webPageJsonLd(type: WebPageType, { name, description, path, image }: WebPageInput): JsonLdObject {
  const url = absoluteUrl(canonicalPath(path));
  const source = typeof image === "string" ? image : image?.src;
  const aboutTheHouse = type === "AboutPage" || type === "ContactPage";

  return compact({
    "@context": SCHEMA_CONTEXT,
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: plainText(name),
    description: plainText(description),
    inLanguage: LANGUAGE,
    isPartOf: websiteReference(),
    primaryImageOfPage: source ? { "@type": "ImageObject", url: toAbsolute(source) } : undefined,
    mainEntity: aboutTheHouse ? organizationReference() : undefined,
  });
}

/** A listing page: the shop, a category, a collection, an intention, the journal, the glossary. */
export function collectionPageJsonLd(input: WebPageInput): JsonLdObject {
  return webPageJsonLd("CollectionPage", input);
}

/** A journal article. The house is both author and publisher: the journal carries no bylines. */
export function articleJsonLd(article: Article): JsonLdObject {
  const url = absoluteUrl(`/journal/${article.slug}`);
  const published = isoDateTime(article.publishedAt);

  return compact({
    "@context": SCHEMA_CONTEXT,
    "@type": "Article",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    headline: clip(plainText(article.title), 110),
    description: plainText(article.excerpt),
    image: [
      {
        "@type": "ImageObject",
        url: absoluteUrl(article.cover.src),
        width: article.cover.width,
        height: article.cover.height,
      },
    ],
    datePublished: published,
    dateModified: published,
    articleSection: article.topic,
    // ISO 8601 duration: the reading time printed beside the title.
    timeRequired: article.readingMinutes > 0 ? `PT${article.readingMinutes}M` : undefined,
    inLanguage: LANGUAGE,
    author: organizationReference(),
    publisher: { ...organizationReference(), logo: logoObject() },
    isPartOf: websiteReference(),
  });
}

export interface FaqItem {
  question: string;
  /** One string, or one string per paragraph. Inline markup is reduced to plain text. */
  answer: string | ReadonlyArray<string>;
}

/** The questions on the FAQ page. Pass exactly what the page shows, in the same words. */
export function faqJsonLd(items: ReadonlyArray<FaqItem>): JsonLdObject {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: plainText(question),
      acceptedAnswer: {
        "@type": "Answer",
        text: plainText(typeof answer === "string" ? answer : answer.join(" ")),
      },
    })),
  };
}

function glossaryReference(): JsonLdObject {
  return {
    "@type": "DefinedTermSet",
    "@id": GLOSSARY_ID,
    name: `The ${site.name} symbol glossary`,
    url: absoluteUrl("/symbols"),
  };
}

/** One entry of the symbol glossary, for /symbols/[slug]. */
export function definedTermJsonLd(symbol: SymbolEntry): JsonLdObject {
  const url = absoluteUrl(`/symbols/${symbol.slug}`);
  return compact({
    "@context": SCHEMA_CONTEXT,
    "@type": "DefinedTerm",
    "@id": `${url}#term`,
    url,
    name: symbol.name,
    ...(symbol.nativeName ? { alternateName: symbol.nativeName.romanized } : {}),
    description: plainText(symbol.summary),
    termCode: symbol.slug,
    inDefinedTermSet: glossaryReference(),
  });
}

/** The glossary as a whole, for the /symbols index. */
export function definedTermSetJsonLd(symbols: ReadonlyArray<SymbolEntry>): JsonLdObject {
  return {
    "@context": SCHEMA_CONTEXT,
    ...glossaryReference(),
    inLanguage: LANGUAGE,
    hasDefinedTerm: symbols.map((symbol) => ({
      "@type": "DefinedTerm",
      "@id": `${absoluteUrl(`/symbols/${symbol.slug}`)}#term`,
      name: symbol.name,
      url: absoluteUrl(`/symbols/${symbol.slug}`),
    })),
  };
}
