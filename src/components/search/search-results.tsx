"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type ReactNode, type Ref } from "react";
import { useProducts } from "@/components/cart/cart-provider";
import { IconSearch } from "@/components/icons/ui";
import { cx } from "@/lib/format";
import {
  SEARCH_PLACEHOLDER,
  cleanQuery,
  createSearchIndex,
  search,
  searchHref,
  type SearchLink,
} from "./search-logic";
import { SearchLinkGroups, SearchSuggestions } from "./search-parts";

/** How long the field rests before the address bar catches up with it, in ms. */
const URL_DELAY = 250;

/**
 * The body of /search: a field bound to `?q=` and whatever the catalogue has for it.
 *
 * Results follow the field at once; the URL follows a moment later, through
 * `history.replaceState` (no server trip, no new history entry). A change of `?q=` that did
 * not come from typing here — the header overlay, Back and Forward — refills the field.
 *
 * `cards` holds every piece's <ProductCard>, rendered on the server and keyed by slug; this
 * component only chooses which to show and in what order. The card reads the catalog, so
 * importing it here would ship the whole catalogue to the browser.
 *
 * Reads the URL with `useSearchParams()`, so it must sit under <Suspense>; the page uses
 * <SearchResultsFallback> there. Both render two cells of the page's twelve-column grid.
 */
export function SearchResults({ links, cards }: { links: SearchLink[]; cards: Record<string, ReactNode> }) {
  const urlQuery = useSearchParams().get("q") ?? "";
  const products = useProducts();
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<number | undefined>(undefined);

  const [draft, setDraft] = useState(urlQuery);
  /** The last `?q=` this component saw, and the last one it wrote itself. */
  const [seen, setSeen] = useState(urlQuery);
  const [written, setWritten] = useState(urlQuery);
  if (urlQuery !== seen) {
    setSeen(urlQuery);
    if (urlQuery !== written) {
      setWritten(urlQuery);
      setDraft(urlQuery);
    }
  }

  const index = useMemo(() => createSearchIndex(products, links), [products, links]);
  const result = useMemo(() => search(index, draft), [index, draft]);
  const count = result.products.length;

  // A pending write must never land on another page's URL (this page stays mounted, hidden,
  // after the visitor moves on).
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const writeUrl = (value: string) => {
    window.clearTimeout(timer.current);
    if (window.location.pathname !== "/search") return;
    const next = cleanQuery(value);
    const current = new URLSearchParams(window.location.search).get("q") ?? "";
    if (next === current) return;
    setWritten(next);
    window.history.replaceState(null, "", searchHref(next));
  };

  const onChange = (value: string) => {
    setDraft(value);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => writeUrl(value), URL_DELAY);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    writeUrl(draft);
    // On a phone, "Search" on the keyboard should put the keyboard away.
    if (window.matchMedia("(pointer: coarse)").matches) inputRef.current?.blur();
  };

  const clear = () => {
    setDraft("");
    writeUrl("");
    inputRef.current?.focus();
  };

  let summary: ReactNode = null;
  if (result.hasQuery && count > 0) {
    summary = (
      <>
        <span className="figures text-ink">{count}</span> {count === 1 ? "result" : "results"} for{" "}
        <q className="text-ink">{result.query}</q>
      </>
    );
  } else if (result.hasQuery) {
    summary = (
      <>
        {result.links.length > 0 ? "No pieces" : "No results"} for <q className="text-ink">{result.query}</q>
      </>
    );
  }

  return (
    <>
      <SearchFieldCell>
        <SearchField
          inputRef={inputRef}
          value={draft}
          onChange={onChange}
          onSubmit={onSubmit}
          onBlur={() => writeUrl(draft)}
          onClear={draft ? clear : undefined}
        />
        <p className={cx(STATUS_LINE, "text-ink-soft")} role="status" aria-live="polite" aria-atomic="true">
          {summary}
        </p>
      </SearchFieldCell>

      <SearchBodyCell>
        {!result.hasQuery ? (
          <>
            <p className="max-w-[60ch] text-ink-soft">
              Look for a piece by its name, its stone or its symbol — or begin from one of these.
            </p>
            <SearchSuggestions links={links} variant="full" className="mt-8 lg:mt-10" />
          </>
        ) : count > 0 ? (
          <>
            <h2 className="sr-only">Pieces</h2>
            {/* The same list as <ProductGrid columns={4}> (src/components/product/product-grid.tsx). */}
            <ul
              role="list"
              className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-6 lg:gap-y-14 xl:grid-cols-4"
            >
              {result.products.map((product) => (
                <li key={product.slug} className="min-w-0">
                  {cards[product.slug]}
                </li>
              ))}
            </ul>
            {result.links.length > 0 ? (
              <section className="mt-20 border-t border-line-strong pt-10 lg:mt-28 lg:pt-14">
                <Aside title={<h2 className="display-md max-w-[12ch]">Also in the catalogue</h2>}>
                  <SearchLinkGroups links={result.links} layout="row" as="h3" />
                </Aside>
              </section>
            ) : null}
          </>
        ) : result.links.length > 0 ? (
          <Aside
            title={
              <p className="prose-serif max-w-[30ch] text-ink">
                No piece carries <q>{result.query}</q> in its name or materials. These pages may be what you are
                looking for.
              </p>
            }
          >
            <SearchLinkGroups links={result.links} layout="row" as="h2" />
          </Aside>
        ) : (
          <>
            <p className="max-w-[60ch] text-ink">
              Nothing in the catalogue answers to <q>{result.query}</q>. Try a stone, a symbol or an intention.
            </p>
            <SearchSuggestions links={links} variant="full" className="mt-8 lg:mt-10" />
          </>
        )}
      </SearchBodyCell>
    </>
  );
}

