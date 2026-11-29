import { isPublicFile } from "@/lib/public-files";
import type { EditorialImage } from "@/lib/types";

/**
 * Art direction for the home page while photography is still arriving.
 *
 * Every image slot on the page names a short list of candidates, best first: usually the
 * editorial photograph meant for it, then a product photograph that does the same job. The
 * first candidate whose file is actually in /public is used, so a slot never shows an empty
 * sand panel while a good product photograph is available, and switches to the editorial
 * image on its own the moment that file lands.
 *
 * A picker also remembers what it has handed out, so one photograph is not repeated in two
 * modules of the same page when an unused alternative exists.
 *
 * Server-only (it reads the file system); the check is a cheap synchronous stat, which keeps
 * the page fully static under Cache Components.
 */

/** Is the file behind this image present in /public? */
export function isPublished(image: { src: string }): boolean {
  return isPublicFile(image.src);
}

export interface ImagePicker {
  /**
   * The first candidate that exists and has not been used yet; failing that, the first one
   * that exists; failing that, the first candidate (its box then shows the sand backdrop).
   */
  pick(candidates: ReadonlyArray<EditorialImage | undefined>): EditorialImage | undefined;
}

export function createImagePicker(): ImagePicker {
  const used = new Set<string>();
  return {
    pick(candidates) {
      const list = candidates.filter((c): c is EditorialImage => Boolean(c));
      const published = list.filter(isPublished);
      const choice = published.find((c) => !used.has(c.src)) ?? published[0] ?? list[0];
      if (choice) used.add(choice.src);
      return choice;
    },
  };
}
