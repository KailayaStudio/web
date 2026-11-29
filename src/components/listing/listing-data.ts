/**
 * Catalog reads for the shop listings. Server-only in practice: it imports the catalog,
 * so call it from the route files and pass the plain results down to client components.
 */

import { getCategories, getCollections, getIntentions, getProductImage, toSummary } from "@/lib/catalog";
import type { Category, Product, ProductImage, ProductSummary } from "@/lib/types";
import { PRICE_GROUP, type FacetGroup } from "./listing-logic";

/**
 * The "Featured" order of a listing: the pieces the house features first, then the rest,
 * each run in catalogue order.
 */
export function toListing(products: Product[]): ProductSummary[] {
  return [...products.filter((p) => p.featured), ...products.filter((p) => !p.featured)].map(toSummary);
}

/** The filter groups of a listing. `withType` adds the product-type group (the /shop page only). */
export function getFacetGroups({ withType }: { withType: boolean }): FacetGroup[] {
  const groups: FacetGroup[] = [
    {
      key: "intention",
      label: "Intention",
      options: getIntentions().map((intention) => ({ value: intention.slug, label: intention.name })),
    },
    {
      key: "collection",
      label: "Collection",
      options: getCollections().map((collection) => ({
        value: collection.slug,
        label: collection.name,
        mark: collection.number,
      })),
    },
    PRICE_GROUP,
  ];
  if (withType) {
    groups.push({
      key: "type",
      label: "Type",
      options: getCategories().map((category) => ({ value: category.slug, label: category.name })),
    });
  }
  return groups;
}

export interface CategoryChipData {
  /** A product type, or "all" for the every-piece chip that leads the row. */
  slug: Category["slug"] | "all";
  name: string;
  href: string;
  count: number;
  /**
   * The close-up of one of its pieces (a featured one where there is one). At chip size a
   * packshot is mostly empty plaster, or bare chain; the macro is all object.
   */
  image?: ProductImage;
}

/**
 * The type selector shared by /shop and every /shop/[category] page: "All pieces" first, then
 * one entry per product type in navigation order, each with a photograph from its own shelf.
 * Pass the WHOLE catalog, so the counts are the same on every page.
 */
export function getCategoryChips(products: Product[]): CategoryChipData[] {
  const all: CategoryChipData = { slug: "all", name: "All pieces", href: "/shop", count: products.length };
  return [all, ...getCategories().map((category) => {
    const shelf = products.filter((p) => p.category === category.slug);
    const lead = shelf.find((p) => p.featured) ?? shelf[0];
    return {
      slug: category.slug,
      name: category.name,
      href: `/shop/${category.slug}`,
      count: shelf.length,
      image: lead ? (getProductImage(lead, "detail") ?? toSummary(lead).image) : undefined,
    };
  })];
}

/** The pieces a collection banner shows worn: its first two in the featured order. */
export function getFeaturePieces(products: Product[], limit = 2): ProductSummary[] {
  return toListing(products)
    .filter((piece) => piece.hoverImage)
    .slice(0, limit);
}
