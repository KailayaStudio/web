import Link from "next/link";
import { Emblem } from "@/components/brand/logo";
import { Picture } from "@/components/ui/picture";
import { cx } from "@/lib/format";
import { CurrentChipIntoView } from "./current-chip-into-view";
import type { CategoryChipData } from "./listing-data";
import { pieceCount } from "./listing-logic";

/**
 * The product-type selector, identical on /shop and on every /shop/[category] page: a row of
 * small square image chips — "All pieces" first, then each type — with the page being shown
 * filled in forest. Eight across on a desktop; a scroll rail on a phone, running to the screen
 * edge, scrolled so the current chip is in view.
 */
export function CategoryChips({
  chips,
  current,
  label = "Shop by type",
  className,
}: {
  chips: CategoryChipData[];
  /** The slug of the page being shown: "all" on /shop, else the category. */
  current: CategoryChipData["slug"];
  label?: string;
  className?: string;
}) {
  return (
    <nav aria-label={label} className={className}>
      <CurrentChipIntoView>
        <ul
          role="list"
          className={cx(
            "no-scrollbar -mx-(--shell-pad) flex snap-x snap-mandatory scroll-px-(--shell-pad) gap-2 overflow-x-auto px-(--shell-pad)",
            "lg:mx-0 lg:grid lg:grid-cols-8 lg:gap-2 lg:overflow-visible lg:px-0",
          )}
        >
          {chips.map((chip) => {
            const isCurrent = chip.slug === current;
            return (
              <li key={chip.slug} className="w-[10.25rem] shrink-0 snap-start lg:w-auto">
                <Link
                  href={chip.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={cx(
                    "group flex h-full items-center gap-3 border p-1 pr-3 transition-colors duration-300 ease-soft",
                    isCurrent
                      ? "on-dark border-forest-900 bg-forest-900 text-bone"
                      : "border-line bg-paper text-ink hover:border-ink/40",
                  )}
                >
                  {chip.slug === "all" ? (
                    <span
                      aria-hidden="true"
                      className={cx(
                        "grid aspect-square w-12 shrink-0 place-items-center lg:w-14",
                        isCurrent ? "bg-forest-800" : "bg-forest-900",
                      )}
                    >
                      <Emblem decorative className="h-auto w-9 text-gold-300 lg:w-10" />
                    </span>
                  ) : chip.image ? (
                    <Picture
                      image={chip.image}
                      alt=""
                      ratio="1/1"
                      sizes="64px"
                      className="w-12 shrink-0 lg:w-14"
                      imgClassName="transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.06]"
                    />
                  ) : (
                    <span aria-hidden="true" className="aspect-square w-12 shrink-0 bg-sand lg:w-14" />
                  )}
                  <span className="min-w-0 py-1">
                    <span
                      className={cx(
                        "block text-[0.8125rem] leading-[1.25] font-semibold",
                        !isCurrent && "group-hover:underline group-hover:underline-offset-[0.2em]",
                      )}
                    >
                      {chip.name}
                    </span>
                    <span
                      className={cx(
                        "figures mt-0.5 block text-[0.75rem] leading-tight",
                        isCurrent ? "text-bone/70" : "text-ink-soft",
                      )}
                    >
                      {pieceCount(chip.count)}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </CurrentChipIntoView>
    </nav>
  );
}
