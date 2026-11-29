import { useId } from "react";
import Link from "next/link";
import { IconArrowRight } from "@/components/icons/ui";
import { SymbolIcon } from "@/components/icons/symbols";
import { NativeTerm } from "@/components/ui/native-term";
import { RichText } from "@/components/ui/rich-text";
import { cx } from "@/lib/format";
import type { Collection, SymbolEntry } from "@/lib/types";
import { iconName } from "./collection-art";

/** Columns on wide screens, by how many symbols there are (spelled out for Tailwind). */
const LG_COLUMNS: Record<number, string> = {
  1: "lg:grid-cols-2",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-3",
};

/**
 * The symbols the collection's pieces carry, as glossary entries: mark, name, romanised
 * name with its gloss, one line — each a link to the symbol's own page. A swipeable rail
 * on phones.
 */
export function CollectionSymbols({ collection, symbols }: { collection: Collection; symbols: SymbolEntry[] }) {
  const titleId = useId();
  if (symbols.length === 0) return null;

  return (
    <section aria-labelledby={titleId} className="shell section-y">
      <div className="flex items-end justify-between gap-6">
        <div className="min-w-0">
          <h2 id={titleId} className="display-lg">
            Symbols of the {collection.name} collection
          </h2>
          <p className="mt-2 text-ink-soft">What its pieces carry, and what each has traditionally meant.</p>
        </div>
        <Link href="/symbols" className="link-line hidden shrink-0 sm:inline-flex">
          The symbol glossary
          <IconArrowRight className="size-3.5 self-center" />
        </Link>
      </div>

      <ul
        role="list"
        className={cx(
          "no-scrollbar -mx-(--shell-pad) mt-6 flex snap-x scroll-px-(--shell-pad) gap-3 overflow-x-auto px-(--shell-pad) md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:gap-4",
          LG_COLUMNS[Math.min(symbols.length, 6)] ?? "lg:grid-cols-4",
        )}
      >
        {symbols.map((symbol) => {
          const icon = iconName(symbol.icon);
          return (
            <li key={symbol.slug} className="w-[78%] shrink-0 snap-start md:w-auto">
              <Link
                href={`/symbols/${symbol.slug}`}
                className="group flex h-full flex-col border border-line bg-paper p-5 transition-colors duration-300 ease-soft hover:border-ink lg:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  {icon ? (
                    <SymbolIcon name={icon} className="size-12 shrink-0 text-gold-600" />
                  ) : (
                    <span aria-hidden="true" className="size-12 shrink-0" />
                  )}
                  <span className="eyebrow-sm pt-1 text-ink-soft">{symbol.tradition}</span>
                </div>
                <h3 className="display-sm mt-4">{symbol.name}</h3>
                {symbol.nativeName ? (
                  <p className="body-sm mt-0.5 text-ink-soft">
                    <NativeTerm native={symbol.nativeName} gloss />
                  </p>
                ) : null}
                <p className="body-sm mt-3 text-ink-soft">
                  <RichText text={symbol.summary} />
                </p>
                <span className="link-line mt-auto self-start pt-4 group-hover:bg-[length:0%_1px] group-hover:bg-[position:100%_100%]">
                  Read the entry
                  <IconArrowRight className="size-3.5 self-center" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <Link href="/symbols" className="link-line mt-6 sm:hidden">
        The symbol glossary
        <IconArrowRight className="size-3.5 self-center" />
      </Link>
    </section>
  );
}
