import { SymbolIcon } from "@/components/icons/symbols";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Picture } from "@/components/ui/picture";
import { RichText } from "@/components/ui/rich-text";
import { cx } from "@/lib/format";
import type { Intention } from "@/lib/types";
import { intentionIcon, intentionImage } from "./intention-data";

/** The photograph's box: a short banner first on phones, the right-hand five twelfths from `md`. */
const IMAGE_BOX = "order-first aspect-[2/1]! sm:aspect-[5/2]! md:order-2 md:col-span-5 md:aspect-auto!";

/**
 * The top of an intention page: a compact split band. Words on the left (trail, label,
 * mark, name, the wish, the summary), the intention's photograph on the right, cropped to
 * the band's height. On phones the photograph becomes a short banner above the words.
 */
export function IntentionHeader({ intention }: { intention: Intention }) {
  const { image, exists } = intentionImage(intention);

  return (
    <header className="bg-sand">
      <div className="grid md:min-h-[20rem] md:grid-cols-12 lg:min-h-[22rem]">
        <div className="flex flex-col justify-center px-(--shell-pad) pb-6 sm:pb-8 md:order-1 md:col-span-7 md:py-6 md:pr-8 lg:py-7 lg:pr-12 lg:pl-[max(var(--shell-pad),calc((100vw-92rem)/2+var(--shell-pad)))] xl:pr-20">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Intentions", href: "/intentions" },
              { name: intention.name, href: `/intentions/${intention.slug}` },
            ]}
          />
          {/* Phones: the trail already names the section, so the label row folds away and the
              mark moves beside the name. */}
          <div className="mt-3 hidden items-center gap-3 md:flex lg:mt-4">
            <SymbolIcon name={intentionIcon(intention)} className="size-9 shrink-0 text-gold-600 lg:size-10" />
            <p className="eyebrow text-gold-700">Shop by intention</p>
          </div>
          <h1 className="display-xl mt-1 flex items-center gap-3 md:mt-3 lg:mt-4">
            <SymbolIcon name={intentionIcon(intention)} className="size-9 shrink-0 text-gold-600 md:hidden" />
            <span>{intention.name}</span>
          </h1>
          <p className="mt-1.5 font-display text-[1.1875rem] leading-snug text-ink italic lg:mt-3 lg:display-sm">
            {intention.tagline}
          </p>
          <p className="mt-2.5 max-w-[52ch] text-ink-soft lg:mt-4">
            <RichText text={intention.summary} />
          </p>
        </div>

        {exists ? (
          <Picture
            image={image}
            sizes="(min-width: 768px) 42vw, 100vw"
            preload
            // The hero is the page's largest image: a finer encode. (It also keeps its URL distinct
            // from a card's hover photograph should the two ever be the same file.)
            quality={85}
            ratio="auto"
            className={cx(IMAGE_BOX, "md:h-full")}
          />
        ) : (
          // No photograph yet: the band stays whole, with the intention's mark as its ornament.
          <div className={cx(IMAGE_BOX, "grid place-items-center bg-clay/40 max-md:hidden")}>
            <SymbolIcon name={intentionIcon(intention)} className="size-40 text-gold-600/60" />
          </div>
        )}
      </div>
    </header>
  );
}
