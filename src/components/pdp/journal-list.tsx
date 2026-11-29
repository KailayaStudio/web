import Link from "next/link";
import { SymbolIcon } from "@/components/icons/symbols";
import { Picture } from "@/components/ui/picture";
import { getSymbol } from "@/lib/catalog";
import type { Article } from "@/lib/types";
import { asIconName } from "./symbol-icon-name";

/**
 * "From the journal": the articles that feature this piece, as compact rows —
 * landscape photograph on the left, kicker, title and standfirst beside it.
 */
export function JournalList({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;

  return (
    <section aria-labelledby="journal-title">
      <h2 id="journal-title" className="display-md">
        From the journal
      </h2>
      <ul role="list" className="mt-4 border-t border-line">
        {articles.map((article) => {
          const mark = asIconName(getSymbol(article.symbols[0] ?? "")?.icon);
          return (
          <li key={article.slug} className="border-b border-line">
            <article className="group relative grid grid-cols-[38%_minmax(0,1fr)] items-center gap-x-4 py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-x-6 xl:grid-cols-[16rem_minmax(0,1fr)]">
              <div className="relative aspect-[3/2] overflow-hidden bg-sand">
                <div aria-hidden="true" className="absolute inset-0 grid place-items-center text-gold-600/40">
                  {mark ? <SymbolIcon name={mark} className="size-12" /> : null}
                </div>
                <Picture
                  image={article.cover}
                  alt=""
                  ratio="3/2"
                  sizes="(min-width: 1280px) 256px, (min-width: 640px) 208px, 38vw"
                  className="absolute inset-0 bg-transparent"
                  imgClassName="transition-[scale] duration-[1400ms] ease-soft group-hover:scale-[1.03]"
                />
              </div>
              <div className="min-w-0">
                <p className="eyebrow-sm text-gold-700">
                  {article.topic}
                  {article.readingMinutes > 0 ? (
                    <span className="text-ink-soft">
                      <span aria-hidden="true" className="mx-1.5 opacity-60">
                        ·
                      </span>
                      {article.readingMinutes} min read
                    </span>
                  ) : null}
                </p>
                <h3 className="title-serif mt-1">
                  <Link
                    href={`/journal/${article.slug}`}
                    className="decoration-1 underline-offset-[0.2em] after:absolute after:inset-0 after:content-[''] group-hover:underline"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="body-sm mt-1.5 line-clamp-2 text-ink-soft max-sm:hidden">{article.excerpt}</p>
              </div>
            </article>
          </li>
          );
        })}
      </ul>
    </section>
  );
}
