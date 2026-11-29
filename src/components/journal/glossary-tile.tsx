import Link from "next/link";
import { SymbolIcon } from "@/components/icons/symbols";
import { IconArrowRight } from "@/components/icons/ui";
import { getSymbols } from "@/lib/catalog";
import { cx } from "@/lib/format";
import { getGlossaryIcons } from "./journal-data";

/**
 * Store furniture for the end of the story grid: a sand tile that points to the symbol
 * glossary, with a block of the symbols' marks. It fills whatever is left of the last row,
 * so it is drawn to work at one, two or three columns wide (a container query decides).
 */
export function GlossaryTile({ className }: { className?: string }) {
  const symbols = getSymbols();
  const first = symbols[0];
  const last = symbols[symbols.length - 1];
  const icons = getGlossaryIcons(9);

  return (
    <div className={cx("@container h-full", className)}>
      <div className="group relative flex h-full flex-col justify-between gap-6 bg-sand p-5 sm:p-7 @xl:flex-row @xl:items-center @xl:gap-10 @xl:px-10">
        <div className="max-w-[36ch]">
          <p className="eyebrow-sm text-gold-700">The symbol glossary</p>
          <h2 className="display-md mt-2">
            <Link
              href="/symbols"
              className="outline-hidden after:absolute after:inset-0 after:content-[''] focus-visible:after:outline focus-visible:after:outline-1 focus-visible:after:outline-offset-4 focus-visible:after:outline-forest-900"
            >
              Every symbol, explained
            </Link>
          </h2>
          <p className="mt-2 text-ink-soft">
            {symbols.length} symbols
            {first && last && first !== last ? (
              <>
                , from the {first.name.toLowerCase()} to the {last.name.toLowerCase()}
              </>
            ) : null}
            : where each one comes from, what it has meant, and how it is worn or kept.
          </p>
          <span aria-hidden="true" className="link-line mt-5">
            Browse the glossary
            <IconArrowRight className="size-3.5 self-center" />
          </span>
        </div>

        <ul
          aria-hidden="true"
          className="grid w-full shrink-0 grid-cols-5 gap-2 text-gold-600 @xl:w-auto @xl:grid-cols-[repeat(3,4.25rem)] @5xl:grid-cols-[repeat(9,4.25rem)]"
        >
          {icons.map((icon, index) => (
            <li
              key={icon}
              className={cx(
                "grid aspect-square place-items-center border border-gold-600/25 bg-bone/70",
                // Five in a row in a narrow tile; nine beside the text when there is room.
                index >= 5 && "hidden @xl:grid",
              )}
            >
              <SymbolIcon name={icon} className="size-[60%]" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
