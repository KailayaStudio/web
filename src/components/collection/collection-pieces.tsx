import Link from "next/link";
import { type CSSProperties, useId } from "react";
import { SymbolIcon } from "@/components/icons/symbols";
import { IconArrowRight } from "@/components/icons/ui";
import { PRODUCT_CARD_SIZES, ProductCard } from "@/components/product/product-card";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Picture } from "@/components/ui/picture";
import { RichText } from "@/components/ui/rich-text";
import { cx } from "@/lib/format";
import type { Collection, EditorialImage, Product, ProductSummary } from "@/lib/types";
import { iconName } from "./collection-art";
import { storyAnchor } from "./collection-story";
import { piecesLabel } from "./collection-tile";

export interface CollectionPiecesProps {
  collection: Collection;
  products: ProductSummary[];
  /** A photograph to close the last row of the grid with, when the row is not full. */
  feature?: { image: EditorialImage; product: Pick<Product, "slug" | "name"> };
}

/*
 * The grid is the standard listing (two / three / four across, the ProductGrid rhythm).
 * When the last row is short, the feature tile takes the empty cells, so every row ends
 * flush: its column span is worked out per breakpoint from the number of pieces.
 * Class strings are spelled out in full so Tailwind can see them.
 */
const BASE_SPAN: Record<number, string> = { 0: "hidden", 1: "block col-span-1 [--span:1]" };
const MD_SPAN: Record<number, string> = {
  0: "md:hidden",
  1: "md:block md:col-span-2 md:[--span:2]",
  2: "md:block md:col-span-1 md:[--span:1]",
};
const XL_SPAN: Record<number, string> = {
  0: "xl:hidden",
  1: "xl:block xl:col-span-3 xl:[--span:3]",
  2: "xl:block xl:col-span-2 xl:[--span:2]",
  3: "xl:block xl:col-span-1 xl:[--span:1]",
};

/** One card's width inside a tile `--span` cards wide: the tile's image is exactly a card's height. */
const ONE_CARD_WIDE: CSSProperties = { width: "calc((100% - (var(--span) - 1) * var(--gap)) / var(--span))" };

export function CollectionPieces({ collection, products, feature }: CollectionPiecesProps) {
  const count = products.length;
  const icon = iconName(collection.icon);
  const titleId = useId();
  const spans = cx(BASE_SPAN[count % 2], MD_SPAN[count % 3], XL_SPAN[count % 4]);
  const showFeature = Boolean(feature) && count > 0 && (count % 2 !== 0 || count % 3 !== 0 || count % 4 !== 0);

  return (
    <section aria-labelledby={titleId} className="shell pt-3 pb-12 md:pt-4 lg:pb-16">
      <div className="flex flex-wrap items-center justify-between gap-x-6 border-b border-line pb-2">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Collections", href: "/collections" },
            { name: collection.name, href: `/collections/${collection.slug}` },
          ]}
        />
        <h2 id={titleId} className="eyebrow-sm figures text-ink-soft">
          {piecesLabel(count)}
          <span className="sr-only"> in the {collection.name} collection</span>
        </h2>
      </div>

      <ul
        role="list"
        className="mt-5 grid grid-cols-2 gap-x-3 gap-y-8 [--gap:0.75rem] md:mt-6 md:grid-cols-3 lg:gap-x-5 lg:gap-y-10 lg:[--gap:1.25rem] xl:grid-cols-4"
      >
        {products.map((product, index) => (
          <li key={product.slug} className="min-w-0">
            <ProductCard product={product} priority={index < 4} sizes={PRODUCT_CARD_SIZES} />
          </li>
        ))}

        {showFeature && feature ? (
          <li className={cx("@container min-w-0", spans)}>
            <a href={`#${storyAnchor(collection)}`} className="group flex overflow-hidden bg-forest-900 text-bone">
              {/* Wide tiles: the summary on forest, beside the photograph. */}
              <div className="on-dark hidden min-w-0 flex-1 flex-col justify-between p-6 @sm:flex lg:p-8">
                <div className="flex items-center gap-3">
                  {icon ? <SymbolIcon name={icon} className="size-10 shrink-0 text-gold-300" /> : null}
                  <p className="eyebrow text-gold-200">The story of {collection.name}</p>
                </div>
                <div className="max-w-[30rem]">
                  <p className="prose-serif">
                    <RichText text={collection.summary} />
                  </p>
                  <span className="link-line mt-5 group-hover:bg-[length:0%_1px] group-hover:bg-[position:100%_100%]">
                    Read the story
                    <IconArrowRight className="size-3.5 self-center" />
                  </span>
                </div>
              </div>

              {/* The photograph is exactly one card wide and tall, so its edges line up with the row. */}
              <div className="relative shrink-0 overflow-hidden" style={ONE_CARD_WIDE}>
                <Picture
                  image={feature.image}
                  sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="bg-forest-800 transition-[scale] duration-[1400ms] ease-soft group-hover:scale-[1.03]"
                />
                {/* Single-cell tiles: a short label on the photograph instead. */}
                <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-forest-950/85 via-forest-950/25 to-transparent p-4 @sm:hidden lg:p-5">
                  <p className="eyebrow-sm text-gold-200">The story of</p>
                  <p className="display-sm mt-1 flex items-center gap-2">
                    {collection.name}
                    <IconArrowRight className="size-4 shrink-0 transition-transform duration-500 ease-soft group-hover:translate-x-1" />
                  </p>
                </div>
              </div>
            </a>
            <p className="body-sm mt-3 text-ink-soft @sm:text-right">
              Pictured:{" "}
              <Link href={`/products/${feature.product.slug}`} className="link-text text-ink">
                {feature.product.name}
              </Link>
            </p>
          </li>
        ) : null}
      </ul>
    </section>
  );
}
