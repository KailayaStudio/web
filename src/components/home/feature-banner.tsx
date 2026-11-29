import Link from "next/link";
import { SymbolIcon, type SymbolIconName, symbolIcons } from "@/components/icons/symbols";
import { Picture } from "@/components/ui/picture";
import { cx } from "@/lib/format";
import type { EditorialImage } from "@/lib/types";

export interface FeatureBannerProps {
  id: string;
  eyebrow: string;
  title: string;
  line: string;
  icon: string;
  cta: { label: string; href: string };
  /** The collection's wide banner photograph, when it exists. */
  banner?: EditorialImage;
  /** Otherwise: three portrait photographs from the collection, set side by side. */
  panels: EditorialImage[];
}

const isIconName = (name: string): name is SymbolIconName => name in symbolIcons;

/**
 * A full-bleed collection banner with its text set in the lower right-hand corner, over a
 * scrim. Uses the collection's own wide photograph; until that exists, a triptych of
 * photographs from the collection fills the same frame (one of them on phones).
 */
export function FeatureBanner({ id, eyebrow, title, line, icon, cta, banner, panels }: FeatureBannerProps) {
  return (
    <section
      aria-labelledby={id}
      className="on-dark relative isolate mx-auto max-w-[96rem] overflow-hidden bg-forest-900 text-bone"
    >
      <div className="relative aspect-[4/5] sm:aspect-[16/9] lg:aspect-auto lg:h-[clamp(28rem,40vw,38rem)]">
        {banner ? (
          <Picture
            image={banner}
            alt=""
            ratio="auto"
            sizes="100vw"
            className="absolute inset-0 -z-10 size-full bg-forest-800"
          />
        ) : (
          <div className="absolute inset-0 -z-10 grid grid-cols-1 sm:grid-cols-3 sm:gap-x-0.5">
            {panels.map((image, index) => (
              <Picture
                key={image.src}
                image={image}
                alt=""
                ratio="auto"
                sizes="(min-width: 640px) 34vw, 100vw"
                className={cx("size-full! bg-forest-800", index < panels.length - 1 && "max-sm:hidden")}
              />
            ))}
          </div>
        )}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(7_21_14/0.82)_0%,rgb(7_21_14/0.45)_36%,rgb(7_21_14/0)_62%)] sm:bg-[linear-gradient(to_top_left,rgb(7_21_14/0.85)_0%,rgb(7_21_14/0.5)_30%,rgb(7_21_14/0)_58%)]"
        />
        <div className="shell absolute inset-x-0 bottom-0 flex flex-col items-center pb-8 text-center sm:items-end sm:pb-10 sm:text-right lg:pb-12">
          {isIconName(icon) ? <SymbolIcon name={icon} className="mb-3 size-10 text-gold-300 max-sm:hidden" /> : null}
          <p className="eyebrow text-gold-200">{eyebrow}</p>
          <h2 id={id} className="display-xl mt-2">
            {title}
          </h2>
          <p className="mt-2 max-w-[38ch] text-bone/85 sm:text-[1.0625rem]">{line}</p>
          <Link href={cta.href} className="btn btn-light mt-5 lg:mt-6">
            {cta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
