import Link from "next/link";
import { IconArrowRight } from "@/components/icons/ui";
import { SymbolIcon } from "@/components/icons/symbols";
import { Picture } from "@/components/ui/picture";
import { cx, formatPrice } from "@/lib/format";
import type { Collection, EditorialImage } from "@/lib/types";
import { iconName } from "./collection-art";
import { ValueList } from "./value-list";

export interface CollectionTileProps {
  collection: Collection;
  cover: EditorialImage;
  pieceCount: number;
  fromPrice?: number;
  sizes: string;
  /** For tiles in the first screen. */
  eager?: boolean;
  className?: string;
}

export function piecesLabel(count: number): string {
  return `${count} ${count === 1 ? "piece" : "pieces"}`;
}

/**
 * A large image tile for the collections index: the cover with the number, mark, name and
 * three values set on it over a scrim, and a shop line beneath. The whole tile is one link.
 */
export function CollectionTile({ collection, cover, pieceCount, fromPrice, sizes, eager, className }: CollectionTileProps) {
  const icon = iconName(collection.icon);

  return (
    <Link href={`/collections/${collection.slug}`} className={cx("group block", className)}>
      <div className="relative overflow-hidden bg-forest-800">
        <Picture
          image={cover}
          sizes={sizes}
          loading={eager ? "eager" : undefined}
          className="bg-forest-800 transition-[scale] duration-[1400ms] ease-soft group-hover:scale-[1.03]"
        />
        {/* Scrim: keeps the lettering legible on any photograph. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-forest-950/80 via-forest-950/35 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-5 text-bone sm:p-6 xl:p-7">
          <div className="flex items-center gap-2.5">
            {icon ? <SymbolIcon name={icon} className="size-8 shrink-0 text-gold-300" /> : null}
            <p className="eyebrow text-gold-200">Collection {collection.number}</p>
          </div>
          <h2 className="display-lg mt-2.5">{collection.name}</h2>
          <ValueList values={collection.values} className="eyebrow-sm mt-3 text-bone/85" />
        </div>
      </div>

      <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
        <p className="body-sm figures text-ink-soft">
          {piecesLabel(pieceCount)}
          {fromPrice !== undefined ? <span className="max-sm:hidden"> · from {formatPrice(fromPrice)}</span> : null}
        </p>
        <span
          aria-hidden="true"
          className="link-line shrink-0 group-hover:bg-[length:0%_1px] group-hover:bg-[position:100%_100%]"
        >
          Shop the collection
          <IconArrowRight className="size-3.5 self-center" />
        </span>
      </div>
    </Link>
  );
}
