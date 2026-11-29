import Link from "next/link";
import { SymbolIcon } from "@/components/icons/symbols";
import { IconArrowRight } from "@/components/icons/ui";
import type { Collection } from "@/lib/types";
import { FramedPicture } from "./framed-picture";
import type { Frame } from "./frames";
import { LINK_LINE } from "./story-split";
import { toSymbolIcon } from "./content";

export interface TraditionTile {
  collection: Collection;
  /** How many pieces the collection holds, from the catalog. */
  count: number;
  /** The tile's photograph: the collection cover, or a piece from it until the cover exists. */
  frame: Frame;
}

export interface TraditionTilesProps {
  title: string;
  lede: string;
  link: { label: string; href: string };
  tiles: TraditionTile[];
}

const TILE_SIZES = "(min-width: 1024px) 17vw, (min-width: 640px) 30vw, 44vw";

/**
 * The six collections as a row of edge-to-edge image tiles, each with its mark, number and
 * name beneath — the category-tile row of a boutique store. Six across on desktop, a
 * swipeable rail on phones.
 */
export function TraditionTiles({ title, lede, link, tiles }: TraditionTilesProps) {
  return (
    <section aria-labelledby="about-traditions" className="bg-sand pt-10 md:pt-14">
      <div className="shell flex flex-col items-center text-center">
        <h2 id="about-traditions" className="display-lg">
          {title}
        </h2>
        <p className="mt-2.5 max-w-[70ch] text-ink-soft">{lede}</p>
      </div>

      <ul
        role="list"
        className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-px overflow-x-auto scroll-px-(--shell-pad) px-(--shell-pad) md:mt-9 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0"
      >
        {tiles.map(({ collection, count, frame }) => {
          const icon = toSymbolIcon(collection.icon);
          return (
            <li key={collection.slug} className="w-[44vw] shrink-0 snap-start sm:w-[30vw] lg:w-auto">
              <Link href={`/collections/${collection.slug}`} className="group block outline-offset-[-3px]">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <FramedPicture
                    image={frame.image}
                    icon={icon}
                    tone="clay"
                    sizes={TILE_SIZES}
                    alt=""
                    imgClassName="transition-[scale] duration-[1200ms] ease-soft group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-center gap-2.5 px-2 pt-3.5 pb-5 md:pt-4 md:pb-6">
                  {icon ? <SymbolIcon name={icon} className="size-7 shrink-0 text-gold-600" /> : null}
                  <div className="min-w-0 text-left">
                    <p className="title-serif leading-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                      {collection.name}
                    </p>
                    <p className="eyebrow-sm figures mt-0.5 text-ink-soft">
                      {collection.number} · {count} {count === 1 ? "piece" : "pieces"}
                    </p>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="shell flex justify-center pb-9 md:pb-11">
        <Link href={link.href} className={LINK_LINE}>
          {link.label}
          <IconArrowRight className="size-3.5 self-center" />
        </Link>
      </div>
    </section>
  );
}
