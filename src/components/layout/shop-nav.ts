/**
 * The three shop axes — by product, by intention, by collection — as slim link lists.
 * Server-only in practice: it reads the catalog, so import it from Server Components and
 * pass the result down as props.
 */

import { symbolIcons, type SymbolIconName } from "@/components/icons/symbols";
import { getCategories, getCollections, getIntentions } from "@/lib/catalog";
import type { ShopNav } from "./nav";

/** The catalog types an icon key as a plain string; an unknown key simply shows no mark. */
export function toSymbolIconName(icon: string): SymbolIconName | undefined {
  return Object.hasOwn(symbolIcons, icon) ? (icon as SymbolIconName) : undefined;
}

export function getShopNav(): ShopNav {
  return {
    categories: getCategories().map((category) => ({
      label: category.name,
      href: `/shop/${category.slug}`,
    })),
    intentions: getIntentions().map((intention) => ({
      label: intention.name,
      href: `/intentions/${intention.slug}`,
      icon: toSymbolIconName(intention.icon),
    })),
    collections: getCollections().map((collection) => ({
      label: collection.name,
      href: `/collections/${collection.slug}`,
      number: collection.number,
      icon: toSymbolIconName(collection.icon),
    })),
  };
}
