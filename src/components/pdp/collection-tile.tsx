import Link from "next/link";
import { IconArrowRight } from "@/components/icons/ui";
import { SymbolIcon } from "@/components/icons/symbols";
import { Picture } from "@/components/ui/picture";
import type { Collection } from "@/lib/types";
import { asIconName } from "./symbol-icon-name";

/**
 * A compact feature for the piece's collection, in a split: the cover photograph on
 * the left, number, name, line, summary and values on sand beside it. Without its
 * photograph the cover frame keeps the collection's mark, so the tile still reads as
 * designed. The whole tile is one link (the name's hit area is stretched over it).
 */
export function CollectionTile({ collection }: { collection: Collection }) {
  const icon = asIconName(collection.icon);

  return (
    <article className="group relative grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] bg-sand">
      <div className="relative aspect-[4/5] overflow-hidden bg-clay/40">
        <div aria-hidden="true" className="absolute inset-0 grid place-items-center text-gold-600/45">
          {icon ? <SymbolIcon name={icon} className="size-16 sm:size-20" /> : null}
        </div>
        <Picture
          image={collection.cover}
          alt=""
          sizes="(min-width: 1472px) 330px, (min-width: 1024px) 22vw, 40vw"
          className="absolute inset-0 bg-transparent"
          imgClassName="transition-[scale] duration-[1400ms] ease-soft group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex min-w-0 flex-col p-4 sm:p-7 xl:p-9">
        <p className="eyebrow-sm text-gold-700">
          Collection <span className="figures">{collection.number}</span>
        </p>
        <h2 className="display-md mt-1.5">
          <Link
            href={`/collections/${collection.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-1 focus-visible:after:outline-offset-4 focus-visible:after:outline-forest-900"
          >
            The {collection.name} collection
          </Link>
        </h2>
        <p className="mt-2 font-display text-[1.0625rem] leading-snug text-ink-soft italic">{collection.tagline}</p>
        <p className="body-sm mt-3 text-ink-soft max-sm:hidden">{collection.summary}</p>
        <p className="eyebrow-sm mt-4 text-ink max-sm:hidden">
          {collection.values.map((value, index) => (
            <span key={value}>
              {index > 0 ? (
                <span aria-hidden="true" className="mx-2 text-gold-600">
                  ·
                </span>
              ) : null}
              {value}
            </span>
          ))}
        </p>
        <span aria-hidden="true" className="link-line mt-auto self-start pt-5">
          View the collection
          <IconArrowRight className="size-3.5 self-center" />
        </span>
      </div>
    </article>
  );
}
