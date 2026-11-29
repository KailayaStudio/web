import type { ReactNode } from "react";
import { PRODUCT_CARD_SIZES, ProductCard } from "@/components/product/product-card";
import { ProductGrid } from "@/components/product/product-grid";
import type { ProductSummary } from "@/lib/types";

/** Two full rows of four on a wide screen. */
const FEATURE_AFTER = 8;

/** The first row of cards loads eagerly. */
const PRIORITY = 4;

/**
 * The product grid of a listing: the shared <ProductGrid>, four across on desktop and two
 * on phones. Given a `feature` (a full-width banner) and enough pieces, the banner breaks
 * the rhythm after the eighth card, inside the same list.
 *
 * The list classes repeat <ProductGrid>'s own, which has no slot for an interruption.
 * `grid-flow-dense` matters only at three across (tablets), where eight cards leave a gap
 * that the ninth fills ahead of the banner.
 *
 * Server-safe and used inside the client listing as well: the static HTML and the
 * hydrated page render the same markup.
 */
export function ListingGrid({ products, feature }: { products: ProductSummary[]; feature?: ReactNode }) {
  if (!feature || products.length <= FEATURE_AFTER) {
    return <ProductGrid products={products} columns={4} priorityCount={PRIORITY} />;
  }

  const card = (product: ProductSummary, index: number) => (
    <li key={product.slug} className="min-w-0">
      <ProductCard product={product} priority={index < PRIORITY} sizes={PRODUCT_CARD_SIZES} />
    </li>
  );

  return (
    <ul
      role="list"
      className="grid grid-flow-dense grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:gap-x-5 lg:gap-y-10 xl:grid-cols-4"
    >
      {products.slice(0, FEATURE_AFTER).map(card)}
      <li className="col-span-full">{feature}</li>
      {products.slice(FEATURE_AFTER).map((product, index) => card(product, index + FEATURE_AFTER))}
    </ul>
  );
}
