/**
 * Filter and sort for the shop listings — pure functions, safe on the server and in the
 * browser (no catalog import: the options arrive as plain data from listing-data.ts).
 *
 * The state lives in the query string, one key per filter group, a value per selected
 * option, repeated for several:
 *
 *   /shop?intention=protection&intention=abundance&price=under-50&sort=price-asc
 *
 * Within a group the options widen the result (any of them); across groups they narrow it
 * (all of the groups). Unknown keys and values are ignored, so an old or hand-typed link
 * never breaks the page.
 */

import type { ProductSummary } from "@/lib/types";

export type FacetKey = "intention" | "collection" | "price" | "type";

export interface FacetOption {
  value: string;
  label: string;
  /** Catalogue number shown before the label ("01"), for collections. */
  mark?: string;
}

export interface FacetGroup {
  key: FacetKey;
  label: string;
  options: FacetOption[];
}

export type SortKey = "featured" | "price-asc" | "price-desc" | "name";

export const SORT_OPTIONS: ReadonlyArray<{ value: SortKey; label: string }> = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
  { value: "name", label: "Name, A to Z" },
];

export type Selection = Partial<Record<FacetKey, string[]>>;

export interface ListingState {
  selection: Selection;
  sort: SortKey;
}

export const DEFAULT_STATE: ListingState = { selection: {}, sort: "featured" };

/* ------------------------------ price ------------------------------ */

/**
 * The four price bands. They partition the catalogue: every whole-dollar price falls in
 * exactly one, and each sits in the band whose label it reads true under ($50 is in
 * "$50–$100", $150 in "$100–$150").
 */
const PRICE_BANDS: ReadonlyArray<FacetOption & { test: (price: number) => boolean }> = [
  { value: "under-50", label: "Under $50", test: (price) => price < 50 },
  { value: "50-100", label: "$50–$100", test: (price) => price >= 50 && price < 100 },
  { value: "100-150", label: "$100–$150", test: (price) => price >= 100 && price <= 150 },
  { value: "over-150", label: "Over $150", test: (price) => price > 150 },
];

export const PRICE_GROUP: FacetGroup = {
  key: "price",
  label: "Price",
  options: PRICE_BANDS.map(({ value, label }) => ({ value, label })),
};

/* ----------------------------- matching ----------------------------- */

function matchesOption(product: ProductSummary, key: FacetKey, value: string): boolean {
  switch (key) {
    case "intention":
      return product.intentions.includes(value as ProductSummary["intentions"][number]);
    case "collection":
      return product.collection === value;
    case "type":
      return product.category === value;
    case "price":
      return PRICE_BANDS.find((band) => band.value === value)?.test(product.price) ?? false;
  }
}

function matchesSelection(product: ProductSummary, selection: Selection, skip?: FacetKey): boolean {
  for (const [key, values] of Object.entries(selection) as Array<[FacetKey, string[] | undefined]>) {
    if (key === skip || !values || values.length === 0) continue;
    if (!values.some((value) => matchesOption(product, key, value))) return false;
  }
  return true;
}

export function activeCount(selection: Selection): number {
  return Object.values(selection).reduce((sum, values) => sum + (values?.length ?? 0), 0);
}

/** The pieces that pass every active filter, in the chosen order. */
export function applyListing(products: ProductSummary[], state: ListingState): ProductSummary[] {
  const kept = products
    .map((product, index) => ({ product, index }))
    .filter(({ product }) => matchesSelection(product, state.selection));

  const byIndex = (a: { index: number }, b: { index: number }) => a.index - b.index;
  switch (state.sort) {
    case "price-asc":
      kept.sort((a, b) => a.product.price - b.product.price || byIndex(a, b));
      break;
    case "price-desc":
      kept.sort((a, b) => b.product.price - a.product.price || byIndex(a, b));
      break;
    case "name":
      kept.sort((a, b) => a.product.name.localeCompare(b.product.name, "en") || byIndex(a, b));
      break;
    case "featured":
      break;
  }
  return kept.map(({ product }) => product);
}

/**
 * How many pieces each option would show, given the filters chosen in the OTHER groups —
 * the number a shopper gets by ticking it (or keeps by leaving it ticked).
 */
export function facetCounts(products: ProductSummary[], group: FacetGroup, selection: Selection): Map<string, number> {
  const pool = products.filter((product) => matchesSelection(product, selection, group.key));
  const counts = new Map<string, number>();
  for (const option of group.options) {
    counts.set(option.value, pool.filter((product) => matchesOption(product, group.key, option.value)).length);
  }
  return counts;
}

/* ------------------------------ the URL ------------------------------ */

/** Reads the state from a query string, keeping only known keys and values, in option order. */
export function parseListing(params: URLSearchParams, groups: FacetGroup[]): ListingState {
  const selection: Selection = {};
  for (const group of groups) {
    const wanted = new Set(params.getAll(group.key));
    const values = group.options.map((option) => option.value).filter((value) => wanted.has(value));
    if (values.length > 0) selection[group.key] = values;
  }
  const sortParam = params.get("sort");
  const sort = SORT_OPTIONS.find((option) => option.value === sortParam)?.value ?? "featured";
  return { selection, sort };
}

/** The query string for a state (no leading "?"); empty for the default view. */
export function serializeListing(state: ListingState, groups: FacetGroup[]): string {
  const params = new URLSearchParams();
  for (const group of groups) {
    const chosen = new Set(state.selection[group.key] ?? []);
    for (const option of group.options) {
      if (chosen.has(option.value)) params.append(group.key, option.value);
    }
  }
  if (state.sort !== "featured") params.set("sort", state.sort);
  return params.toString();
}

/** The state with one option switched on or off. */
export function toggleOption(state: ListingState, key: FacetKey, value: string): ListingState {
  const current = state.selection[key] ?? [];
  const next = current.includes(value) ? current.filter((item) => item !== value) : [...current, value];
  const selection: Selection = { ...state.selection };
  if (next.length > 0) selection[key] = next;
  else delete selection[key];
  return { ...state, selection };
}

export function pieceCount(count: number): string {
  return `${count} ${count === 1 ? "piece" : "pieces"}`;
}
