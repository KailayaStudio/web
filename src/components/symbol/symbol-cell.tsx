import Link from "next/link";
import { SymbolIcon } from "@/components/icons/symbols";
import { IconArrowRight } from "@/components/icons/ui";
import { NativeTerm } from "@/components/ui/native-term";
import { cx } from "@/lib/format";
import type { SymbolEntry } from "@/lib/types";
import { pieceCount, piecesLabel, symbolIconName } from "./symbol-data";

/**
 * One entry of the glossary grid: icon, name, romanised name, keywords, the one-sentence
 * summary and how many pieces carry it. The whole cell is the link; hovering turns the
 * icon gold. Meant to sit in a ruled grid whose cells draw their own right and bottom
 * hairlines (the grid draws the top and left ones).
 */
export function SymbolCell({ symbol, className }: { symbol: SymbolEntry; className?: string }) {
  const icon = symbolIconName(symbol);
  const pieces = piecesLabel(pieceCount(symbol));

  return (
    <Link
      href={`/symbols/${symbol.slug}`}
      className={cx(
        "group flex h-full flex-col p-4 transition-colors duration-300 ease-soft hover:bg-paper focus-visible:outline-offset-[-3px] sm:p-5 lg:p-6",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <SymbolIcon
          name={icon}
          className="size-11 text-forest-900 transition-colors duration-300 ease-soft group-hover:text-gold-600 sm:size-14"
        />
        <IconArrowRight className="mt-1 size-4 -translate-x-1 text-gold-600 opacity-0 transition duration-300 ease-soft group-hover:translate-x-0 group-hover:opacity-100 max-lg:hidden" />
      </div>

      <h3 className="title-serif mt-4 decoration-1 underline-offset-[0.2em] group-hover:underline sm:mt-5">{symbol.name}</h3>
      {symbol.nativeName ? (
        <p className="body-sm mt-0.5 text-ink-soft">
          <NativeTerm native={symbol.nativeName} gloss />
        </p>
      ) : null}
      <p className="eyebrow-sm mt-2.5 text-gold-700">{symbol.keywords.join(" · ")}</p>
      {/* On phones the cell is half the screen wide: the keywords carry it, the sentence waits for the entry. */}
      <p className="body-sm mt-2 line-clamp-3 text-ink-soft max-sm:hidden">{symbol.summary}</p>

      {pieces ? (
        <p className="eyebrow-sm mt-auto flex items-center gap-1.5 pt-4 text-ink">
          <span className="figures">{pieces}</span>
        </p>
      ) : null}
    </Link>
  );
}
