import Link from "next/link";
import { RichText } from "@/components/ui/rich-text";
import { cx } from "@/lib/format";
import type { Article } from "@/lib/types";
import { ArticleCover } from "./article-cover";
import { articleIcon, getStoryImage, withoutLinks } from "./journal-data";

export const ARTICLE_CARD_SIZES = "(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 42vw";

export interface ArticleCardProps {
  article: Article;
  /** Heading level of the title inside its section. Default `h3`. */
  as?: "h2" | "h3";
  sizes?: string;
  /** On phones the card is a compact row (thumbnail beside the title); `stack` keeps it stacked. */
  layout?: "responsive" | "stack";
  className?: string;
}

/**
 * One story in a grid: 3:2 cover, topic and reading time, serif title, a two-line excerpt.
 * The title is the card's only link, stretched over the whole card. On phones the card
 * becomes a row — thumbnail on the left — so a list of stories stays compact.
 */
export function ArticleCard({
  article,
  as: Heading = "h3",
  sizes = ARTICLE_CARD_SIZES,
  layout = "responsive",
  className,
}: ArticleCardProps) {
  const row = layout === "responsive";

  return (
    <article
      className={cx(
        "group relative",
        row && "grid grid-cols-[minmax(0,42%)_minmax(0,1fr)] items-start gap-x-4 sm:block",
        className,
      )}
    >
      <ArticleCover
        image={getStoryImage(article).image}
        alt=""
        sizes={sizes}
        icon={articleIcon(article)}
        zoom
        iconClassName="w-[16%]"
      />

      <div className={cx("min-w-0", row ? "sm:mt-4" : "mt-4")}>
        <p className="eyebrow-sm text-gold-700">
          {article.topic}
          <span className="text-ink-soft">
            <span aria-hidden="true" className="mx-1.5">
              ·
            </span>
            {article.readingMinutes} min read
          </span>
        </p>
        <Heading className={cx("title-serif mt-1.5", row && "max-sm:text-[1.0625rem]")}>
          <Link
            href={`/journal/${article.slug}`}
            className="outline-hidden decoration-1 underline-offset-[0.2em] after:absolute after:inset-0 after:content-[''] group-hover:underline focus-visible:after:outline focus-visible:after:outline-1 focus-visible:after:outline-offset-4 focus-visible:after:outline-forest-900"
          >
            <RichText text={withoutLinks(article.title)} />
          </Link>
        </Heading>
        <p className={cx("mt-2 line-clamp-2 text-ink-soft", row && "max-sm:hidden")}>
          <RichText text={withoutLinks(article.excerpt)} />
        </p>
      </div>
    </article>
  );
}
