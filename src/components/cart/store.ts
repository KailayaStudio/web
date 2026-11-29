import { cartLineId } from "@/lib/format";
import type { CartLine, ProductSummary } from "@/lib/types";

/**
 * The bag, as it is kept in the browser.
 *
 * A tiny external store over `localStorage`, read with `useSyncExternalStore`
 * (see cart-provider.tsx). Nothing here knows about the catalog except the two
 * pure helpers at the bottom, which the provider uses to discard lines that no
 * longer match a real product.
 */

export const BAG_STORAGE_KEY = "kailaya.bag.v1";
export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 10;

/** One stable reference for "nothing in the bag" — the server and hydration snapshot. */
const EMPTY: CartLine[] = [];

let cache: { raw: string | null; lines: CartLine[] } = { raw: null, lines: EMPTY };

/**
 * If `localStorage` cannot be written (private mode, storage disabled, quota),
 * the bag lives here for the length of the visit instead of silently failing.
 */
let memory: string | null | undefined;

const listeners = new Set<() => void>();

export function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return MIN_QUANTITY;
  return Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, Math.round(quantity)));
}

function readRaw(): string | null {
  if (memory !== undefined) return memory;
  try {
    return window.localStorage.getItem(BAG_STORAGE_KEY);
  } catch {
    return null;
  }
}

/** Structural check only: the shape of a line, not whether the product still exists. */
function parse(raw: string | null): CartLine[] {
  if (!raw) return EMPTY;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return EMPTY;
  }
  if (!Array.isArray(data)) return EMPTY;

  const byId = new Map<string, CartLine>();
  for (const entry of data) {
    if (typeof entry !== "object" || entry === null) continue;
    const { slug, options, quantity } = entry as Record<string, unknown>;
    if (typeof slug !== "string" || slug === "") continue;
    if (typeof quantity !== "number" || !Number.isFinite(quantity)) continue;

    const selected: Record<string, string> = {};
    let wellFormed = true;
    if (options !== undefined && options !== null) {
      if (typeof options !== "object" || Array.isArray(options)) continue;
      for (const [name, value] of Object.entries(options)) {
        if (typeof value !== "string") {
          wellFormed = false;
          break;
        }
        selected[name] = value;
      }
    }
    if (!wellFormed) continue;

    const id = cartLineId(slug, selected);
    const existing = byId.get(id);
    byId.set(id, {
      id,
      slug,
      options: selected,
      quantity: clampQuantity((existing?.quantity ?? 0) + quantity),
    });
  }
  return byId.size > 0 ? [...byId.values()] : EMPTY;
}

/** Client snapshot. Referentially stable until the stored string changes. */
export function getStoredLines(): CartLine[] {
  const raw = readRaw();
  if (raw !== cache.raw) cache = { raw, lines: parse(raw) };
  return cache.lines;
}

/** Server and hydration snapshot: always the same empty bag. */
export function getServerLines(): CartLine[] {
  return EMPTY;
}

export function subscribeToBag(onChange: () => void): () => void {
  listeners.add(onChange);
  // `storage` fires in the *other* tabs of this origin; `key === null` means storage was cleared.
  const onStorage = (event: StorageEvent) => {
    if (event.key === BAG_STORAGE_KEY || event.key === null) onChange();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function writeLines(lines: CartLine[]): void {
  const raw = lines.length > 0 ? JSON.stringify(lines) : null;
  try {
    if (raw === null) window.localStorage.removeItem(BAG_STORAGE_KEY);
    else window.localStorage.setItem(BAG_STORAGE_KEY, raw);
    memory = undefined;
  } catch {
    memory = raw;
  }
  listeners.forEach((listener) => listener());
}

/* ------------------------- catalog validation ------------------------- */

/**
 * A selection is valid when it names every option of the product, nothing
 * else, and each value is one the product really offers.
 */
export function isValidSelection(product: ProductSummary, options: Record<string, string>): boolean {
  if (Object.keys(options).length !== product.options.length) return false;
  return product.options.every((option) => {
    const value = options[option.name];
    return typeof value === "string" && option.values.includes(value);
  });
}

/** Drops lines whose product is unknown or whose options no longer fit it. */
export function keepValidLines(lines: CartLine[], bySlug: ReadonlyMap<string, ProductSummary>): CartLine[] {
  return lines.filter((line) => {
    const product = bySlug.get(line.slug);
    return product !== undefined && isValidSelection(product, line.options);
  });
}
