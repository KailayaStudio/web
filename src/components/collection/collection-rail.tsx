import { useId } from "react";
import Link from "next/link";
import { Picture } from "@/components/ui/picture";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Collection, EditorialImage } from "@/lib/types";
import { piecesLabel } from "./collection-tile";

export interface CollectionRailItem {
  collection: Collection;
  cover: EditorialImage;
  pieceCount: number;
}

/**
 * The other collections as small image tiles: cover, number, name, piece count.
 * One row across on wide screens; a swipeable rail on phones and tablets.
 */
export function CollectionRail({ items, title }: { items: CollectionRailItem[]; title: string }) {
  const titleId = useId();
  if (items.length === 0) return null;

  return (
    <section aria-labelledby={titleId} className="section-y border-t border-line">
      <div className="shell">
        <SectionHeading
          variant="compact"
          id={titleId}
          title={title}
          action={{ label: "All collections", href: "/collections" }}
        />

        <ul
          role="list"
          className="no-scrollbar -mx-(--shell-pad) mt-6 flex snap-x scroll-px-(--shell-pad) gap-3 overflow-x-auto px-(--shell-pad) lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-0"
        >
          {items.map(({ collection, cover, pieceCount }) => (
            <li key={collection.slug} className="w-[42%] shrink-0 snap-start sm:w-[30%] lg:w-auto">
              <Link href={`/collections/${collection.slug}`} className="group block">
                <div className="overflow-hidden bg-sand">
                  <Picture
                    image={cover}
                    sizes="(min-width: 1024px) 19vw, (min-width: 640px) 30vw, 42vw"
                    className="transition-[scale] duration-[1400ms] ease-soft group-hover:scale-[1.03]"
                  />
                </div>
                <p className="eyebrow-sm mt-3 text-gold-700">Collection {collection.number}</p>
                <h3 className="title-serif mt-0.5 decoration-1 underline-offset-[0.2em] group-hover:underline">
                  {collection.name}
                </h3>
                <p className="body-sm figures mt-0.5 text-ink-soft">{piecesLabel(pieceCount)}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
