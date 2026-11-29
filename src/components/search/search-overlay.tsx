"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { useProducts } from "@/components/cart/cart-provider";
import { IconArrowRight, IconSearch } from "@/components/icons/ui";
import { Picture } from "@/components/ui/picture";
import { cx, formatPrice } from "@/lib/format";
import type { ProductSummary } from "@/lib/types";
import { SEARCH_PLACEHOLDER, createSearchIndex, search, searchHref, type SearchLink } from "./search-logic";
import { SearchLinkGroups, SearchSuggestions } from "./search-parts";

/** How many pieces the overlay lists before handing over to the results page. */
const MAX_PRODUCTS = 6;
/** How many links of each kind the overlay lists. */
const MAX_LINKS_PER_GROUP = 4;
/** The panel's leave transition, in ms. Keep in step with the `duration-*` classes below. */
const LEAVE_MS = 320;

type Phase = "closed" | "open" | "closing";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * The header's search control: a magnifier button and the panel it opens.
 *
 * The panel is a modal dialog rendered into <body> (the header may be sticky or transformed),
 * mounted only while it is in use — so its links are never prefetched, and every opening
 * starts from an empty field.
 */
export function SearchOverlay({ links, className }: { links: SearchLink[]; className?: string }) {
  const [phase, setPhase] = useState<Phase>("closed");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const leaveTimer = useRef<number | undefined>(undefined);
  const isOpen = phase === "open";

  const open = () => {
    window.clearTimeout(leaveTimer.current);
    setPhase("open");
  };

  /** `returnFocus` is false when the panel closes because a link in it was followed. */
  const close = useCallback((returnFocus = true) => {
    window.clearTimeout(leaveTimer.current);
    setPhase((current) => (current === "open" ? "closing" : current));
    leaveTimer.current = window.setTimeout(() => setPhase("closed"), LEAVE_MS);
    if (returnFocus) triggerRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => () => window.clearTimeout(leaveTimer.current), []);

  // While open: the page behind does not scroll, and Back/Forward closes the panel.
  useLayoutEffect(() => {
    if (!isOpen) return;

    // Same lock as the bag drawer: on the root element, with the scrollbar's width paid back.
    const root = document.documentElement;
    const previous = { overflow: root.style.overflow, paddingRight: root.style.paddingRight };
    const scrollbar = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    if (scrollbar > 0) root.style.paddingRight = `${scrollbar}px`;

    const onPopState = () => close(false);
    window.addEventListener("popstate", onPopState);

    return () => {
      root.style.overflow = previous.overflow;
      root.style.paddingRight = previous.paddingRight;
      window.removeEventListener("popstate", onPopState);
    };
  }, [isOpen, close]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={open}
        aria-label="Search"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className={cx(
          "inline-flex size-11 items-center justify-center transition-opacity duration-300 ease-soft hover:opacity-60",
          className,
        )}
      >
        <IconSearch />
      </button>
      {phase !== "closed"
        ? createPortal(<SearchPanel links={links} leaving={phase === "closing"} onClose={close} />, document.body)
        : null}
    </>
  );
}

function SearchPanel({
  links,
  leaving,
  onClose,
}: {
  links: SearchLink[];
  leaving: boolean;
  onClose: (returnFocus?: boolean) => void;
}) {
  const products = useProducts();
  const router = useRouter();
  const baseId = useId();
  const inputId = `${baseId}-input`;
  const listId = `${baseId}-list`;
  const titleId = `${baseId}-title`;

  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  /** Index of the piece highlighted with the arrow keys; -1 while the cursor is just in the field. */
  const [active, setActive] = useState(-1);

  const index = useMemo(() => createSearchIndex(products, links), [products, links]);
  const result = useMemo(() => search(index, query), [index, query]);
  const shown = result.products.slice(0, MAX_PRODUCTS);
  const total = result.products.length;
  const nothingFound = result.hasQuery && total === 0 && result.links.length === 0;

  // Rows run down the first column, then down the second — the order the arrow keys follow.
  const rowsPerColumn = Math.ceil(shown.length / 2);

  useLayoutEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (active < 0) return;
    document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, listId]);

  const followed = () => onClose(false);

  const go = (href: string) => {
    onClose(false);
    router.push(href);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const piece = active >= 0 ? shown[active] : undefined;
    if (piece) go(`/products/${piece.slug}`);
    else if (result.hasQuery) go(searchHref(query));
  };

  const onInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (shown.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((current) => Math.min(current + 1, shown.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((current) => Math.max(current - 1, -1));
    }
  };

  // Escape closes; Tab stays inside the dialog. Listening on the document covers the moment
  // after a click on bare paper, when focus has dropped to <body>.
  useEffect(() => {
    if (leaving) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const root = rootRef.current;
      if (!root) return;
      const stops = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (stops.length === 0) return;
      const first = stops[0];
      const last = stops[stops.length - 1];
      const current = document.activeElement;
      const outside = !root.contains(current);
      if (event.shiftKey && (current === first || outside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (current === last || outside)) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [leaving, onClose]);

  let status = "";
  if (result.hasQuery) {
    if (total === 0) status = `No pieces found for ${result.query}.`;
    else if (total === 1) status = `1 piece found for ${result.query}.`;
    else status = `${total} pieces found for ${result.query}. Use the arrow keys to move through the first ${shown.length}.`;
  }

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[90] text-ink"
      data-leaving={leaving || undefined}
      inert={leaving}
    >
      {/* Scrim: the only place a translucent layer is allowed — it dims the page, nothing more. */}
      <div
        aria-hidden="true"
        onClick={() => onClose()}
        className={cx(
          "absolute inset-0 touch-none bg-ink/40 transition-opacity duration-500 ease-soft starting:opacity-0",
          leaving && "opacity-0 duration-300",
        )}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cx(
          "relative flex h-dvh flex-col border-b border-line-strong bg-paper sm:h-auto sm:max-h-dvh",
          "transition-transform duration-500 ease-soft starting:-translate-y-full",
          leaving && "-translate-y-full duration-300",
        )}
      >
        <div className="shell shrink-0">
          <div className="flex h-(--header-h-compact) items-center justify-between">
            <h2 id={titleId} className="eyebrow text-gold-600">
              Search
            </h2>
            <button
              type="button"
              onClick={() => onClose()}
              aria-label="Close search"
              className="eyebrow -mr-2 inline-flex min-h-11 items-center px-2 text-ink transition-opacity duration-300 ease-soft hover:opacity-60"
            >
              Close
            </button>
          </div>

          <form
            role="search"
            onSubmit={onSubmit}
            className="flex items-center gap-3 border-b border-line-strong transition-colors duration-300 ease-soft focus-within:border-ink"
          >
            <IconSearch className="size-5 shrink-0 text-ink-soft" />
            <label htmlFor={inputId} className="sr-only">
              Search the catalogue
            </label>
            <input
              ref={inputRef}
              id={inputId}
              type="text"
              name="q"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(-1);
              }}
              onKeyDown={onInputKeyDown}
              placeholder={SEARCH_PLACEHOLDER}
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={shown.length > 0}
              aria-controls={shown.length > 0 ? listId : undefined}
              aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="search"
              className={cx(
                "block h-14 min-w-0 flex-1 border-0 bg-transparent sm:h-16",
                "text-[1.125rem] leading-tight text-ink sm:text-[1.375rem]",
                "placeholder:text-ink-mute placeholder:opacity-100 focus:outline-none focus-visible:outline-none",
              )}
            />
          </form>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="shell pt-6 pb-8 sm:pt-8 lg:pb-10">
            <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
              {status}
            </p>

            {!result.hasQuery ? (
              <SearchSuggestions links={links} variant="brief" as="h3" onNavigate={followed} />
            ) : nothingFound ? (
              <>
                <p className="max-w-[52ch] text-ink">
                  Nothing in the catalogue answers to <q>{result.query}</q>. Try a stone, a symbol or an intention.
                </p>
                <SearchSuggestions links={links} variant="brief" as="h3" onNavigate={followed} className="mt-8" />
              </>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-x-12 gap-y-8 lg:grid-cols-12">
                  <section className="min-w-0 lg:col-span-8" aria-labelledby={`${baseId}-pieces`}>
                    <h3
                      id={`${baseId}-pieces`}
                      className="eyebrow-sm flex items-baseline justify-between border-b border-line pb-3 text-ink-soft"
                    >
                      <span>Pieces</span>
                      <span className="figures" aria-hidden="true">
                        {total === 0 ? "None by this name" : total > shown.length ? `${shown.length} of ${total}` : total}
                      </span>
                    </h3>
                    {shown.length > 0 ? (
                      <ul
                        id={listId}
                        role="listbox"
                        aria-labelledby={`${baseId}-pieces`}
                        className="grid grid-cols-1 gap-x-12 lg:grid-flow-col lg:grid-cols-2"
                        style={{ gridTemplateRows: `repeat(${rowsPerColumn}, auto)` }}
                      >
                        {shown.map((product, position) => (
                          <li key={product.slug} role="presentation" className="min-w-0 border-b border-line">
                            <ProductRow
                              id={`${listId}-${position}`}
                              product={product}
                              active={position === active}
                              onNavigate={followed}
                            />
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="body-sm mt-4 max-w-[46ch] text-ink-soft">
                        No piece carries <q>{result.query}</q> in its name or materials. The pages listed here may
                        be what you are looking for.
                      </p>
                    )}
                  </section>

                  <SearchLinkGroups
                    links={result.links}
                    limit={MAX_LINKS_PER_GROUP}
                    layout="stack"
                    as="h3"
                    onNavigate={followed}
                    className="lg:col-span-3 lg:col-start-10"
                  />
                </div>

                {total > 0 ? (
                  <p className="mt-6 lg:mt-8">
                    <Link href={searchHref(query)} onNavigate={followed} className="link-line">
                      {total === 1 ? "View the result" : `View all ${total} results`}
                      <IconArrowRight className="size-3.5 self-center" />
                    </Link>
                  </p>
                ) : null}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/** One piece in the overlay: small photograph on sand, name, material line, price. */
function ProductRow({
  id,
  product,
  active,
  onNavigate,
}: {
  id: string;
  product: ProductSummary;
  active: boolean;
  onNavigate: () => void;
}) {
  return (
    <Link
      id={id}
      href={`/products/${product.slug}`}
      role="option"
      aria-selected={active}
      onNavigate={onNavigate}
      className={cx(
        "group -mx-3 flex items-center gap-4 px-3 py-2.5 transition-colors duration-300 ease-soft",
        active ? "bg-sand/60" : "hover:bg-sand/40",
      )}
    >
      <Picture image={product.image} alt="" sizes="48px" fade={false} className="w-12 shrink-0" />
      <span className="min-w-0 flex-1">
        <span className="title-sans block text-balance">{product.name}</span>
        <span className="body-sm mt-0.5 block truncate text-ink-soft">{product.subtitle}</span>
      </span>
      <span className="figures shrink-0 text-[0.9375rem] font-semibold text-ink">{formatPrice(product.price)}</span>
    </Link>
  );
}
