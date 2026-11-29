import { ProductCard } from "@/components/product/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Collection, ProductSummary } from "@/lib/types";

const CARD_SIZES = "(min-width: 1472px) 340px, (min-width: 768px) 24vw, 46vw";

/**
 * "You may also like": four cards across on desktop; on phones a rail of cards two
 * and a bit wide, so the row stays one row.
 */
export function RelatedProducts({
  products,
  collection,
}: {
  products: ProductSummary[];
  collection: Collection | undefined;
}) {
  if (products.length === 0) return null;

  return (
    <section aria-labelledby="related-title" className="shell section-y-sm">
      <SectionHeading
        variant="compact"
        size="md"
        id="related-title"
        title="You may also like"
        action={collection ? { label: `The ${collection.name} collection`, href: `/collections/${collection.slug}` } : undefined}
        className="mb-5 md:mb-6"
      />

      <ul
        role="list"
        className="no-scrollbar -mx-[var(--shell-pad)] flex snap-x snap-mandatory scroll-px-[var(--shell-pad)] gap-x-3 overflow-x-auto px-[var(--shell-pad)] md:mx-0 md:grid md:grid-cols-4 md:gap-x-5 md:overflow-visible md:px-0"
      >
        {products.map((product) => (
          <li key={product.slug} className="w-[44%] shrink-0 snap-start md:w-auto md:min-w-0">
            <ProductCard product={product} sizes={CARD_SIZES} />
          </li>
        ))}
      </ul>

    </section>
  );
}
