import { symbolIcons, type SymbolIconName } from "@/components/icons/symbols";
import { getProductImage } from "@/lib/catalog";
import { isPublicFile } from "@/lib/public-files";
import type { Collection, EditorialImage, Product, ProductImage, ProductImageKind } from "@/lib/types";

/**
 * Server-only helpers for the collection pages: the photographs a collection shows and
 * the mark it carries. Imported by Server Components only (it reads the file system).
 *
 * Interim photography. The collection covers and banners are still being shot. Until a
 * collection's own file is in /public, its pages borrow photographs of its own pieces —
 * the worn shot of its lead piece for the cover, the dark macros of its first pieces for the
 * banner — so the store is never a wall of empty panels. The moment the real file lands it is used instead
 * (checked on every render in development; at build time in production). If neither exists,
 * the image box shows its own backdrop, which every layout here is designed to stand on.
 */

/** True when a site path such as `/images/collections/tao-cover.webp` exists under /public. */
const published = isPublicFile;

/** The first published photograph among the pieces, trying each kind in order per piece. */
function productShot(products: readonly Product[], kinds: readonly ProductImageKind[]): ProductImage | undefined {
  for (const product of products) {
    for (const kind of kinds) {
      const image = getProductImage(product, kind);
      if (image && published(image.src)) return image;
    }
  }
  return undefined;
}

function toEditorial(image: ProductImage): EditorialImage {
  return { src: image.src, alt: image.alt, width: image.width, height: image.height };
}

/** The 4:5 cover: the collection's own, else the worn photograph of its lead piece. */
export function coverImage(collection: Collection, products: readonly Product[]): EditorialImage {
  if (published(collection.cover.src)) return collection.cover;
  const shot = productShot(products, ["scene", "main"]);
  return shot ? toEditorial(shot) : collection.cover;
}

/** The photographs behind the banner, and whether they are borrowed from the pieces. */
export interface BannerArt {
  /** One wide photograph, or (borrowed) up to three of the pieces' macros, lead piece first. */
  images: EditorialImage[];
  borrowed: boolean;
}

/** The banner: the collection's own wide photograph, else the dark macros of its first three pieces. */
export function bannerArt(collection: Collection, products: readonly Product[]): BannerArt {
  if (published(collection.banner.src)) return { images: [collection.banner], borrowed: false };
  const macros: EditorialImage[] = [];
  for (const product of products) {
    const image = getProductImage(product, "detail");
    if (image && published(image.src)) macros.push(toEditorial(image));
    if (macros.length === 3) break;
  }
  if (macros.length > 0) return { images: macros, borrowed: true };
  const shot = productShot(products, ["scene", "main"]);
  return { images: [shot ? toEditorial(shot) : collection.banner], borrowed: Boolean(shot) };
}

/**
 * The macro for the feature tile beside the grid: the first piece's detail shot that the
 * banner is not already showing.
 */
export function featureImage(
  products: readonly Product[],
  avoid: readonly string[] = [],
): { image: EditorialImage; product: Product } | undefined {
  for (const product of products) {
    const image = getProductImage(product, "detail");
    if (image && !avoid.includes(image.src) && published(image.src)) return { image: toEditorial(image), product };
  }
  return undefined;
}

/** A collection's `icon` is typed as a string in the data; narrow it to a drawn symbol. */
export function iconName(name: string): SymbolIconName | undefined {
  return Object.hasOwn(symbolIcons, name) ? (name as SymbolIconName) : undefined;
}
