/**
 * Slim taxonomy links for search — collections, intentions, symbols and product categories.
 *
 * Server-only in practice: this reads the catalog, so import it from Server Components
 * (SearchButton, the /search page) and pass the result to the client as props.
 */

import { getCategories, getCollections, getIntentions, getSymbols } from "@/lib/catalog";
import type { SymbolSlug } from "@/lib/types";
import type { SearchLink } from "./search-logic";

/** The six symbols offered before anything is typed — one from each tradition in the glossary. */
const FEATURED_SYMBOLS: readonly SymbolSlug[] = ["taiji", "lotus", "dzi", "pixiu", "ping-an-kou", "jade"];

export function getSearchLinks(): SearchLink[] {
  const collections = getCollections().map(
    (collection): SearchLink => ({
      kind: "collection",
      slug: collection.slug,
      name: collection.name,
      href: `/collections/${collection.slug}`,
      number: collection.number,
      terms: [collection.tagline, ...collection.motifs].join(" "),
    }),
  );

  const intentions = getIntentions().map(
    (intention): SearchLink => ({
      kind: "intention",
      slug: intention.slug,
      name: intention.name,
      href: `/intentions/${intention.slug}`,
      featured: true,
    }),
  );

  const symbols = getSymbols().map(
    (symbol): SearchLink => ({
      kind: "symbol",
      slug: symbol.slug,
      name: symbol.name,
      href: `/symbols/${symbol.slug}`,
      romanized: symbol.nativeName?.romanized,
      terms: [symbol.nativeName?.gloss ?? "", symbol.tradition, ...symbol.keywords].join(" "),
      featured: FEATURED_SYMBOLS.includes(symbol.slug) || undefined,
    }),
  );

  const categories = getCategories().map(
    (category): SearchLink => ({
      kind: "category",
      slug: category.slug,
      name: category.name,
      href: `/shop/${category.slug}`,
      terms: category.singular,
    }),
  );

  return [...collections, ...intentions, ...symbols, ...categories];
}
