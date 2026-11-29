import Link from "next/link";
import { SymbolIcon } from "@/components/icons/symbols";
import { toSymbolIconName } from "@/components/layout/shop-nav";
import { PRODUCT_CARD_SIZES } from "@/components/product/product-card";
import { Picture } from "@/components/ui/picture";
import { RichText } from "@/components/ui/rich-text";
import { cx } from "@/lib/format";
import type { Collection, ProductSummary } from "@/lib/types";
import { pieceCount } from "./listing-logic";

/**
 * The banner that breaks the shop grid after its second row: one collection, shown by two
 * of its pieces as they are worn, beside a forest panel with its name, story line and link.
 * It keeps the grid's own columns — the photographs are exactly the size of a card's — so
 * the rhythm changes without the page losing its line.
 *
 * Server component: handed to the client listing as a finished node.
 */
export function CollectionFeature({
  collection,
  count,
  pieces,
}: {
  collection: Collection;
  count: number;
  /** Pieces from the collection whose worn photograph (`hoverImage`) the banner shows. */
  pieces: ProductSummary[];
}) {
  const icon = toSymbolIconName(collection.icon);

  // Phones: the two photographs side by side, the panel beneath. Three across (tablets, small
  // laptops): one photograph beside a two-column panel. Four across: both, then the panel.
  // A photograph cell is at least a card's 4:5 and stretches with the panel if that is taller.
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-y-0 lg:gap-x-5 xl:grid-cols-4">
      {pieces.map((piece, index) =>
        piece.hoverImage ? (
          <Link
            key={piece.slug}
            href={`/products/${piece.slug}`}
            className={cx("group relative block overflow-hidden bg-sand", index > 0 && "md:max-xl:hidden")}
          >
            <span aria-hidden="true" className="block aspect-[4/5]" />
            <Picture
              image={piece.hoverImage}
              alt=""
              sizes={PRODUCT_CARD_SIZES}
              className="absolute inset-0 size-full"
              imgClassName="transition-[scale] duration-[1400ms] ease-soft group-hover:scale-[1.03]"
            />
            <span className="eyebrow-sm absolute bottom-2.5 left-2.5 max-w-[calc(100%-1.25rem)] bg-paper/90 px-2 py-1 text-ink group-hover:underline sm:bottom-3 sm:left-3">
              {piece.name}
            </span>
          </Link>
        ) : null,
      )}

      <div className="on-dark col-span-2 flex flex-col items-center justify-center bg-forest-900 px-6 py-9 text-center text-bone sm:px-10 md:py-7 xl:px-14 xl:py-9">
        {icon ? <SymbolIcon name={icon} className="size-10 text-gold-300" /> : null}
        <p className="eyebrow figures mt-3 text-gold-300">
          Collection {collection.number}
          <span aria-hidden="true" className="mx-2 opacity-60">
            ·
          </span>
          {pieceCount(count)}
        </p>
        <p className="display-lg mt-2">{collection.name}</p>
        <p className="mt-3 max-w-[44ch] text-bone/80">
          <RichText text={collection.summary} />
        </p>
        <p className="eyebrow-sm mt-4 text-bone/70">{collection.values.join("  ·  ")}</p>
        <Link href={`/collections/${collection.slug}`} className="btn btn-light btn-sm mt-6">
          View the collection
        </Link>
      </div>
    </div>
  );
}
