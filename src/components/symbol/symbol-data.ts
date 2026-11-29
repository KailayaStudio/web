/**
 * Data helpers for the symbol glossary (/symbols and /symbols/[slug]).
 *
 * Everything is derived from the catalog at build time: traditions and their order come
 * from the symbol entries themselves, counts from the products that carry each symbol.
 * Nothing here states a catalog fact of its own.
 */

import type { SymbolIconName } from "@/components/icons/symbols";
import {
  getArticlesBySymbol,
  getProductImage,
  getProductsBySymbol,
  getRelatedProducts,
  getSymbols,
  toSummary,
} from "@/lib/catalog";
import type { Article, Product, ProductSummary, SymbolEntry } from "@/lib/types";

/** The entry's icon. `SymbolEntry.icon` is typed to the icon set, so every entry has a drawing. */
export function symbolIconName(symbol: SymbolEntry): SymbolIconName {
  return symbol.icon;
}

/** "Feng shui" gives "tradition-feng-shui": the anchor of a tradition's group on the index. */
export function traditionAnchor(tradition: string): string {
  const slug = tradition
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `tradition-${slug}`;
}

export interface TraditionGroup {
  name: string;
  anchor: string;
  symbols: SymbolEntry[];
}

/** The glossary grouped by tradition, in the order each tradition first appears. */
export function getTraditionGroups(): TraditionGroup[] {
  const groups = new Map<string, TraditionGroup>();
  for (const symbol of getSymbols()) {
    const group = groups.get(symbol.tradition);
    if (group) group.symbols.push(symbol);
    else groups.set(symbol.tradition, { name: symbol.tradition, anchor: traditionAnchor(symbol.tradition), symbols: [symbol] });
  }
  return [...groups.values()];
}

/** Position of an entry in the glossary, from 1. */
export function symbolNumber(symbol: SymbolEntry): number {
  return getSymbols().findIndex((entry) => entry.slug === symbol.slug) + 1;
}

/** "07" — the catalogue-style number shown on an entry's plate. */
export function formatSymbolNumber(value: number): string {
  return String(value).padStart(2, "0");
}

export function pieceCount(symbol: SymbolEntry): number {
  return getProductsBySymbol(symbol.slug).length;
}

/** How many different pieces carry at least one of the given symbols. */
export function distinctPieceCount(symbols: SymbolEntry[]): number {
  return new Set(symbols.flatMap((symbol) => getProductsBySymbol(symbol.slug).map((product) => product.slug))).size;
}

/** "1 piece", "4 pieces". Empty for none, so nothing is printed. */
export function piecesLabel(count: number): string {
  if (count <= 0) return "";
  return count === 1 ? "1 piece" : `${count} pieces`;
}

const WORDS = [
  "no",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
  "thirteen",
  "fourteen",
  "fifteen",
  "sixteen",
  "seventeen",
  "eighteen",
  "nineteen",
  "twenty",
];

/** Small counts as words, house style ("eighteen symbols"); larger ones as figures. */
export function countWord(value: number): string {
  return WORDS[value] ?? String(value);
}

export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** The pieces that carry a symbol, as card data. */
export function getSymbolPieces(symbol: SymbolEntry): ProductSummary[] {
  return getProductsBySymbol(symbol.slug).map(toSummary);
}

/**
 * Pieces to suggest beside a symbol's own: first those carrying the other symbols of the
 * same tradition, then the pieces the catalog relates to the symbol's first piece.
 */
export function getSuggestedPieces(symbol: SymbolEntry, limit: number): ProductSummary[] {
  if (limit <= 0) return [];
  const own = getProductsBySymbol(symbol.slug);
  const seen = new Set(own.map((product) => product.slug));
  const out: Product[] = [];
  const push = (candidates: Product[]) => {
    for (const candidate of candidates) {
      if (out.length >= limit) return;
      if (seen.has(candidate.slug)) continue;
      seen.add(candidate.slug);
      out.push(candidate);
    }
  };
  for (const sibling of getSymbols()) {
    if (sibling.slug !== symbol.slug && sibling.tradition === symbol.tradition) push(getProductsBySymbol(sibling.slug));
  }
  if (own[0]) push(getRelatedProducts(own[0], limit * 2));
  return out.map(toSummary);
}

/** The other entries of the same tradition. */
export function getRelatedSymbols(symbol: SymbolEntry): SymbolEntry[] {
  return getSymbols().filter((entry) => entry.tradition === symbol.tradition && entry.slug !== symbol.slug);
}

/** The entries before and after this one, wrapping round the ends of the glossary. */
export function getSymbolNeighbours(symbol: SymbolEntry): { previous: SymbolEntry; next: SymbolEntry } | null {
  const all = getSymbols();
  const index = all.findIndex((entry) => entry.slug === symbol.slug);
  if (index < 0 || all.length < 2) return null;
  return {
    previous: all[(index - 1 + all.length) % all.length],
    next: all[(index + 1) % all.length],
  };
}

export function getSymbolArticles(symbol: SymbolEntry): Article[] {
  return getArticlesBySymbol(symbol.slug);
}

export interface ShopTileData {
  slug: string;
  name: string;
  price: number;
  /** A small line above the name: on the index, the symbol the piece carries. */
  label?: string;
  /** The piece already has a captioned tile beside this one: keep the caption for screen readers only. */
  repeat?: boolean;
  image: { src: string; alt: string; width: number; height: number };
}

/**
 * Photographs of pieces for the empty cells at the end of each tradition's grid on the
 * index: the pieces carrying that tradition's symbols, each piece used once on the page.
 * The worn photograph is preferred; the packshot stands in when there is none.
 */
export function getShopTiles(groups: TraditionGroup[], perGroup: (group: TraditionGroup) => number): Map<string, ShopTileData[]> {
  const used = new Set<string>();
  const out = new Map<string, ShopTileData[]>();
  for (const group of groups) {
    const wanted = perGroup(group);
    const tiles: ShopTileData[] = [];
    for (const symbol of group.symbols) {
      for (const product of getProductsBySymbol(symbol.slug)) {
        if (tiles.length >= wanted) break;
        if (used.has(product.slug)) continue;
        const summary = toSummary(product);
        const image = summary.hoverImage ?? summary.image;
        if (!image) continue;
        used.add(product.slug);
        tiles.push({ slug: product.slug, name: product.name, price: product.price, label: symbol.name, image });
      }
    }
    out.set(group.anchor, tiles);
  }
  return out;
}

/**
 * Photographs for the gallery under an entry's plate: the worn photograph of each piece
 * that carries the symbol, then their dark macro shots, until `count` are found.
 */
export function getSymbolGallery(symbol: SymbolEntry, count: number): ShopTileData[] {
  const products = getProductsBySymbol(symbol.slug);
  const out: ShopTileData[] = [];
  for (const kind of ["scene", "detail"] as const) {
    for (const product of products) {
      if (out.length >= count) return out;
      const image = getProductImage(product, kind);
      if (!image) continue;
      const repeat = out.some((tile) => tile.slug === product.slug);
      out.push({ slug: product.slug, name: product.name, price: product.price, image, repeat });
    }
  }
  return out;
}
