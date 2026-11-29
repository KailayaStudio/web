"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { IconChevronDown, IconClose } from "@/components/icons/ui";
import { cx } from "@/lib/format";
import type { ProductSummary } from "@/lib/types";
import { BottomSheet } from "./bottom-sheet";
import { FilterDisclosure } from "./filter-disclosure";
import { IconFilter } from "./icon-filter";
import { ListingGrid } from "./listing-grid";
import {
  DEFAULT_STATE,
  SORT_OPTIONS,
  activeCount,
  applyListing,
  facetCounts,
  pieceCount,
  serializeListing,
  toggleOption,
  type FacetGroup,
  type FacetKey,
  type ListingState,
  type SortKey,
} from "./listing-logic";
import { CheckboxRow, RadioRow, optionGridClass } from "./option-controls";

export interface ListingViewProps {
  /** Every piece on this shelf, in the "Featured" order. */
  products: ProductSummary[];
  /** The filter groups this listing offers, in toolbar order. */
  groups: FacetGroup[];
  /** A full-width banner set after the second row — only while nothing is filtered. */
  feature?: ReactNode;
  state?: ListingState;
  /** Absent in the prerendered fallback, where the controls cannot act yet. */
  onStateChange?: (next: ListingState) => void;
}

type OpenPanel = FacetKey | "sort" | null;

const tokenClass =
  "inline-flex h-11 items-center gap-2 border border-line-strong bg-paper pr-2.5 pl-3 text-[0.8125rem] leading-none lg:h-9 " +
  "transition-colors duration-300 ease-soft hover:border-ink";

/**
 * The working part of a listing: the sticky toolbar (filters, sort, live count), the active
 * filters as removable tokens, and the grid.
 *
 * It renders twice over: once on the server with the default state, as the static HTML and
 * the Suspense fallback (every product link is in the page), and again in the browser under
 * <ListingBrowser>, which reads the state from the URL. Both passes produce the same markup
 * for the default view, so nothing moves when the page comes alive.
 */
