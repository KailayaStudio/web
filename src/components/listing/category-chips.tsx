import Link from "next/link";
import { Picture } from "@/components/ui/picture";
import { cx } from "@/lib/format";
import type { CategoryChipData } from "./listing-data";
import { pieceCount } from "./listing-logic";

/**
 * "Shop by type" as a row of small square image chips: a packshot, the name, the count.
 * Seven across on a desktop; a scroll rail on a phone, running to the screen edge.
 */
export function CategoryChips({
  chips,
  label = "Shop by type",
  className,
}: {
  chips: CategoryChipData[];
  label?: string;
  className?: string;
}) {
  return (
    <nav aria-label={label} className={className}>
      <ul
        role="list"
        className={cx(
          "no-scrollbar -mx-(--shell-pad) flex snap-x snap-mandatory scroll-px-(--shell-pad) gap-2 overflow-x-auto px-(--shell-pad)",
          "lg:mx-0 lg:grid lg:grid-cols-7 lg:gap-2.5 lg:overflow-visible lg:px-0",
        )}
      >
        {chips.map((chip) => (
          <li key={chip.slug} className="w-[10.25rem] shrink-0 snap-start lg:w-auto">
            <Link
              href={chip.href}
              className="group flex h-full items-center gap-3 border border-line bg-paper p-1 pr-3 transition-colors duration-300 ease-soft hover:border-ink/40"
            >
              {chip.image ? (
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
                <span className="block text-[0.8125rem] leading-[1.25] font-semibold text-ink group-hover:underline group-hover:underline-offset-[0.2em]">
                  {chip.name}
                </span>
                <span className="figures mt-0.5 block text-[0.75rem] leading-tight text-ink-soft">
                  {pieceCount(chip.count)}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
