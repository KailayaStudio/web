import Link from "next/link";
import { IconArrowRight } from "@/components/icons/ui";
import { Picture } from "@/components/ui/picture";
import type { EditorialImage } from "@/lib/types";

export interface HeroTile {
  label: string;
  href: string;
  image: EditorialImage | undefined;
}

export interface HeroProps {
  image: EditorialImage;
  title: string;
  line: string;
  cta: { label: string; href: string };
  /** Two to four small image tiles beside the large one. */
  tiles: HeroTile[];
}

/** The label with its arrow tied to the last word, so a caption that wraps never strands the arrow. */
function ArrowLabel({ label }: { label: string }) {
  const words = label.split(" ");
  const last = words.pop();
  return (
    <span className="decoration-1 underline-offset-[0.2em] group-hover:underline">
      {words.length > 0 ? `${words.join(" ")} ` : null}
      <span className="whitespace-nowrap">
        {last}
        <IconArrowRight className="ml-2 inline-block size-4 align-[-0.125em] transition-transform duration-500 ease-soft group-hover:translate-x-1" />
      </span>
    </span>
  );
}

const EMPTY_IMAGE: EditorialImage = { src: "/images/editorial/hero.webp", alt: "", width: 1024, height: 1536 };

/**
 * The first screen, as a bento: one large photograph carrying the H1, its line and the main
 * button, beside a 2 × 2 block of square tiles that each open a way into the shop. The
 * squares set the height and the large tile stretches to match, so a caption that wraps
 * never squeezes a photograph. On a tablet the small tiles run four across under the large
 * one; on a phone, two across.
 */
export function Hero({ image, title, line, cta, tiles }: HeroProps) {
  return (
    <section aria-labelledby="home-hero-title" className="shell pt-3 pb-3 lg:pt-4 lg:pb-4">
      <div className="grid gap-3 lg:grid-cols-[7fr_5fr] lg:gap-4">
        {/* Large tile */}
        <div className="on-dark relative isolate flex aspect-[4/5] flex-col overflow-hidden bg-forest-900 sm:aspect-[3/2] lg:aspect-auto">
          <Picture
            image={image}
            ratio="auto"
            preload
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="absolute inset-0 -z-10 size-full bg-forest-900"
            imgClassName="object-[58%_50%] lg:object-[40%_50%]"
          />
          {/* The type sits in the open sky at the top left, clear of the pieces on the ledge below;
              the scrim keeps it legible whatever the photograph does there. */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(7_21_14/0.62)_0%,rgb(7_21_14/0.3)_48%,rgb(7_21_14/0)_70%)] lg:bg-[linear-gradient(to_bottom_right,rgb(7_21_14/0.62)_0%,rgb(7_21_14/0.34)_34%,rgb(7_21_14/0)_58%)]"
          />
          <div className="p-5 pb-6 text-bone sm:p-8 lg:p-10 xl:p-12">
            <h1 id="home-hero-title" className="display-2xl max-w-[15ch]">
              {title}
            </h1>
            <p className="mt-3 max-w-[38ch] text-bone/90 sm:text-[1.0625rem] lg:mt-4">{line}</p>
            <Link href={cta.href} className="btn btn-light mt-5 lg:mt-7">
              {cta.label}
            </Link>
          </div>
        </div>

        {/* Small tiles */}
        <ul role="list" className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-4 lg:grid-cols-2 lg:gap-x-4">
          {tiles.map((tile) => (
            <li key={tile.href}>
              <Link href={tile.href} className="group block">
                <Picture
                  image={tile.image ?? EMPTY_IMAGE}
                  alt=""
                  ratio="1/1"
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 24vw, 50vw"
                  className="max-sm:aspect-[5/4] sm:max-lg:aspect-[4/5]"
                  imgClassName="transition-[scale] duration-[1200ms] ease-soft group-hover:scale-[1.03]"
                />
                <span className="display-sm mt-2 block max-lg:text-[1.0625rem] lg:mt-2.5">
                  <ArrowLabel label={tile.label} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
