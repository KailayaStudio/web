/**
 * Catalogue search — a small pure module shared by the header overlay and the /search page.
 *
 * No imports from the catalog or content layers: it works on the `ProductSummary` list that the
 * bag provider already ships to the browser, plus a slim list of taxonomy links prepared on the
 * server (see search-data.ts). Safe to import from client components.
 */

import type { ProductSummary } from "@/lib/types";

export type SearchLinkKind = "collection" | "intention" | "category" | "symbol";

/** A taxonomy page the search can point to. Built on the server, sent to the client as props. */
export interface SearchLink {
  kind: SearchLinkKind;
  slug: string;
  name: string;
  href: string;
  /** Catalogue number, "01"–"06" (collections). Set small before the name. */
  number?: string;
  /** The thing's own name, romanised — "liánhuā" (symbols). Set in italics after the name, and searchable. */
  romanized?: string;
  /** Other words that should find the link but are not shown: gloss, keywords, tradition. */
  terms?: string;
  /** Shown in the suggestions before anything is typed. */
  featured?: boolean;
}

export interface SearchResult {
  /** The query as searched: trimmed, inner whitespace collapsed. */
  query: string;
  /** False when the query is empty or holds nothing searchable. */
  hasQuery: boolean;
  /** Matching products, best first. */
  products: ProductSummary[];
  /** Matching taxonomy links, best first. */
  links: SearchLink[];
}

export const SEARCH_PLACEHOLDER = "Search for a piece, a stone, a symbol";

/** Group headings and display order for taxonomy links. */
export const LINK_GROUPS: ReadonlyArray<{ kind: SearchLinkKind; heading: string }> = [
  { kind: "collection", heading: "Collections" },
  { kind: "intention", heading: "Intentions" },
  { kind: "symbol", heading: "Symbols" },
  { kind: "category", heading: "Shop by product" },
];

export function cleanQuery(raw: string): string {
  return raw.replace(/\s+/g, " ").trim();
}

/** `/search?q=…` for a query, or plain `/search` when it is empty. */
export function searchHref(raw: string): string {
  const query = cleanQuery(raw);
  return query ? `/search?q=${encodeURIComponent(query)}` : "/search";
}

export function linksOfKind(links: readonly SearchLink[], kind: SearchLinkKind): SearchLink[] {
  return links.filter((link) => link.kind === kind);
}

/* ------------------------------ folding ------------------------------ */

/**
 * Lower-cases and strips diacritics and tone marks, so "Píng'ān" and "pingan" compare equal.
 * Apostrophes vanish ("tiger's" → "tigers"); "&" reads as "and".
 */
