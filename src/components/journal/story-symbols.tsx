import Link from "next/link";
import { SymbolIcon } from "@/components/icons/symbols";
import { IconArrowRight, IconChevronRight } from "@/components/icons/ui";
import { NativeTerm } from "@/components/ui/native-term";
import { RichText } from "@/components/ui/rich-text";
import { cx } from "@/lib/format";
import type { SymbolEntry } from "@/lib/types";
import { withoutLinks } from "./journal-data";

// One symbol takes the whole row, two or three sit side by side, four make a 2 × 2 block.
const columns = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2",
} as const;

/**
 * "Symbols in this story": a quiet sand band of glossary links — the symbol's mark, its
 * name and romanised name, and its one-line summary.
 */
export function StorySymbols({ symbols }: { symbols: SymbolEntry[] }) {
  if (symbols.length === 0) return null;

  return (
    <section aria-labelledby="story-symbols" className="bg-sand">
      <div className="shell section-y-sm grid gap-y-6 lg:grid-cols-12 lg:items-center lg:gap-x-10">
        <div className="lg:col-span-3">
          <h2 id="story-symbols" className="display-md">
            Symbols in this story
          </h2>
          <p className="mt-2 text-ink-soft">Where each one comes from, and what it has meant.</p>
          <Link href="/symbols" className="link-line mt-4">
            The glossary
            <IconArrowRight className="size-3.5 self-center" />
          </Link>
        </div>

        <ul role="list" className={cx("grid gap-3 lg:col-span-9", columns[Math.min(symbols.length, 4) as 1 | 2 | 3 | 4])}>
          {symbols.map((symbol) => {
            return (
              <li key={symbol.slug} className="group relative flex items-center gap-4 bg-bone p-4 sm:gap-5 sm:p-5">
                <SymbolIcon name={symbol.icon} className="size-10 shrink-0 text-gold-600 sm:size-12" />
                <div className="min-w-0 flex-1">
                  <h3 className="title-serif">
                    <Link
                      href={`/symbols/${symbol.slug}`}
                      className="outline-hidden decoration-1 underline-offset-[0.2em] after:absolute after:inset-0 after:content-[''] group-hover:underline focus-visible:after:outline focus-visible:after:outline-1 focus-visible:after:outline-offset-2 focus-visible:after:outline-forest-900"
                    >
                      {symbol.name}
                    </Link>
                  </h3>
                  {symbol.nativeName ? (
                    <p className="body-sm text-ink-soft">
                      <NativeTerm native={symbol.nativeName} gloss />
                    </p>
                  ) : null}
                  <p className="body-sm mt-1 line-clamp-2 text-ink-soft">
                    <RichText text={withoutLinks(symbol.summary)} />
                  </p>
                </div>
                <IconChevronRight className="size-4 shrink-0 text-ink-soft transition-transform duration-300 ease-soft group-hover:translate-x-0.5" />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
