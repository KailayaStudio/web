import Link from "next/link";
import { IconArrowRight } from "@/components/icons/ui";
import { Price } from "@/components/product/price";
import { Picture } from "@/components/ui/picture";
import { cx } from "@/lib/format";
import type { ProductSummary } from "@/lib/types";

/** One piece as a compact row: thumbnail, name, material, price. The name is the link, stretched. */
function StoryPiece({ product, className }: { product: ProductSummary; className?: string }) {
  return (
    <div className={cx("group relative flex items-center gap-4", className)}>
      <Picture image={product.image} alt="" ratio="4/5" sizes="72px" className="w-[4.5rem] shrink-0" />
      <div className="min-w-0">
        <p className="title-sans text-[0.875rem]">
          <Link
            href={`/products/${product.slug}`}
            className="outline-hidden decoration-1 underline-offset-[0.2em] after:absolute after:inset-0 after:content-[''] group-hover:underline focus-visible:after:outline focus-visible:after:outline-1 focus-visible:after:outline-forest-900"
          >
            {product.name}
          </Link>
        </p>
        <p className="body-sm mt-0.5 line-clamp-1 text-ink-soft">{product.subtitle}</p>
        <Price amount={product.price} className="body-sm mt-1 block font-semibold" />
      </div>
    </div>
  );
}

/**
 * "In this story" beside the text on wide screens: the pieces the article features as a
 * slim sticky list, with a jump to the full "Shop the story" grid below the article.
 */
export function StoryRail({ products, shopAnchor }: { products: ProductSummary[]; shopAnchor: string }) {
  if (products.length === 0) return null;

  return (
    <aside aria-labelledby="story-rail-title">
      <h2 id="story-rail-title" className="eyebrow-sm text-ink-soft">
        In this story
      </h2>
      <ul role="list" className="mt-3 divide-y divide-line border-y border-line">
        {products.map((product) => (
          <li key={product.slug}>
            <StoryPiece product={product} className="py-3" />
          </li>
        ))}
      </ul>
      <a href={`#${shopAnchor}`} className="link-line mt-5">
        Shop the story
        <IconArrowRight className="size-3.5 self-center" />
      </a>
    </aside>
  );
}

/**
 * The same pieces inside the text, for screens without the side rail: a ruled strip that
 * scrolls sideways on phones, set after the story's opening section.
 */
export function StoryStrip({
  products,
  shopAnchor,
  className,
}: {
  products: ProductSummary[];
  shopAnchor: string;
  className?: string;
}) {
  if (products.length === 0) return null;

  return (
    <aside aria-labelledby="story-strip-title" className={cx("border-y border-line py-4", className)}>
      <div className="flex items-center justify-between gap-4">
        <h2 id="story-strip-title" className="eyebrow-sm text-ink-soft">
          In this story
        </h2>
        <a
          href={`#${shopAnchor}`}
          className="eyebrow-sm -my-2 inline-flex min-h-11 items-center gap-1.5 text-ink underline decoration-line-strong underline-offset-4 hover:decoration-current"
        >
          Shop the story
          <IconArrowRight className="size-3" />
        </a>
      </div>
      <ul
        role="list"
        className="no-scrollbar -mx-(--shell-pad) mt-3 flex snap-x snap-mandatory gap-x-6 overflow-x-auto scroll-px-(--shell-pad) px-(--shell-pad) md:mx-0 md:scroll-px-0 md:px-0"
      >
        {products.map((product) => (
          <li key={product.slug} className="w-[15.5rem] shrink-0 snap-start">
            <StoryPiece product={product} />
          </li>
        ))}
      </ul>
    </aside>
  );
}
