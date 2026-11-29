import Link from "next/link";
import { QuickAdd } from "@/components/cart/quick-add";
import { Picture } from "@/components/ui/picture";
import { cx } from "@/lib/format";
import type { Badge, ProductSummary } from "@/lib/types";
import { Price } from "./price";

export interface ProductCardProps {
  product: ProductSummary;
  /** Load the photograph eagerly — for cards in the first screen of a page. */
  priority?: boolean;
  /** Layout width of the card for the image `sizes` attribute. Defaults to the standard grid. */
  sizes?: string;
  className?: string;
}

export const PRODUCT_CARD_SIZES = "(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw";

// Both photographs drift in together, very slowly, while the card is hovered.
const SLOW_ZOOM = "transition-[scale] duration-[1400ms] ease-soft group-hover:scale-[1.03]";

const badgeLabel: Record<Badge, string> = {
  new: "New",
  signature: "Signature",
  limited: "Limited edition",
};

/**
 * One piece in a grid: photograph, name, material line, price — and nothing
 * else. Set like a boutique storefront's card: a sturdy sans name, the
 * material in a quieter line, the price beneath.
 *
 * The name is the card's one link; its hit area is stretched over the whole
 * card, so the photograph is clickable without a second, duplicate link for
 * keyboards and screen readers. On devices with a pointer, hovering cross-fades
 * to the worn photograph (once that file has actually loaded) and brings up the
 * quick-add control along the bottom edge of the image; on touch devices the
 * second photograph is never fetched and quick-add stays out of the way.
 */
export function ProductCard({ product, priority = false, sizes = PRODUCT_CARD_SIZES, className }: ProductCardProps) {
  const badge = product.badges[0];
  const hoverImage = product.hoverImage;

  return (
    <article className={cx("group relative", className)}>
      <div className="relative overflow-hidden bg-sand">
        <Picture
          image={product.image}
          sizes={sizes}
          loading={priority ? "eager" : undefined}
          className={SLOW_ZOOM}
        />

        {hoverImage ? (
          <Picture
            image={hoverImage}
            alt=""
            sizes={sizes}
            fade={false}
            className={cx("absolute inset-0 hidden bg-transparent [@media(hover:hover)]:block", SLOW_ZOOM)}
            imgClassName="opacity-0 transition-opacity duration-500 ease-soft group-hover:data-[status=loaded]:opacity-100"
          />
        ) : null}

        {badge ? (
          <p
            className={cx(
              "eyebrow-sm pointer-events-none absolute top-2.5 left-2.5 bg-paper/90 px-2 py-1 text-ink sm:top-3 sm:left-3",
              hoverImage && "transition-opacity duration-500 ease-soft group-hover:opacity-0",
            )}
          >
            {badgeLabel[badge]}
          </p>
        ) : null}
      </div>

      <div className="mt-3">
        <h3 className="title-sans">
          <Link
            href={`/products/${product.slug}`}
            prefetch
            className="outline-hidden decoration-1 underline-offset-[0.2em] after:absolute after:inset-0 after:content-[''] group-hover:underline focus-visible:after:outline focus-visible:after:outline-1 focus-visible:after:outline-offset-4 focus-visible:after:outline-forest-900 [.on-dark_&]:focus-visible:after:outline-gold-300"
          >
            {product.name}
          </Link>
        </h3>
        <p className="body-sm mt-0.5 text-ink-soft [.on-dark_&]:text-bone/65">{product.subtitle}</p>
        <Price amount={product.price} className="mt-1.5 block text-[0.9375rem] font-semibold" />
      </div>

      {/* Quick add, along the bottom edge of the photograph (it shows and hides itself, and
          only for a mouse or trackpad). It comes after the name in the document so the
          keyboard reaches the piece first and the action second; this frame repeats the
          photograph's box to place it, and lets every other click fall through to the
          stretched link beneath. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 aspect-[4/5] overflow-hidden">
        <QuickAdd product={product} className="pointer-events-auto" />
      </div>
    </article>
  );
}
