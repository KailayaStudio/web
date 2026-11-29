import { ProductCard } from "@/components/product/product-card";
import type { ProductSummary } from "@/lib/types";
import { HomeHeading } from "./home-heading";
import { Rail } from "./rail";

export interface ProductCarouselProps {
  id: string;
  title: string;
  subtitle?: string;
  action: { label: string; href: string };
  products: ProductSummary[];
  /** For the arrow labels ("Next signature pieces"); each rail on the page needs its own. */
  noun: string;
  /** Load the first few photographs eagerly (the first carousel sits just under the fold). */
  eagerCount?: number;
  className?: string;
}

/*
 * Item widths: about 1.6 cards on a phone, 2.5 on a small tablet, 3 + a sliver at `md`,
 * exactly four from `lg` (the fifth begins in the right-hand gutter). Percentages resolve
 * against the list's content box, which is the page's content width.
 */
const ITEM = "w-[62%] shrink-0 snap-start sm:w-[38%] md:w-[calc((100%-2*1rem)/3.15)] lg:w-[calc((100%-3*1.25rem)/4)]";

// Middle of a card's 4:5 photograph, measured from the top of the rail (card width × 1.25 ÷ 2).
const ARROW_TOP = "calc((100cqw - 3.75rem) / 4 * 0.625)";

/** A titled, horizontally scrolling row of product cards with previous / next buttons. */
export function ProductCarousel({
  id,
  title,
  subtitle,
  action,
  products,
  noun,
  eagerCount = 0,
  className,
}: ProductCarouselProps) {
  if (products.length === 0) return null;
  const sizes = "(min-width: 1024px) 24vw, (min-width: 768px) 31vw, (min-width: 640px) 38vw, 62vw";

  return (
    <section aria-labelledby={id} className={className}>
      <div className="shell">
        <HomeHeading id={id} title={title} subtitle={subtitle} action={action} className="mb-6 lg:mb-8" />
        <Rail
          noun={noun}
          arrowTop={ARROW_TOP}
          listClassName="gap-x-3 md:gap-x-4 lg:gap-x-5"
          arrowsClassName="max-lg:hidden"
        >
          {products.map((product, index) => (
            <li key={product.slug} className={ITEM}>
              <ProductCard product={product} sizes={sizes} priority={index < eagerCount} />
            </li>
          ))}
        </Rail>
      </div>
    </section>
  );
}
