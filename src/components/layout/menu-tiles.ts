/**
 * The small photographs in the desktop menus. Server-only: it asks the file system which
 * photographs exist (see src/lib/public-files.ts), so the header never requests a file that
 * is not there — a collection cover that has not been shot yet is stood in for by a
 * photograph of one of the collection's own pieces, as the collection pages do.
 */

import { coverImage } from "@/components/collection/collection-art";
import {
  getArticles,
  getCategory,
  getCollection,
  getProductImage,
  getProductsByCategory,
  getProductsByCollection,
} from "@/lib/catalog";
import { isPublicFile } from "@/lib/public-files";
import type { CategorySlug, CollectionSlug, EditorialImage, Product } from "@/lib/types";

export interface MenuTile {
  href: string;
  /** Small label above the name, e.g. "Collection 01". */
  kicker: string;
  name: string;
  image: EditorialImage;
}

function collectionTile(slug: CollectionSlug): MenuTile | null {
  const collection = getCollection(slug);
  if (!collection) return null;
  const image = coverImage(collection, getProductsByCollection(collection.slug));
  // No cover and no photograph of its pieces yet: leave the tile out rather than request a missing file.
  if (!isPublicFile(image.src)) return null;
  return {
    href: `/collections/${collection.slug}`,
    kicker: `Collection ${collection.number}`,
    name: collection.name,
    image,
  };
}

/** The first piece's worn photograph that exists, else its packshot. */
function pieceImage(products: readonly Product[]): EditorialImage | undefined {
  for (const kind of ["scene", "main"] as const) {
    for (const product of products) {
      const image = getProductImage(product, kind);
      if (image && isPublicFile(image.src)) return { src: image.src, alt: image.alt, width: image.width, height: image.height };
    }
  }
  return undefined;
}

function categoryTile(slug: CategorySlug): MenuTile | null {
  const category = getCategory(slug);
  if (!category) return null;
  const image = pieceImage(getProductsByCategory(category.slug));
  if (!image) return null;
  return { href: `/shop/${category.slug}`, kicker: "Shop by product", name: category.name, image };
}

const present = (tiles: Array<MenuTile | null>) => tiles.filter((tile): tile is MenuTile => tile !== null);

/** The newest journal stories about symbols, for the Symbols menu. */
function journalTiles(limit: number): MenuTile[] {
  return getArticles()
    .filter((article) => isPublicFile(article.cover.src))
    .slice(0, limit)
    .map((article) => ({ href: `/journal/${article.slug}`, kicker: `Journal · ${article.topic}`, name: article.title, image: article.cover }));
}

export function getMenuTiles(): { shop: MenuTile[]; collections: MenuTile[]; symbols: MenuTile[] } {
  return {
    shop: present([collectionTile("tao"), categoryTile("gift-sets")]),
    collections: present([collectionTile("himalayan"), collectionTile("sacred-lotus")]),
    symbols: journalTiles(2),
  };
}
