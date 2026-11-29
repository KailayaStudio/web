"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { cartLineId } from "@/lib/format";
import type { CartLine, ProductSummary } from "@/lib/types";
import {
  clampQuantity,
  getServerLines,
  getStoredLines,
  isValidSelection,
  keepValidLines,
  subscribeToBag,
  writeLines,
} from "./store";

/** A bag line joined to its product, as the interface renders it. */
export type CartLineView = CartLine & { product: ProductSummary; lineTotal: number };

export interface CartContextValue {
  /** Newest first. Empty until `hydrated`. */
  lines: CartLineView[];
  /** Total number of pieces (the sum of quantities). */
  count: number;
  /** Whole US dollars. */
  subtotal: number;
  /** False on the server and during hydration; true once the browser's bag is in use. */
  hydrated: boolean;
  isOpen: boolean;
  open(): void;
  close(): void;
  /** Adds the piece, opens the bag drawer and announces it. */
  add(slug: string, options?: Record<string, string>, quantity?: number): void;
  setQuantity(lineId: string, quantity: number): void;
  remove(lineId: string): void;
  clear(): void;
}

/** Where a spoken status belongs: the page at large, or inside the open drawer. */
type AnnouncementScope = "page" | "drawer";

interface Announcement {
  id: number;
  text: string;
  scope: AnnouncementScope;
}

interface BagInternals {
  /** DOM id of the drawer dialog, for `aria-controls` on its triggers. */
  drawerId: string;
  announcement: Announcement | null;
}

const ProductsContext = createContext<ProductSummary[] | null>(null);
const CartContext = createContext<CartContextValue | null>(null);
const InternalsContext = createContext<BagInternals | null>(null);

const subscribeNever = () => () => {};
const onClient = () => true;
const onServer = () => false;

export function CartProvider({ products, children }: { products: ProductSummary[]; children: ReactNode }) {
  const bySlug = useMemo(() => new Map(products.map((product) => [product.slug, product])), [products]);

  // The server snapshot (an empty bag) is used for the prerender and for hydration;
  // React then re-renders with what is in localStorage. `hydrated` flips in that same pass.
  const stored = useSyncExternalStore(subscribeToBag, getStoredLines, getServerLines);
  const hydrated = useSyncExternalStore(subscribeNever, onClient, onServer);

  const [isOpen, setIsOpen] = useState(false);
  const [announcement, setAnnouncement] = useState<Announcement | null>(null);
  const drawerId = useId();

  const lines = useMemo<CartLineView[]>(
    () =>
      keepValidLines(stored, bySlug).map((line) => {
        const product = bySlug.get(line.slug) as ProductSummary;
        return { ...line, product, lineTotal: product.price * line.quantity };
      }),
    [stored, bySlug],
  );
  const count = useMemo(() => lines.reduce((sum, line) => sum + line.quantity, 0), [lines]);
  const subtotal = useMemo(() => lines.reduce((sum, line) => sum + line.lineTotal, 0), [lines]);

  const announce = useCallback((text: string, scope: AnnouncementScope) => {
    // A new id re-mounts the message node, so the same sentence is spoken again when it recurs.
    setAnnouncement((previous) => ({ id: (previous?.id ?? 0) + 1, text, scope }));
  }, []);

  // Do not leave a stale status in the document for someone browsing by virtual cursor.
  useEffect(() => {
    if (announcement === null) return;
    const timer = window.setTimeout(() => setAnnouncement(null), 6000);
    return () => window.clearTimeout(timer);
  }, [announcement]);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const add = useCallback(
    (slug: string, options: Record<string, string> = {}, quantity = 1) => {
      const product = bySlug.get(slug);
      if (product === undefined || !isValidSelection(product, options)) {
        if (process.env.NODE_ENV !== "production") {
          console.warn(`[bag] Ignored add("${slug}") — unknown product or incomplete options.`, options);
        }
        return;
      }
      const selected = Object.fromEntries(product.options.map((option) => [option.name, options[option.name]]));
      const id = cartLineId(slug, selected);
      const current = keepValidLines(getStoredLines(), bySlug);
      const next = current.some((line) => line.id === id)
        ? current.map((line) =>
            line.id === id ? { ...line, quantity: clampQuantity(line.quantity + clampQuantity(quantity)) } : line,
          )
        : [{ id, slug, options: selected, quantity: clampQuantity(quantity) }, ...current];
      writeLines(next);
      setIsOpen(true);
      announce(`${product.name} added to your bag`, "page");
    },
    [bySlug, announce],
  );

  const setQuantity = useCallback(
    (lineId: string, quantity: number) => {
      const current = keepValidLines(getStoredLines(), bySlug);
      writeLines(
        current.map((line) => (line.id === lineId ? { ...line, quantity: clampQuantity(quantity) } : line)),
      );
    },
    [bySlug],
  );

  const remove = useCallback(
    (lineId: string) => {
      const current = keepValidLines(getStoredLines(), bySlug);
      const removed = current.find((line) => line.id === lineId);
      if (removed === undefined) return;
      writeLines(current.filter((line) => line.id !== lineId));
      const name = bySlug.get(removed.slug)?.name ?? "Piece";
      announce(`${name} removed from your bag`, isOpen ? "drawer" : "page");
    },
    [bySlug, announce, isOpen],
  );

  const clear = useCallback(() => writeLines([]), []);

  const cart = useMemo<CartContextValue>(
    () => ({ lines, count, subtotal, hydrated, isOpen, open, close, add, setQuantity, remove, clear }),
    [lines, count, subtotal, hydrated, isOpen, open, close, add, setQuantity, remove, clear],
  );
  const internals = useMemo<BagInternals>(() => ({ drawerId, announcement }), [drawerId, announcement]);

  return (
    <ProductsContext.Provider value={products}>
      <CartContext.Provider value={cart}>
        <InternalsContext.Provider value={internals}>
          {children}
          <BagAnnouncer scope="page" />
        </InternalsContext.Provider>
      </CartContext.Provider>
    </ProductsContext.Provider>
  );
}

/** The bag: lines, totals, the drawer's open state and the actions that change them. */
export function useCart(): CartContextValue {
  const cart = useContext(CartContext);
  if (cart === null) throw new Error("useCart() must be used inside <CartProvider>.");
  return cart;
}

/** The whole catalog as summaries, for client features such as search. */
export function useProducts(): ProductSummary[] {
  const products = useContext(ProductsContext);
  if (products === null) throw new Error("useProducts() must be used inside <CartProvider>.");
  return products;
}

/** Internal to src/components/cart: the id that links bag triggers to the drawer. */
export function useBagDrawerId(): string {
  const internals = useContext(InternalsContext);
  if (internals === null) throw new Error("useBagDrawerId() must be used inside <CartProvider>.");
  return internals.drawerId;
}

/**
 * Internal to src/components/cart: a visually hidden live region. The provider mounts one for
 * the page; the drawer mounts its own, because a modal dialog hides everything outside it from
 * assistive technology while it is open.
 */
export function BagAnnouncer({ scope }: { scope: AnnouncementScope }) {
  const announcement = useContext(InternalsContext)?.announcement ?? null;
  return (
    <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
      {announcement !== null && announcement.scope === scope ? (
        <span key={announcement.id}>{announcement.text}</span>
      ) : null}
    </div>
  );
}
