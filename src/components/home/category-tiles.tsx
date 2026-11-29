import Link from "next/link";
import { Picture } from "@/components/ui/picture";
import type { EditorialImage } from "@/lib/types";

export interface CategoryTile {
  name: string;
  href: string;
  image: EditorialImage | undefined;
}

const EMPTY_IMAGE: EditorialImage = { src: "/images/editorial/gift-box.webp", alt: "", width: 1024, height: 1280 };

/**
 * "Shop by category": a flush, edge-to-edge row of worn photographs with the category name
 * beneath each, six across on desktop. On smaller screens the row becomes a swipe rail.
 */
export function CategoryTiles({ id, title, tiles }: { id: string; title: string; tiles: CategoryTile[] }) {
  return (
    <section aria-labelledby={id} className="bg-sand pt-8 lg:pt-10">
      <h2 id={id} className="display-lg shell mb-5 text-center lg:mb-7">
        {title}
      </h2>
      <ul
        role="list"
        className="no-scrollbar flex snap-x snap-mandatory scroll-px-(--shell-pad) gap-x-2 overflow-x-auto overscroll-x-contain px-(--shell-pad) xl:grid xl:snap-none xl:grid-cols-6 xl:gap-x-0 xl:overflow-visible xl:px-0"
      >
        {tiles.map((tile) => (
          <li key={tile.href} className="w-[42%] shrink-0 snap-start sm:w-[30%] md:w-[23%] lg:w-[19%] xl:w-auto">
            <Link href={tile.href} className="group block focus-visible:outline-offset-[-3px]">
              <Picture
                image={tile.image ?? EMPTY_IMAGE}
                alt=""
                sizes="(min-width: 1280px) 17vw, (min-width: 1024px) 19vw, (min-width: 768px) 23vw, (min-width: 640px) 30vw, 42vw"
                imgClassName="transition-[scale] duration-[1200ms] ease-soft group-hover:scale-[1.03]"
              />
              <span className="display-md block px-1 pt-2.5 pb-5 text-center lg:pt-3 lg:pb-7 xl:whitespace-nowrap">
                <span className="decoration-1 underline-offset-[0.18em] group-hover:underline">{tile.name}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
