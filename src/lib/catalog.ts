/**
 * Catalog access layer.
 *
 * Pages and components read the catalog ONLY through these functions, never
 * by importing from `src/content` directly. Today they read local modules and
 * are synchronous; when a commerce backend arrives, this is the one file to
 * re-implement.
 */

import { articles } from "@/content/journal";
import { categories } from "@/content/categories";
import { collections } from "@/content/collections";
import { intentions } from "@/content/intentions";
import { products } from "@/content/products";
import { symbols } from "@/content/symbols";
import type {
  Article,
  Category,
  CategorySlug,
  Collection,
  CollectionSlug,
  Intention,
  IntentionSlug,
  Product,
  ProductImage,
  ProductSummary,
  SymbolEntry,
  SymbolSlug,
} from "@/lib/types";

/* ----------------------------- products ----------------------------- */

export function getAllProducts(): Product[] {
  return products;
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProducts(slugs: readonly string[]): Product[] {
  return slugs.map((slug) => getProduct(slug)).filter((p): p is Product => Boolean(p));
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductsByCollection(slug: CollectionSlug): Product[] {
  return products.filter((p) => p.collection === slug);
}

export function getProductsByCategory(slug: CategorySlug): Product[] {
  return products.filter((p) => p.category === slug);
}

/** Products for an intention, with those whose PRIMARY intention matches first. */
export function getProductsByIntention(slug: IntentionSlug): Product[] {
  const matches = products.filter((p) => p.intentions.includes(slug));
  return [
    ...matches.filter((p) => p.intentions[0] === slug),
    ...matches.filter((p) => p.intentions[0] !== slug),
  ];
}

export function getProductsBySymbol(slug: SymbolSlug): Product[] {
  return products.filter((p) => p.symbols.includes(slug));
}

/**
 * Pieces to show beside a product: its hand-picked `related` list first, then
 * others from the same collection, then others sharing its primary intention.
 */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const seen = new Set<string>([product.slug]);
  const out: Product[] = [];
  const push = (candidates: Product[]) => {
    for (const candidate of candidates) {
      if (out.length >= limit) return;
      if (seen.has(candidate.slug)) continue;
      seen.add(candidate.slug);
      out.push(candidate);
    }
  };
  push(getProducts(product.related));
  push(getProductsByCollection(product.collection));
  push(getProductsByIntention(product.intentions[0]));
  return out;
}

export function getProductImage(product: Product, kind: ProductImage["kind"]): ProductImage | undefined {
  return product.images.find((image) => image.kind === kind);
}

/** The compact shape sent to client components (cards, bag, search). */
export function toSummary(product: Product): ProductSummary {
  const main = getProductImage(product, "main") ?? product.images[0];
  return {
    slug: product.slug,
    name: product.name,
    nativeName: product.nativeName,
    subtitle: product.subtitle,
    collection: product.collection,
    category: product.category,
    intentions: product.intentions,
    price: product.price,
    badges: product.badges,
    options: product.options,
    image: main,
    hoverImage: getProductImage(product, "scene"),
  };
}

export function getProductSummaries(): ProductSummary[] {
  return products.map(toSummary);
}

/* ----------------------------- taxonomy ----------------------------- */

export function getCollections(): Collection[] {
  return collections;
}

export function getCollection(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}

export function getIntentions(): Intention[] {
  return intentions;
}

export function getIntention(slug: string): Intention | undefined {
  return intentions.find((i) => i.slug === slug);
}

export function getCategories(): Category[] {
  return categories;
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

/* ------------------------------ symbols ----------------------------- */

export function getSymbols(): SymbolEntry[] {
  return symbols;
}

export function getSymbol(slug: string): SymbolEntry | undefined {
  return symbols.find((s) => s.slug === slug);
}

/* ------------------------------ journal ----------------------------- */

/** Newest first. */
export function getArticles(): Article[] {
  return [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesBySymbol(slug: SymbolSlug): Article[] {
  return getArticles().filter((a) => a.symbols.includes(slug));
}

export function getArticlesByProduct(slug: string): Article[] {
  return getArticles().filter((a) => a.products.includes(slug));
}
