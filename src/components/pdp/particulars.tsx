import Link from "next/link";
import type { ReactNode } from "react";
import { RichText } from "@/components/ui/rich-text";
import type { Category, Collection, Intention, Product, SymbolEntry } from "@/lib/types";

/**
 * The hard specification, catalogue style: a ruled two-column table. Rows with
 * nothing to say are left out.
 */
export function Particulars({
  product,
  collection,
  category,
  intentions,
  symbols,
}: {
  product: Product;
  collection: Collection | undefined;
  category: Category | undefined;
  intentions: Intention[];
  symbols: SymbolEntry[];
}) {
  const rows: Array<{ term: string; value: ReactNode }> = [];

  if (collection) {
    rows.push({
      term: "Collection",
      value: (
        <Link href={`/collections/${collection.slug}`} className="link-text">
          <span className="figures mr-1.5 text-gold-700">{collection.number}</span>
          {collection.name}
        </Link>
      ),
    });
  }
  if (category) {
    rows.push({
      term: "Type",
      value: (
        <Link href={`/shop/${category.slug}`} className="link-text">
          {category.name}
        </Link>
      ),
    });
  }
  if (intentions.length > 0) {
    rows.push({ term: intentions.length > 1 ? "Intentions" : "Intention", value: linkList(intentions, "/intentions") });
  }
  if (product.materials.length > 0) {
    rows.push({ term: "Materials", value: lines(product.materials) });
  }
  if (product.dimensions.length > 0) {
    rows.push({ term: "Dimensions", value: lines(product.dimensions) });
  }
  if (product.includes && product.includes.length > 0) {
    rows.push({ term: "Includes", value: lines(product.includes) });
  }
  if (symbols.length > 0) {
    rows.push({ term: symbols.length > 1 ? "Symbols" : "Symbol", value: linkList(symbols, "/symbols") });
  }
  if (product.sku) {
    rows.push({ term: "Reference", value: <span className="figures tracking-[0.04em]">{product.sku}</span> });
  }

  if (rows.length === 0) return null;

  return (
    <section aria-labelledby="particulars-title">
      <h2 id="particulars-title" className="display-md">
        The particulars
      </h2>
      <dl className="mt-4 border-t border-line">
        {rows.map((row) => (
          <div
            key={row.term}
            className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 border-b border-line py-2.5 sm:grid-cols-[8.5rem_minmax(0,1fr)]"
          >
            <dt className="eyebrow-sm pt-[0.2rem] text-ink-soft">{row.term}</dt>
            <dd className="body-sm text-ink">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function lines(items: string[]) {
  return (
    <ul className="space-y-0.5">
      {items.map((item) => (
        <li key={item}>
          <RichText text={item} />
        </li>
      ))}
    </ul>
  );
}

function linkList(items: Array<{ slug: string; name: string }>, base: string) {
  return items.map((item, index) => (
    <span key={item.slug}>
      {index > 0 ? ", " : null}
      <Link href={`${base}/${item.slug}`} className="link-text">
        {item.name}
      </Link>
    </span>
  ));
}
