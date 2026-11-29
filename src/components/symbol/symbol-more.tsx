import Link from "next/link";
import { SymbolIcon } from "@/components/icons/symbols";
import { IconArrowLeft, IconArrowRight } from "@/components/icons/ui";
import { NativeTerm } from "@/components/ui/native-term";
import { Picture } from "@/components/ui/picture";
import { cx } from "@/lib/format";
import type { Article, SymbolEntry } from "@/lib/types";
import { pieceCount, piecesLabel, symbolIconName } from "./symbol-data";

/** "Further reading": journal articles that discuss the symbol, as compact rows. */
export function FurtherReading({ articles, className }: { articles: Article[]; className?: string }) {
  if (articles.length === 0) return null;
  return (
    <section aria-labelledby="further-reading-title" className={className}>
      <p className="eyebrow text-gold-600">From the journal</p>
      <h2 id="further-reading-title" className="display-md mt-1.5">
        Further reading
      </h2>
      <ul role="list" className="mt-5 border-t border-line">
        {articles.map((article) => (
          <li key={article.slug} className="border-b border-line">
            <Link
              href={`/journal/${article.slug}`}
              className="group grid grid-cols-[7.5rem_minmax(0,1fr)] items-start gap-4 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-5"
            >
              <Picture
                image={article.cover}
                alt=""
                ratio="3/2"
                sizes="(min-width: 640px) 176px, 120px"
                imgClassName="transition-[scale] duration-[1200ms] ease-soft group-hover:scale-[1.03]"
              />
              <span className="block min-w-0">
                <span className="eyebrow-sm figures block text-gold-700">
                  {article.topic} · {article.readingMinutes} min read
                </span>
                <span className="title-serif mt-1 block decoration-1 underline-offset-[0.2em] group-hover:underline">
                  {article.title}
                </span>
                <span className="body-sm mt-1.5 line-clamp-2 block text-ink-soft max-sm:hidden">{article.excerpt}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** "Related symbols": the other entries of the same tradition — icon, name, romanised name. */
export function RelatedSymbols({
  symbol,
  related,
  wide = false,
  className,
}: {
  symbol: SymbolEntry;
  related: SymbolEntry[];
  /** Full width (no reading list beside it): the rows sit side by side. */
  wide?: boolean;
  className?: string;
}) {
  if (related.length === 0) return null;
  return (
    <section aria-labelledby="related-symbols-title" className={className}>
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="eyebrow text-gold-600">The {symbol.tradition} tradition</p>
          <h2 id="related-symbols-title" className="display-md mt-1.5">
            Related symbols
          </h2>
        </div>
        <Link href="/symbols" className="link-line shrink-0 max-sm:hidden">
          All symbols
          <IconArrowRight className="size-3.5 self-center" />
        </Link>
      </div>
      <ul
        role="list"
        className={cx(
          "mt-5 border-t border-line",
          wide && "sm:grid sm:grid-cols-2 sm:gap-x-5 lg:grid-cols-4 lg:border-t-0",
        )}
      >
        {related.map((entry) => {
          const icon = symbolIconName(entry);
          const pieces = piecesLabel(pieceCount(entry));
          return (
            <li key={entry.slug} className={cx("border-b border-line", wide && "lg:border-t")}>
              <Link href={`/symbols/${entry.slug}`} className="group flex min-h-[4.75rem] items-center gap-4 py-3">
                <SymbolIcon
                  name={icon}
                  className="size-10 shrink-0 text-forest-900 transition-colors duration-300 ease-soft group-hover:text-gold-600"
                />
                <span className="block min-w-0 flex-1">
                  <span className="title-serif block decoration-1 underline-offset-[0.2em] group-hover:underline">
                    {entry.name}
                  </span>
                  {entry.nativeName ? (
                    <span className="body-sm block text-ink-soft">
                      <NativeTerm native={entry.nativeName} gloss />
                    </span>
                  ) : (
                    <span className="eyebrow-sm mt-0.5 block text-ink-soft">{entry.keywords.join(" · ")}</span>
                  )}
                </span>
                {pieces ? <span className="eyebrow-sm figures shrink-0 text-ink-soft">{pieces}</span> : null}
              </Link>
            </li>
          );
        })}
      </ul>
      <Link href="/symbols" className="link-line mt-5 sm:hidden">
        All symbols
        <IconArrowRight className="size-3.5 self-center" />
      </Link>
    </section>
  );
}

/** Previous and next entries of the glossary, with the way back to the index between them. */
export function SymbolPager({
  previous,
  next,
  className,
}: {
  previous: SymbolEntry;
  next: SymbolEntry;
  className?: string;
}) {
  const side = (entry: SymbolEntry, direction: "previous" | "next") => {
    const icon = symbolIconName(entry);
    const isNext = direction === "next";
    return (
      <Link
        href={`/symbols/${entry.slug}`}
        rel={direction === "next" ? "next" : "prev"}
        className={cx("group flex min-h-20 items-center gap-3 py-4 sm:gap-4", isNext && "flex-row-reverse text-right")}
      >
        {isNext ? <IconArrowRight className="size-4 shrink-0" /> : <IconArrowLeft className="size-4 shrink-0" />}
        <SymbolIcon
          name={icon}
          className="size-9 shrink-0 text-forest-900 transition-colors duration-300 ease-soft group-hover:text-gold-600 max-sm:hidden"
        />
        <span className="block min-w-0">
          <span className="eyebrow-sm block text-ink-soft">{isNext ? "Next symbol" : "Previous symbol"}</span>
          <span className="title-serif block decoration-1 underline-offset-[0.2em] group-hover:underline">{entry.name}</span>
        </span>
      </Link>
    );
  };

  return (
    <nav aria-label="More symbols" className={cx("border-t border-line", className)}>
      <div className="shell grid grid-cols-2 items-center gap-4 lg:grid-cols-3">
        {side(previous, "previous")}
        <Link href="/symbols" className="link-line justify-self-center max-lg:hidden">
          All symbols
        </Link>
        <div className="justify-self-end">{side(next, "next")}</div>
      </div>
    </nav>
  );
}