export function fold(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{M}+/gu, "")
    .toLowerCase()
    .replace(/['’‘ʼ`]/g, "")
    .replace(/&/g, " and ");
}

/** Tolerates a missing string: a half-filled catalogue entry must never break search. */
function words(text: string | undefined): string[] {
  return fold(text ?? "")
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

/**
 * Words of a romanised term in every form a visitor might type it:
 * "píng'ān kòu" → pingan, kou, ping, an, pingankou.
 */
function romanizedWords(romanized: string | undefined): string[] {
  const joined = words(romanized);
  const split = words(romanized?.replace(/['’‘ʼ`]/g, " "));
  return unique([...joined, ...split, joined.join("")]);
}

function unique<T>(items: T[]): T[] {
  return Array.from(new Set(items));
}

/** Small words that carry no meaning in a query ("ring for protection", "clasp of peace"). */
const STOPWORDS = new Set(["a", "an", "and", "the", "of", "for", "in", "on", "to", "with"]);

function tokenize(query: string): string[] {
  const all = words(query);
  const meaningful = all.filter((token) => !STOPWORDS.has(token));
  return meaningful.length > 0 ? meaningful : all;
}

/**
 * Western names for things the catalogue lists under their own names. When every word of the
 * phrase is in the query, the query is also tried with the phrase swapped for the native term.
 */
const SYNONYMS: ReadonlyArray<{ phrase: string[]; native: string[] }> = [
  { phrase: ["yin", "yang"], native: ["taiji"] },
  { phrase: ["yinyang"], native: ["taiji"] },
  { phrase: ["tai", "chi"], native: ["taiji"] },
  { phrase: ["five", "elements"], native: ["wuxing"] },
  { phrase: ["vajra"], native: ["dorje"] },
  { phrase: ["peace", "buckle"], native: ["pingankou"] },
  { phrase: ["prayer", "beads"], native: ["mala"] },
  { phrase: ["string"], native: ["thread"] },
  { phrase: ["tibetan"], native: ["himalayan"] },
  { phrase: ["tibet"], native: ["himalayan"] },
];

function alternatives(tokens: string[]): string[][] {
  const out: string[][] = [];
  for (const { phrase, native } of SYNONYMS) {
    if (phrase.every((word) => tokens.includes(word))) {
      out.push([...tokens.filter((token) => !phrase.includes(token)), ...native]);
    }
  }
  return out;
}

/* ------------------------------ matching ----------------------------- */

interface Field {
  /** Score for a whole-word match; a prefix match scores a little less. */
  weight: number;
  words: string[];
}

interface Entry<T> {
  item: T;
  order: number;
  /** Fields in descending weight; the first one is the name. */
  fields: Field[];
}

export interface SearchIndex {
  products: Entry<ProductSummary>[];
  links: Entry<SearchLink>[];
}

const WEIGHT = {
  name: 100,
  material: 50,
  native: 36,
  category: 26,
  collection: 22,
  intention: 16,
  linkName: 100,
  linkRomanized: 60,
  linkTerms: 30,
} as const;

/** Score of one token against one word, or 0. */
function matchWord(token: string, word: string, weight: number): number {
  if (word === token) return weight;
  if (word.startsWith(token)) return weight * 0.8;
  // Plurals: "bracelets" finds "bracelet", "beads" finds "bead".
  if (token.length > 3 && token.endsWith("s") && word.startsWith(token.slice(0, -1))) return weight * 0.7;
  return 0;
}

function matchToken(token: string, entry: Entry<unknown>): number {
  let best = 0;
  for (const field of entry.fields) {
    if (field.weight <= best) break; // fields are sorted: nothing below can beat this
    for (const word of field.words) {
      const score = matchWord(token, word, field.weight);
      if (score > best) best = score;
    }
  }
  return best;
}

/** Every token must match somewhere. Returns 0 when one does not. */
function scoreTokens(tokens: string[], entry: Entry<unknown>): number {
  let total = 0;
  for (const token of tokens) {
    const score = matchToken(token, entry);
    if (score === 0) return 0;
    total += score;
  }
  // A query answered entirely by the name outranks one pieced together from other fields.
  const name = entry.fields[0];
  if (tokens.every((token) => name.words.some((word) => matchWord(token, word, 1) > 0))) total += 60;
  return total / tokens.length;
}

function scoreEntry(tokens: string[], entry: Entry<unknown>): number {
  let best = scoreTokens(tokens, entry);
  // "yin yang" should find "yinyang"; "ping an kou" should find "pingankou".
  if (tokens.length > 1) best = Math.max(best, scoreTokens([tokens.join("")], entry) * 0.9);
  for (const alternative of alternatives(tokens)) {
    best = Math.max(best, scoreTokens(alternative, entry) * 0.85);
  }
  return best;
}

function rank<T>(tokens: string[], entries: Entry<T>[]): T[] {
  return entries
    .map((entry) => ({ entry, score: scoreEntry(tokens, entry) }))
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score || a.entry.order - b.entry.order)
    .map((hit) => hit.entry.item);
}

/* ------------------------------- index ------------------------------- */

/** Prepare the catalogue for searching. Build once (memoised) and reuse for every keystroke. */
export function createSearchIndex(products: readonly ProductSummary[], links: readonly SearchLink[]): SearchIndex {
  const nameOf = (kind: SearchLinkKind, slug: string) =>
    links.find((link) => link.kind === kind && link.slug === slug)?.name ?? slug.replace(/-/g, " ");

  return {
    products: products.map((product, order) => ({
      item: product,
      order,
      fields: [
        { weight: WEIGHT.name, words: words(product.name) },
        { weight: WEIGHT.material, words: words(product.subtitle) },
        {
          weight: WEIGHT.native,
          words: product.nativeName
            ? [...romanizedWords(product.nativeName.romanized), ...words(product.nativeName.gloss)]
            : [],
        },
        { weight: WEIGHT.category, words: words(nameOf("category", product.category)) },
        { weight: WEIGHT.collection, words: words(nameOf("collection", product.collection)) },
        {
          weight: WEIGHT.intention,
          words: product.intentions.flatMap((slug) => words(nameOf("intention", slug))),
        },
      ],
    })),
    links: links.map((link, order) => ({
      item: link,
      order,
      fields: [
        { weight: WEIGHT.linkName, words: words(link.name) },
        { weight: WEIGHT.linkRomanized, words: link.romanized ? romanizedWords(link.romanized) : [] },
        { weight: WEIGHT.linkTerms, words: link.terms ? words(link.terms) : [] },
      ],
    })),
  };
}

export function search(index: SearchIndex, raw: string): SearchResult {
  const query = cleanQuery(raw);
  const tokens = tokenize(query);
  if (tokens.length === 0) return { query, hasQuery: false, products: [], links: [] };
  return {
    query,
    hasQuery: true,
    products: rank(tokens, index.products),
    links: rank(tokens, index.links),
  };
}