/**
 * What the static HTML holds in place of <SearchResults>: the same field, at rest, and an
 * empty frame of the same height — so nothing jumps when the real thing takes over.
 */
export function SearchResultsFallback() {
  return (
    <>
      <SearchFieldCell>
        <SearchField value="" readOnly />
        <p className={STATUS_LINE} />
      </SearchFieldCell>
      <SearchBodyCell />
    </>
  );
}

/**
 * The count under the field. On wide screens it hangs below the rule, out of the flow, so the
 * rule itself can sit on the baseline of the page title beside it.
 */
const STATUS_LINE = "body-sm mt-4 min-h-[1.65em] lg:absolute lg:inset-x-0 lg:top-full";

/** Right-hand eight columns of the page header; its bottom edge is the field's rule. */
function SearchFieldCell({ children }: { children: ReactNode }) {
  return (
    <div className="relative mt-8 lg:col-span-8 lg:mt-0 lg:mb-[calc(clamp(2.5rem,5.2vw,4.75rem)*0.19)]">
      {children}
    </div>
  );
}

function SearchBodyCell({ children }: { children?: ReactNode }) {
  return <div className="mt-8 min-h-[55vh] lg:col-span-12 lg:mt-16">{children}</div>;
}

/** A titled band under the results: the title in the left four columns, the content in the rest. */
function Aside({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div className="lg:grid lg:grid-cols-12 lg:gap-x-10">
      <div className="lg:col-span-4">{title}</div>
      <div className="mt-10 lg:col-span-8 lg:mt-0">{children}</div>
    </div>
  );
}

function SearchField({
  value,
  onChange,
  onSubmit,
  onBlur,
  onClear,
  inputRef,
  readOnly = false,
}: {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (event: FormEvent) => void;
  /** Leaving the field settles the URL at once, before a click on a result can navigate away. */
  onBlur?: () => void;
  onClear?: () => void;
  inputRef?: Ref<HTMLInputElement>;
  readOnly?: boolean;
}) {
  const inputId = useId();
  return (
    <form
      role="search"
      action="/search"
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
        value={value}
        readOnly={readOnly}
        onChange={onChange ? (event) => onChange(event.target.value) : undefined}
        onBlur={onBlur}
        placeholder={SEARCH_PLACEHOLDER}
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
      {onClear ? (
        <button
          type="button"
          onClick={onClear}
          className="eyebrow-sm -mr-2 inline-flex min-h-11 shrink-0 items-center px-2 text-ink-soft transition-colors duration-300 ease-soft hover:text-ink"
        >
          Clear
        </button>
      ) : null}
    </form>
  );
}
