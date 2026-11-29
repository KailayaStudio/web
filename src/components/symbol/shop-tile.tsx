import Link from "next/link";
import { Price } from "@/components/product/price";
import { Picture } from "@/components/ui/picture";
import { cx } from "@/lib/format";
import type { ShopTileData } from "./symbol-data";

/**
 * A photograph of a piece filling one cell of a grid, with its name and price — the shop,
 * set into the reference. On the glossary index it fills the cells a tradition's row would
 * otherwise leave empty; on an entry it is the gallery beneath the plate.
 *
 * From `sm` up the caption is a paper label on the photograph. In a phone's half-width
 * cell a label would cover the piece, so there it is set beneath the photograph instead.
 */
export function ShopTile({
  tile,
  sizes,
  eager = false,
  className,
}: {
  tile: ShopTileData;
  sizes: string;
  /** In the first screen: load the photograph straight away. */
  eager?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/products/${tile.slug}`}
      className={cx(
        "group relative flex h-full min-h-[15rem] flex-col overflow-hidden bg-bone focus-visible:outline-offset-[-3px]",
        className,
      )}
    >
      <span className="relative block min-h-[10rem] flex-1 overflow-hidden bg-sand">
        <Picture
          image={tile.image}
          alt=""
          sizes={sizes}
          loading={eager ? "eager" : undefined}
          // Explicit size: an absolutely placed box would otherwise keep the 4:5 ratio and
          // leave a band of backdrop under the photograph in tall cells.
          className="absolute inset-0 size-full transition-[scale] duration-[1200ms] ease-soft group-hover:scale-[1.03]"
          // Worn photographs carry the piece low in the frame; keep it clear of the label.
          imgClassName="object-[50%_78%]"
        />
      </span>
      <span
        className={cx(
          tile.repeat
            ? "sr-only"
            : "block px-4 py-3 sm:absolute sm:bottom-4 sm:left-4 sm:max-w-[calc(100%-2rem)] sm:bg-paper/95 sm:py-2.5 sm:pr-6 sm:pl-3",
        )}
      >
        {tile.label ? (
          <span className="eyebrow-sm mb-0.5 block text-gold-700">
            <span className="sr-only">Carries the symbol: </span>
            {tile.label}
          </span>
        ) : null}
        <span className="title-sans block decoration-1 underline-offset-[0.2em] group-hover:underline">
          {tile.name}
        </span>
        <Price amount={tile.price} className="body-sm mt-0.5 block font-semibold" />
      </span>
    </Link>
  );
}
