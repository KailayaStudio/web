import { cx, formatDate } from "@/lib/format";
import type { Article } from "@/lib/types";

/** "November 18, 2026 · 6 min read" */
export function StoryMeta({
  article,
  date = true,
  as: Tag = "p",
  className,
}: {
  article: Pick<Article, "publishedAt" | "readingMinutes">;
  date?: boolean;
  /** `span` to run it on inside other text. */
  as?: "p" | "span";
  className?: string;
}) {
  return (
    <Tag className={cx("figures", className)}>
      {date ? (
        <>
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          <span aria-hidden="true" className="mx-2">
            ·
          </span>
        </>
      ) : null}
      <span>{article.readingMinutes} min read</span>
    </Tag>
  );
}
