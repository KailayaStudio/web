/**
 * Which photograph a frame shows. SERVER ONLY (it reads the file system).
 *
 * The editorial photographs for the story page are still being made. Rather than leave every
 * frame as an empty plate until they arrive, each frame lists the photograph it is meant to
 * show first, then a catalog photograph that tells the same story (a product of that symbol or
 * collection). The first file that is actually in /public wins — checked while the page is
 * prerendered, so the static HTML only ever points at files that exist, and the editorial
 * photograph takes over by itself on the first build after its file lands.
 *
 * If nothing in the list exists, the first candidate is kept: its frame shows the backdrop and
 * symbol mark (see <FramedPicture>), and the alt text still describes the intended picture.
 */

import { getProductImage } from "@/lib/catalog";
import { isPublicFile } from "@/lib/public-files";
import type { EditorialImage, Product, ProductImageKind } from "@/lib/types";

export interface Frame {
  image: EditorialImage;
  /** A shoppable label over the photograph — set when the frame shows a product. */
  caption?: { label: string; href: string };
}

/** True when the file behind a /public path exists (read during the static render). */
export function isPublished(src: string): boolean {
  return isPublicFile(src);
}

/** The first candidate whose file exists; otherwise the first candidate. */
export function pickFrame(...candidates: Array<Frame | undefined>): Frame {
  const list = candidates.filter((frame): frame is Frame => Boolean(frame));
  return list.find((frame) => isPublished(frame.image.src)) ?? list[0];
}

export function editorialFrame(image: EditorialImage): Frame {
  return { image };
}

/** One of a product's photographs, captioned with the product's name and linked to it. */
export function productFrame(product: Product | undefined, ...kinds: ProductImageKind[]): Frame | undefined {
  if (!product) return undefined;
  for (const kind of kinds) {
    const image = getProductImage(product, kind);
    if (image && isPublished(image.src)) {
      const { src, alt, width, height } = image;
      return { image: { src, alt, width, height }, caption: { label: product.name, href: `/products/${product.slug}` } };
    }
  }
  return undefined;
}