export function ListingView({ products, groups, feature, state = DEFAULT_STATE, onStateChange }: ListingViewProps) {
  const [openPanel, setOpenPanel] = useState<OpenPanel>(null);
  const [sheet, setSheet] = useState<"filter" | "sort" | null>(null);
  // Which groups of the phone sheet are open: the first one to begin with.
  const [sheetGroups, setSheetGroups] = useState<FacetKey[]>(() => groups.slice(0, 1).map((group) => group.key));
  const sheetId = useId();
  const [announcement, setAnnouncement] = useState("");
  const toolbarRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => applyListing(products, state), [products, state]);
  const counts = useMemo(
    () => new Map(groups.map((group) => [group.key, facetCounts(products, group, state.selection)])),
    [groups, products, state.selection],
  );
  const active = activeCount(state.selection);
  const total = products.length;
  const countLabel = active > 0 ? `${results.length} of ${pieceCount(total)}` : pieceCount(total);
  const sortLabel = SORT_OPTIONS.find((option) => option.value === state.sort)?.label ?? "Featured";

  const change = (next: ListingState) => {
    if (!onStateChange) return;
    onStateChange(next);
    const shown = applyListing(products, next).length;
    setAnnouncement(shown === 0 ? "No pieces match these filters." : `${pieceCount(shown)} shown.`);
  };
  const toggle = (key: FacetKey, value: string) => change(toggleOption(state, key, value));
  const clearGroup = (key: FacetKey) => {
    const selection = { ...state.selection };
    delete selection[key];
    change({ ...state, selection });
  };
  const clearAll = () => change({ ...state, selection: {} });
  const setSort = (sort: SortKey) => {
    if (sort !== state.sort) change({ ...state, sort });
  };

  const setPanel = useCallback((key: Exclude<OpenPanel, null>, open: boolean) => {
    setOpenPanel((current) => (open ? key : current === key ? null : current));
  }, []);
  const panelHandlers = useMemo(() => {
    const keys: Array<Exclude<OpenPanel, null>> = [...groups.map((group) => group.key), "sort"];
    return new Map(keys.map((key) => [key, (open: boolean) => setPanel(key, open)]));
  }, [groups, setPanel]);

  // The page stays mounted, hidden, when the visitor moves on: come back to it closed.
  useEffect(
    () => () => {
      setOpenPanel(null);
      setSheet(null);
    },
    [],
  );

  // When the grid changes under a shopper who has scrolled into it, bring its top up to the
  // toolbar, so they see the start of the new result rather than the middle of it.
  const stateKey = serializeListing(state, groups);
  const lastKey = useRef(stateKey);
  useEffect(() => {
    if (lastKey.current === stateKey) return;
    lastKey.current = stateKey;
    const bar = toolbarRef.current;
    const grid = resultsRef.current;
    if (!bar || !grid) return;
    const barBottom = bar.getBoundingClientRect().bottom;
    const gridTop = grid.getBoundingClientRect().top;
    if (gridTop < barBottom - 1) window.scrollTo({ top: window.scrollY + gridTop - barBottom });
  }, [stateKey]);

  const tokens = groups.flatMap((group) =>
    (state.selection[group.key] ?? []).map((value) => ({
      group,
      value,
      label: group.options.find((option) => option.value === value)?.label ?? value,
    })),
  );

  /** `single` lays the options out in one column (the phone sheet). */
  const groupOptions = (group: FacetGroup, single = false) => {
    const groupCounts = counts.get(group.key);
    const chosen = state.selection[group.key] ?? [];
    return (
      <div className={single ? "grid grid-cols-1" : optionGridClass(group)}>
        {group.options.map((option) => (
          <CheckboxRow
            key={option.value}
            option={option}
            checked={chosen.includes(option.value)}
            count={groupCounts?.get(option.value) ?? 0}
            onToggle={() => toggle(group.key, option.value)}
          />
        ))}
      </div>
    );
  };

  const sortOptions = (name: string, onPicked: () => void) => (
    <fieldset>
      <legend className="sr-only">Sort by</legend>
      {SORT_OPTIONS.map((option) => (
        <RadioRow
          key={option.value}
          name={name}
          label={option.label}
          checked={state.sort === option.value}
          onSelect={(byPointer) => {
            setSort(option.value);
            if (byPointer) onPicked();
          }}
        />
      ))}
    </fieldset>
  );

  return (
    <>
      <div ref={toolbarRef} className="sticky top-(--header-h) z-30 border-y border-line bg-bone">
        <div className="shell">
          {/* Desktop: the filter groups as disclosures; sort and the count on the right. */}
          <div className="-ml-3.5 hidden h-12 items-stretch lg:flex">
            <p className="eyebrow-sm flex items-center pr-1 pl-3.5 text-ink-soft">Filter by</p>
            {groups.map((group) => {
              const chosen = state.selection[group.key]?.length ?? 0;
              return (
                <FilterDisclosure
                  key={group.key}
                  label={group.label}
                  badge={chosen}
                  open={openPanel === group.key}
                  onOpenChange={panelHandlers.get(group.key)!}
                  panelClassName={group.options.length > 5 ? "w-[30rem]" : "w-[16.5rem]"}
                >
                  <fieldset>
                    <legend className="sr-only">{group.label}</legend>
                    {groupOptions(group)}
                  </fieldset>
                  {chosen > 0 ? (
                    <button
                      type="button"
                      onClick={() => clearGroup(group.key)}
                      className="body-sm mt-2 min-h-9 underline decoration-line-strong underline-offset-4 hover:text-forest-600 hover:decoration-current"
                    >
                      Clear {group.label.toLowerCase()}
                    </button>
                  ) : null}
                </FilterDisclosure>
              );
            })}

            <div className="-mr-3.5 ml-auto flex items-stretch">
              <p className="body-sm figures flex items-center pr-3.5 text-ink-soft">{countLabel}</p>
              <span aria-hidden="true" className="my-3.5 w-px bg-line" />
              <FilterDisclosure
                label={
                  <>
                    Sort by<span className="sr-only">:</span>
                    <span className="ml-1 text-[0.8125rem] font-semibold tracking-normal normal-case">{sortLabel}</span>
                  </>
                }
                open={openPanel === "sort"}
                onOpenChange={panelHandlers.get("sort")!}
                align="right"
                panelClassName="w-[15rem]"
              >
                {sortOptions("sort-desktop", () => setOpenPanel(null))}
              </FilterDisclosure>
            </div>
          </div>

          {/* Phones and tablets: two buttons that open bottom sheets, and the count. */}
          <div className="-mx-(--shell-pad) flex h-12 items-stretch lg:hidden">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setSheet("filter")}
              className="eyebrow flex flex-1 items-center justify-center gap-2 focus-visible:outline-offset-[-4px]"
            >
              <IconFilter className="size-[1.125rem]" />
              Filter
              {active > 0 ? (
                <span className="figures grid h-[1.125rem] min-w-[1.125rem] place-items-center bg-forest-900 px-1 text-[0.625rem] leading-none tracking-normal text-bone">
                  {active}
                </span>
              ) : null}
            </button>
            <span aria-hidden="true" className="my-3 w-px bg-line" />
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setSheet("sort")}
              className="eyebrow flex flex-1 items-center justify-center gap-1.5 focus-visible:outline-offset-[-4px]"
            >
              Sort
              <IconChevronDown className="size-3.5" />
            </button>
            <span aria-hidden="true" className="my-3 w-px bg-line" />
            <p className="body-sm figures flex flex-1 items-center justify-center text-ink-soft">{countLabel}</p>
          </div>
        </div>
      </div>

      <p role="status" className="sr-only">
        {announcement}
      </p>

      {/* The sticky toolbar sits under the header: give focused links room above them so
          the keyboard never lands on a card hidden behind the bar. */}
      <div ref={resultsRef} className="shell pt-4 pb-14 lg:pt-5 lg:pb-20 [&_a]:scroll-mt-16 [&_button]:scroll-mt-16">
        {tokens.length > 0 ? (
          <div className="mb-5 flex flex-wrap items-center gap-2 lg:mb-6">
            <ul aria-label="Active filters" className="contents">
              {tokens.map((token) => (
                <li key={`${token.group.key}:${token.value}`} className="contents">
                  <button
                    type="button"
                    onClick={() => toggle(token.group.key, token.value)}
                    aria-label={`Remove filter: ${token.label}`}
                    className={tokenClass}
                  >
                    {token.label}
                    <IconClose className="size-3.5 text-ink-soft" />
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={clearAll}
              className="body-sm ml-1 min-h-11 px-1 underline decoration-line-strong underline-offset-4 hover:text-forest-600 hover:decoration-current lg:min-h-9"
            >
              Clear all
            </button>
          </div>
        ) : null}

        <h2 className="sr-only">Products</h2>
        {results.length > 0 ? (
          <ListingGrid products={results} feature={active === 0 ? feature : undefined} />
        ) : (
          <div className="bg-sand px-6 py-14 text-center sm:py-20">
            <p className="display-sm">No pieces match these filters.</p>
            <p className="mt-2 text-ink-soft">Remove one, or clear them all to see every piece.</p>
            <button type="button" onClick={clearAll} className="btn btn-outline btn-sm mt-6">
              Clear all filters
            </button>
          </div>
        )}
      </div>

      <BottomSheet
        open={sheet === "filter"}
        onClose={() => setSheet(null)}
        title="Filter"
        footer={
          <div className="flex gap-3">
            <button
              type="button"
              onClick={clearAll}
              disabled={active === 0}
              className="btn btn-outline flex-1 px-4"
            >
              Clear all
            </button>
            <button type="button" onClick={() => setSheet(null)} className="btn btn-primary flex-[1.6] px-4">
              Show {pieceCount(results.length)}
            </button>
          </div>
        }
      >
        {groups.map((group) => {
          const expanded = sheetGroups.includes(group.key);
          const chosen = tokens.filter((token) => token.group.key === group.key).map((token) => token.label);
          const panelId = `${sheetId}-${group.key}`;
          return (
            <div key={group.key} className="border-b border-line last:border-b-0">
              <h3>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() =>
                    setSheetGroups((open) =>
                      open.includes(group.key) ? open.filter((key) => key !== group.key) : [...open, group.key],
                    )
                  }
                  className="flex min-h-14 w-full items-center gap-3 py-2 text-left font-sans focus-visible:outline-offset-[-2px]"
                >
                  <span className="eyebrow shrink-0">{group.label}</span>
                  <span className="body-sm min-w-0 flex-1 truncate text-right text-ink-soft">{chosen.join(", ")}</span>
                  <IconChevronDown
                    className={cx("size-4 shrink-0 transition-transform duration-300 ease-soft", expanded && "rotate-180")}
                  />
                </button>
              </h3>
              <fieldset id={panelId} hidden={!expanded} className="pb-3">
                <legend className="sr-only">{group.label}</legend>
                {groupOptions(group, true)}
              </fieldset>
            </div>
          );
        })}
      </BottomSheet>

      <BottomSheet open={sheet === "sort"} onClose={() => setSheet(null)} title="Sort">
        <div className={cx("py-3")}>{sortOptions("sort-sheet", () => setSheet(null))}</div>
      </BottomSheet>
    </>
  );
}
