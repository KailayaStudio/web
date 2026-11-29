import Link from "next/link";
import { SymbolIcon, type SymbolIconName, symbolIcons } from "@/components/icons/symbols";
import { Picture } from "@/components/ui/picture";
import type { EditorialImage } from "@/lib/types";
import { HomeHeading } from "./home-heading";

export interface IntentionTile {
  name: string;
  tagline: string;
  href: string;
  icon: string;
  image: EditorialImage | undefined;
}

const EMPTY_IMAGE: EditorialImage = { src: "/images/intentions/protection.webp", alt: "", width: 1024, height: 1280 };

const isIconName = (name: string): name is SymbolIconName => name in symbolIcons;

/**
 * "What are you seeking?": the seven intentions as photographs with the name, its line and
 * its symbol set on the image over a scrim. All seven in one flush row on wide screens; a
 * swipe rail below that.
 */
export function IntentionTiles({
  id,
  title,
  action,
  tiles,
}: {
  id: string;
  title: string;
  action: { label: string; href: string };
  tiles: IntentionTile[];
}) {
  return (
    <section aria-labelledby={id} className="section-y">
      <div className="shell">
        <HomeHeading id={id} title={title} action={action} className="mb-6 lg:mb-8" />
      </div>
      <ul
        role="list"
        className="no-scrollbar flex snap-x snap-mandatory scroll-px-(--shell-pad) gap-x-2 overflow-x-auto overscroll-x-contain px-(--shell-pad) xl:grid xl:snap-none xl:grid-cols-7 xl:gap-x-0.5 xl:overflow-visible xl:px-0"
      >
        {tiles.map((tile) => (
          <li key={tile.href} className="w-[46%] shrink-0 snap-start sm:w-[31%] md:w-[24%] lg:w-[19%] xl:w-auto">
            <Link
              href={tile.href}
              className="group on-dark relative isolate flex aspect-[2/3] flex-col overflow-hidden bg-forest-900 p-3.5 text-bone focus-visible:outline-offset-[-4px] sm:p-4"
            >
              <Picture
                image={tile.image ?? EMPTY_IMAGE}
                alt=""
                ratio="auto"
                sizes="(min-width: 1280px) 15vw, (min-width: 1024px) 19vw, (min-width: 768px) 24vw, (min-width: 640px) 31vw, 46vw"
                className="absolute inset-0 -z-10 size-full bg-forest-800"
                imgClassName="transition-[scale] duration-[1200ms] ease-soft group-hover:scale-[1.04]"
              />
              <span
                aria-hidden
                className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(7_21_14/0.86)_0%,rgb(7_21_14/0.5)_34%,rgb(7_21_14/0)_60%),linear-gradient(to_bottom,rgb(7_21_14/0.4)_0%,rgb(7_21_14/0)_22%)]"
              />
              {isIconName(tile.icon) ? <SymbolIcon name={tile.icon} className="size-8 text-gold-300" /> : null}
              <span className="mt-auto">
                <span className="display-sm block">{tile.name}</span>
                <span className="body-sm mt-1 block text-bone/80">{tile.tagline}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
