import { useId } from "react";
import Link from "next/link";
import { IconArrowRight } from "@/components/icons/ui";
import { SymbolIcon } from "@/components/icons/symbols";
import type { Intention } from "@/lib/types";
import { iconName } from "./collection-art";

/**
 * A slim sand band that hands the shopper to the second way of browsing: by intention.
 * The seven intentions as small square tiles (mark + name) in one row — a swipeable rail
 * on phones — with the index link beside the heading.
 */
export function IntentionsBand({ intentions }: { intentions: Intention[] }) {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className="bg-sand">
      <div className="shell py-7 lg:py-9">
        <div className="flex items-baseline justify-between gap-6">
          <div className="min-w-0">
            <h2 id={titleId} className="display-sm">
              Shop by intention
            </h2>
            <p className="body-sm mt-1 text-ink-soft">Choose a piece for what it is traditionally worn for.</p>
          </div>
          <Link href="/intentions" className="link-line shrink-0">
            All intentions
            <IconArrowRight className="size-3.5 self-center" />
          </Link>
        </div>

        <ul
          role="list"
          className="no-scrollbar -mx-(--shell-pad) mt-5 flex snap-x scroll-px-(--shell-pad) gap-2 overflow-x-auto px-(--shell-pad) md:mx-0 md:grid md:grid-cols-7 md:overflow-visible md:px-0"
        >
          {intentions.map((intention) => {
            const icon = iconName(intention.icon);
            return (
              <li key={intention.slug} className="w-[7.5rem] shrink-0 snap-start md:w-auto">
                <Link
                  href={`/intentions/${intention.slug}`}
                  className="group flex h-full min-h-11 flex-col items-center justify-center gap-2 border border-line bg-bone px-2 py-3.5 text-center text-[0.8125rem] leading-tight font-semibold text-ink transition-colors duration-300 ease-soft hover:border-forest-900 hover:bg-forest-900 hover:text-bone"
                >
                  {icon ? (
                    <SymbolIcon
                      name={icon}
                      className="size-8 shrink-0 text-gold-600 transition-colors duration-300 ease-soft group-hover:text-gold-300"
                    />
                  ) : null}
                  {intention.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
