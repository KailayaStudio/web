import { existsSync } from "node:fs";
import { join } from "node:path";

/**
 * Photography is still arriving, so several pages ask whether an image file is in /public
 * before choosing it (and borrow a product photograph while it is not). This is the one
 * place that asks.
 *
 * Server-only. Pages call it while they render, which in production happens once, at build
 * time: a file added later is picked up by the next build. A synchronous stat keeps every
 * page fully static under Cache Components.
 *
 * `turbopackIgnore` stops the bundler from treating `process.cwd()` as a dependency, which
 * would otherwise make it trace the whole project into every server bundle.
 */
const PUBLIC_DIR = join(/* turbopackIgnore: true */ process.cwd(), "public");

/** Is a site path such as `/images/collections/tao-cover.webp` a real file under /public? */
export function isPublicFile(src: string): boolean {
  if (!src.startsWith("/")) return false;
  try {
    const path = decodeURIComponent(src.split(/[?#]/, 1)[0]);
    return existsSync(join(/* turbopackIgnore: true */ PUBLIC_DIR, path));
  } catch {
    return false;
  }
}
