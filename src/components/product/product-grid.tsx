import { cx } from "@/lib/format";
import type { ProductSummary } from "@/lib/types";
import { PRODUCT_CARD_SIZES, ProductCard } from "./product-card";

export interface ProductGridProps {
  products: ProductSummary[];
  /** Columns on wide screens. Two on phones and three from `md` either way. Default 4. */
  columns?: 3 | 4;
  /**
   * How many leading cards sit in the first screen. Their photographs load
   * eagerly; none is preloaded — that is reserved for a page's one hero image.
   */
  priorityCount?: number;
  className?: string;
}

const THREE_UP_SIZES = "(min-width: 768px) 33vw, 50vw";

/** The standard listing: a real list of product cards, two / three / four across. */
export function ProductGrid({ products, columns = 4, priorityCount = 0, className }: ProductGridProps) {
  return (
    <ul
      role="list"
      className={cx(
        "grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:gap-x-5 lg:gap-y-10",
        columns === 4 && "xl:grid-cols-4",
        className,
      )}
    >
      {products.map((product, index) => (
        <li key={product.slug} className="min-w-0">
          <ProductCard
            product={product}
            priority={index < priorityCount}
            sizes={columns === 4 ? PRODUCT_CARD_SIZES : THREE_UP_SIZES}
          />
        </li>
      ))}
    </ul>
  );
}
