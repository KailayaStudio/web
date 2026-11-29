/**
 * Server-only helpers for the intention pages: the photograph each intention is shown
 * with, its piece count and the symbols its pieces carry. Everything is derived from
 * the catalog; nothing here is content of its own.
 */

import type { SymbolIconName } from "@/components/icons/symbols";
import { getProductImage, getProductsByIntention, getSymbol } from "@/lib/catalog";
import { isPublicFile } from "@/lib/public-files";
import type { EditorialImage, Intention, Product, ProductImage, ProductImageKind, SymbolEntry } from "@/lib/types";

/** The intention's mark. */
export function intentionIcon(intention: Intention): SymbolIconName {
  return intention.icon;
}

/** True when a file under /public is really there (read at render, so at build time in production). */
function publicFileExists(src: string): boolean {
  return isPublicFile(src);
}

export interface ResolvedImage {
  image: EditorialImage;
  /** False when neither the intention's photograph nor a stand-in exists yet: show the backdrop alone. */
  exists: boolean;
}

/**
 * The intention's own 4:5 photograph — or, until that file has been delivered, a
 * photograph of one of its own pieces (the piece named in the planned photograph's
 * description if there is one, else a featured piece, else the first), with that
 * photograph's own alt text. Once `/images/intentions/<slug>.webp` exists it is used
 * automatically, everywhere.
 *
 * `kind` picks which of the piece's photographs stands in: the worn one (`scene`, the
 * default) or the macro (`detail`, falling back to the worn one).
 */
export function intentionImage(
  intention: Intention,
  kind: Exclude<ProductImageKind, "main"> = "scene",
): ResolvedImage {
  if (publicFileExists(intention.image.src)) return { image: intention.image, exists: true };

  const pieces = getProductsByIntention(intention.slug);
  const primary = pieces.filter((piece) => piece.intentions[0] === intention.slug);
  const plannedAlt = intention.image.alt.toLowerCase();
  const ranked: Product[] = [
    ...primary.filter((piece) => plannedAlt.includes(piece.name.toLowerCase())),
    ...primary.filter((piece) => piece.featured),
    ...primary,
    ...pieces,
  ];

  for (const wanted of kind === "detail" ? (["detail", "scene"] as const) : (["scene"] as const)) {
    for (const piece of ranked) {
      const photo = getProductImage(piece, wanted);
      if (photo && publicFileExists(photo.src)) {
        return {
          image: { src: photo.src, alt: photo.alt, width: photo.width, height: photo.height },
          exists: true,
        };
      }
    }
  }
  return { image: intention.image, exists: false };
}

/** A symbol's icon (every glossary entry has its own drawing). */
export function symbolIconFor(symbol: SymbolEntry): SymbolIconName {
  return symbol.icon;
}

/** The first piece of an edit whose close-up (`detail`) photograph exists, with that photograph. */
export function leadDetail(pieces: Product[]): { piece: Product; image: ProductImage } | null {
  for (const piece of pieces) {
    const image = getProductImage(piece, "detail");
    if (image && publicFileExists(image.src)) return { piece, image };
  }
  return null;
}

export function pieceCountLabel(count: number): string {
  return `${count} ${count === 1 ? "piece" : "pieces"}`;
}

/** "Jewelry for protection", "Jewelry for balance & harmony". */
export function intentionTitle(intention: Intention): string {
  return `Jewelry for ${intention.name.toLowerCase()}`;
}

/**
 * The symbols carried most often by the pieces of an edit, most frequent first; ties keep
 * the order in which the symbols first appear in the edit (primary pieces lead).
 */
export function topSymbols(pieces: Product[], limit = 4): Array<{ symbol: SymbolEntry; count: number }> {
  const tally = new Map<string, { count: number; first: number }>();
  let order = 0;
  for (const piece of pieces) {
    for (const slug of piece.symbols) {
      const entry = tally.get(slug);
      if (entry) entry.count += 1;
      else tally.set(slug, { count: 1, first: order++ });
    }
  }
  return [...tally.entries()]
    .sort(([, a], [, b]) => b.count - a.count || a.first - b.first)
    .map(([slug, { count }]) => ({ symbol: getSymbol(slug), count }))
    .filter((entry): entry is { symbol: SymbolEntry; count: number } => Boolean(entry.symbol))
    .slice(0, limit);
}
