import { cx } from "@/lib/format";
import type { TraditionGroup } from "./symbol-data";

/**
 * The row of traditions under the glossary's title: text tabs that jump to each group.
 * Sticks below the header while the glossary scrolls; on phones it is a sideways rail.
 */
export function TraditionTabs({
  groups,
  summary,
  className,
}: {
  groups: TraditionGroup[];
  /** A quiet line at the right-hand end on wide screens, e.g. "18 symbols · 36 pieces". */
  summary?: string;
  className?: string;
}) {
  return (
    <nav
      aria-label="Symbols by tradition"
      className={cx("sticky top-(--header-h) z-30 border-y border-line bg-bone", className)}
    >
      <div className="shell flex items-center justify-between gap-8">
        <ul
          role="list"
          className="no-scrollbar -mx-(--shell-pad) flex min-w-0 overflow-x-auto px-(--shell-pad) lg:mx-0 lg:px-0"
        >
          {groups.map((group) => (
            <li key={group.anchor} className="shrink-0 first:*:pl-0 last:*:pr-0">
              <a
                href={`#${group.anchor}`}
                className="eyebrow flex h-12 items-center gap-1.5 px-3 whitespace-nowrap text-ink transition-colors duration-300 ease-soft hover:text-gold-700 focus-visible:outline-offset-[-3px] lg:px-4"
              >
                {group.name}
                <span className="figures font-normal text-ink-soft">{group.symbols.length}</span>
              </a>
            </li>
          ))}
        </ul>
        {summary ? <p className="eyebrow-sm figures shrink-0 text-ink-soft max-lg:hidden">{summary}</p> : null}
      </div>
    </nav>
  );
}
