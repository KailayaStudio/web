/**
 * Small helpers for the journal pages. Everything is read through the catalog;
 * nothing here states a fact of its own.
 */

import type { SymbolIconName } from "@/components/icons/symbols";
import { isPublicFile } from "@/lib/public-files";
import {
  getArticles,
  getProductImage,
  getProducts,
  getRelatedProducts,
  getSymbol,
  getSymbols,
} from "@/lib/catalog";
import { plainText } from "@/lib/seo";
import type { Article, EditorialImage, Product, ProductImage, SymbolEntry } from "@/lib/types";

export interface JournalTopic {
  /** As written in the content, e.g. "Symbols". */
  label: string;
  /** For the `?topic=` filter, e.g. "symbols". */
  slug: string;
  count: number;
}

const slugify = (text: string) =>
  plainText(text)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const topicSlug = (topic: string) => slugify(topic);

/** The anchor of an article section, from its heading: "What yin and yang mean" becomes "what-yin-and-yang-mean". */
export const headingId = (heading: string) => slugify(heading) || "section";

/** The topics in use, most-written first (ties alphabetical). */
export function getJournalTopics(articles: Article[] = getArticles()): JournalTopic[] {
  const byLabel = new Map<string, number>();
  for (const article of articles) byLabel.set(article.topic, (byLabel.get(article.topic) ?? 0) + 1);
  return [...byLabel.entries()]
    .map(([label, count]) => ({ label, slug: topicSlug(label), count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

/** The mark of a symbol entry (undefined only when there is no entry). */
export function symbolIconName(symbol: SymbolEntry | undefined): SymbolIconName | undefined {
  return symbol?.icon;
}

/** The article's first symbol, drawn — shown on the sand backdrop until its cover photograph exists. */
export function articleIcon(article: Article): SymbolIconName | undefined {
  for (const slug of article.symbols) {
    const icon = symbolIconName(getSymbol(slug));
    if (icon) return icon;
  }
  return undefined;
}

/**
 * The symbols a story is about, then those carried by the pieces it features (they are in
 * the story too, on the pieces themselves), each once.
 */
export function getArticleSymbols(article: Article, limit = 4): SymbolEntry[] {
  const slugs = [...article.symbols, ...getProducts(article.products).flatMap((p) => p.symbols)];
  return [...new Set(slugs)]
    .map((slug) => getSymbol(slug))
    .filter((s): s is SymbolEntry => Boolean(s))
    .slice(0, Math.max(limit, article.symbols.length));
}

let standIns: Map<string, { product: string; image: ProductImage }> | null = null;

function coverStandIns() {
  if (!standIns) {
    standIns = new Map();
    const used = new Set<string>();
    for (const story of getArticles()) {
      const products = getProducts(story.products);
      const pick = products.find((p) => !used.has(p.slug)) ?? products[0];
      if (!pick) continue;
      used.add(pick.slug);
      const image = getProductImage(pick, "scene") ?? getProductImage(pick, "main");
      if (image) standIns.set(story.slug, { product: pick.slug, image });
    }
  }
  return standIns;
}

/**
 * While a story's cover has not been photographed, the worn photograph of a piece it
 * features stands in (see <ArticleCover>). Assigned newest story first, so no two stories
 * show the same piece.
 */
export function getCoverStandIn(article: Article): ProductImage | undefined {
  return coverStandIns().get(article.slug)?.image;
}

/** Whether a file under /public exists yet (journal photographs arrive separately). Read at build time. */
const isPublished = isPublicFile;

export interface StoryImage {
  image: EditorialImage | ProductImage;
  /** True when this is the story's own cover photograph and the file exists. */
  isCover: boolean;
}

/**
 * The photograph to show for a story: its cover once that file exists; until then the worn
 * photograph of a piece it features (with that photograph's own alt text). Decided on the
 * server, at build time, so the page carries exactly one image and the right one is preloaded.
 * When neither exists the cover path is returned and <ArticleCover> shows the drawn symbol.
 */
export function getStoryImage(article: Article): StoryImage {
  if (isPublished(article.cover.src)) return { image: article.cover, isCover: true };
  const standIn = getCoverStandIn(article);
  return standIn && isPublished(standIn.src)
    ? { image: standIn, isCover: false }
    : { image: article.cover, isCover: false };
}

/** The photograph to publish for a story in metadata (social cards, structured data). */
export const getShareImage = (article: Article) => getStoryImage(article).image;

/** The two stories after this one (newest first, wrapping round). */
export function getNextArticles(article: Article, count = 2): Article[] {
  const all = getArticles();
  const index = all.findIndex((a) => a.slug === article.slug);
  const out: Article[] = [];
  for (let step = 1; step < all.length && out.length < count; step++) {
    out.push(all[(index + step) % all.length]);
  }
  return out;
}

/**
 * "Shop the story": the pieces the article features, topped up to a full row with pieces
 * related to them (same collection, then same intention), so the grid never has a hole.
 */
export function getStoryProducts(article: Article, count = 4): { featured: Product[]; all: Product[] } {
  const featured = getProducts(article.products);
  const seen = new Set(featured.map((p) => p.slug));
  const all = [...featured];
  for (const product of featured) {
    if (all.length >= count) break;
    for (const related of getRelatedProducts(product, count)) {
      if (all.length >= count) break;
      if (seen.has(related.slug)) continue;
      seen.add(related.slug);
      all.push(related);
    }
  }
  return { featured, all: all.slice(0, Math.max(count, featured.length)) };
}

/**
 * Pieces featured across the journal, newest story first, each once. Round-robin over the
 * stories, so the row draws on several of them; pieces already standing in for a missing
 * cover above are taken last, so the row does not repeat the photographs of the grid.
 */
export function getJournalProducts(count = 4): Product[] {
  const stories = getArticles();
  const standInSlugs = new Set([...coverStandIns().values()].map((entry) => entry.product));
  const slugs: string[] = [];
  const longest = Math.max(0, ...stories.map((a) => a.products.length));
  for (let i = 0; i < longest; i++) {
    for (const article of stories) {
      const slug = article.products[i];
      if (slug && !slugs.includes(slug)) slugs.push(slug);
    }
  }
  const ordered = [...slugs.filter((s) => !standInSlugs.has(s)), ...slugs.filter((s) => standInSlugs.has(s))];
  return getProducts(ordered.slice(0, count));
}

/** The glossary's marks, for the promo tile. */
export function getGlossaryIcons(limit = 8): SymbolIconName[] {
  return getSymbols()
    .map((symbol) => symbolIconName(symbol))
    .filter((icon): icon is SymbolIconName => Boolean(icon))
    .slice(0, limit);
}

/** Copy shown inside a card, whose title is already the link: keep the italics, drop inline links. */
export const withoutLinks = (text: string) => text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1");

/** A pull quote that repeats a sentence of the article is hidden from screen readers (they have read it). */
export function quoteRepeatsText(article: Article, quote: string): boolean {
  const needle = plainText(quote).replace(/[“”"]/g, "").trim();
  if (!needle) return false;
  return article.sections.some((section) =>
    [...section.paragraphs, ...(section.list ?? [])].some((p) => plainText(p).includes(needle)),
  );
}
