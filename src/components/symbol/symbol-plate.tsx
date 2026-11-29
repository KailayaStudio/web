import { SymbolIcon } from "@/components/icons/symbols";
import { NativeTerm } from "@/components/ui/native-term";
import { cx } from "@/lib/format";
import type { SymbolEntry } from "@/lib/types";
import { formatSymbolNumber, symbolIconName } from "./symbol-data";

/**
 * The entry's plate: a sand panel set like a museum label, with the symbol drawn large
 * in gold, its romanised name in the serif italic and the English gloss beneath. The
 * entry's number in the glossary sits in the top corner.
 *
 * Without a romanised name the English name takes its place; without an icon (an
 * unknown icon key) the plate keeps its proportions and shows the name alone.
 */
export function SymbolPlate({
  symbol,
  number,
  total,
  compact = false,
  className,
}: {
  symbol: SymbolEntry;
  number: number;
  total: number;
  /** Desktop: a 4:3 plate with room for photographs beneath it, instead of a square. */
  compact?: boolean;
  className?: string;
}) {
  const icon = symbolIconName(symbol);
  const native = symbol.nativeName;

  return (
    <div
      className={cx(
        "relative flex aspect-[3/2] flex-col items-center justify-center bg-sand px-6 text-center sm:aspect-[16/9]",
        compact ? "lg:aspect-[4/3]" : "lg:aspect-square",
        className,
      )}
    >
      <p className="eyebrow-sm figures absolute top-3.5 left-4 text-ink-soft lg:top-5 lg:left-5">
        {`No. ${formatSymbolNumber(number)} / ${formatSymbolNumber(total)}`}
      </p>

      <SymbolIcon name={icon} className={cx("size-24 text-gold-600 sm:size-32", compact ? "lg:size-40" : "lg:size-[11.25rem]")} />

      <div className={cx("mt-3", compact ? "lg:mt-5" : "lg:mt-7")}>
        {native ? (
          <>
            <p className="display-md lg:display-lg">
              <NativeTerm native={native} />
            </p>
            <p className="body-sm mt-1 text-ink-soft lg:mt-2 lg:text-[0.9375rem]">{native.gloss}</p>
          </>
        ) : (
          <p className="display-md lg:display-lg">
            <i>{symbol.name}</i>
          </p>
        )}
      </div>
    </div>
  );
}
