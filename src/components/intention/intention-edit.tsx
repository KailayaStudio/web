"use client";

import { useId, useMemo, useState } from "react";

import { IconChevronDown } from "@/components/icons/ui";
import { ProductGrid } from "@/components/product/product-grid";
import { cx } from "@/lib/format";
import type { CategorySlug, ProductSummary } from "@/lib/types";

type Sort = "featured" | "price-asc" | "price-desc";

const SORTS: Array<{ value: Sort; label: string }> = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
];

export interface IntentionEditProps {
  /** The edit in its own order: pieces whose primary intention this is come first. */
  products: ProductSummary[];
  /** The shop categories present in the edit, in shop order. */
  categories: Array<{ slug: CategorySlug; name: string }>;
  /** Plain-text heading, e.g. "Pieces for protection". */
  title: string;
  className?: string;
}

const countLabel = (count: number) => `${count} ${count === 1 ? "piece" : "pieces"}`;

/**
 * The edit for one intention: a heading with the count, a row of type filters and a sort
 * control, then the standard product grid. State is local (no URL): the static HTML is the
 * whole edit in its featured order, which is also what the page shows before hydration.
 */
export function IntentionEdit({ products, categories, title, className }: IntentionEditProps) {
  const [category, setCategory] = useState<CategorySlug | "all">("all");
  const [sort, setSort] = useState<Sort>("featured");
  const sortId = useId();

  const counts = useMemo(() => {
    const map = new Map<CategorySlug, number>();
    for (const product of products) map.set(product.category, (map.get(product.category) ?? 0) + 1);
    return map;
  }, [products]);

  const visible = useMemo(() => {
    const filtered = category === "all" ? products : products.filter((p) => p.category === category);
    if (sort === "featured") return filtered;
    const direction = sort === "price-asc" ? 1 : -1;
    return [...filtered].sort((a, b) => (a.price - b.price) * direction);
  }, [products, category, sort]);

  const chip = (active: boolean) =>
    cx(
      "eyebrow-sm inline-flex min-h-11 shrink-0 items-center gap-1.5 border px-3.5 transition-colors duration-300 ease-soft lg:min-h-9",
      active
        ? "border-forest-900 bg-forest-900 text-bone"
        : "border-line-strong text-ink hover:border-ink",
    );

  const showFilters = categories.length > 1;

  return (
    <div className={className}>
      <h2 className="display-md">{title}</h2>

      {/* Phones: the type filters are a rail that runs to the screen edges, with the count and
          sort on a ruled line beneath. Wider screens: one ruled toolbar. */}
      <div className="mt-1.5 lg:mt-4 lg:flex lg:items-center lg:gap-x-4 lg:border-y lg:border-line lg:py-2.5">
        {showFilters ? (
          <div
            role="group"
            aria-label="Filter by type"
            className="no-scrollbar -mx-(--shell-pad) flex min-w-0 gap-2 overflow-x-auto px-(--shell-pad) pt-1.5 pb-3 lg:-mx-1.5 lg:-my-1.5 lg:flex-1 lg:px-1.5 lg:py-1.5"
          >
            <button type="button" className={chip(category === "all")} aria-pressed={category === "all"} onClick={() => setCategory("all")}>
              All
            </button>
            {categories.map((item) => (
              <button
                key={item.slug}
                type="button"
                className={chip(category === item.slug)}
                aria-pressed={category === item.slug}
                onClick={() => setCategory(item.slug)}
              >
                {item.name}
                <span className="figures font-normal opacity-70">{counts.get(item.slug) ?? 0}</span>
              </button>
            ))}
          </div>
        ) : null}

        <div className={cx("flex items-center gap-4 border-y border-line lg:border-0", !showFilters && "lg:flex-1")}>
          <p className="body-sm figures flex-1 text-ink-soft" aria-live="polite">
            {category === "all" ? countLabel(products.length) : `${visible.length} of ${products.length}`}
          </p>

          <div className="relative flex shrink-0 items-center gap-2 lg:border-l lg:border-line lg:pl-4">
            <label htmlFor={sortId} className="eyebrow-sm text-ink-soft">
              Sort
            </label>
            <select
              id={sortId}
              value={sort}
              onChange={(event) => setSort(event.target.value as Sort)}
              className="eyebrow-sm min-h-11 cursor-pointer appearance-none bg-transparent pr-6 text-ink lg:min-h-9"
            >
              {SORTS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <IconChevronDown className="pointer-events-none absolute right-0 size-4 text-ink" />
          </div>
        </div>
      </div>

      <ProductGrid products={visible} priorityCount={4} className="mt-5 lg:mt-6" />
    </div>
  );
}
