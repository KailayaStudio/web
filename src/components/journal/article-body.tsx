import { Fragment, type ReactNode } from "react";
import { RichParagraphs, RichText } from "@/components/ui/rich-text";
import type { Article } from "@/lib/types";
import { headingId, quoteRepeatsText, withoutLinks } from "./journal-data";

export interface ArticleHeading {
  id: string;
  label: string;
}

/** The section headings of an article with unique anchors, in order. */
export function getArticleHeadings(article: Article): ArticleHeading[] {
  const seen = new Map<string, number>();
  const out: ArticleHeading[] = [];
  for (const section of article.sections) {
    if (!section.heading) continue;
    const base = headingId(section.heading);
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    out.push({ id: n === 1 ? base : `${base}-${n}`, label: section.heading });
  }
  return out;
}

/**
 * The reading column: sans body text at reading size, serif section headings, pull quotes
 * in the serif italic between thin gold rules, and lists marked with small gold lozenges.
 */
export function ArticleBody({ article, afterOpening }: { article: Article; afterOpening?: ReactNode }) {
  const headings = getArticleHeadings(article);
  // Section index -> its heading (sections without a heading have none).
  const sectionHeadings = article.sections.map((section, index) =>
    section.heading
      ? headings[article.sections.slice(0, index).filter((s) => s.heading).length]
      : undefined,
  );

  return (
    <div className="prose-body text-ink">
      {article.sections.map((section, index) => {
        const heading = sectionHeadings[index];
        const repeats = section.quote ? quoteRepeatsText(article, section.quote) : false;

        return (
          <Fragment key={index}>
            <section
              aria-labelledby={heading?.id}
              className={index > 0 ? "mt-10 lg:mt-12" : undefined}
            >
              {heading ? (
                <h2 id={heading.id} className="display-md mb-4 scroll-mt-[calc(var(--header-h)+1.5rem)] text-ink">
                  <RichText text={heading.label} />
                </h2>
              ) : null}

              <RichParagraphs paragraphs={section.paragraphs} className="space-y-5" />

              {section.list && section.list.length > 0 ? (
                <ul role="list" className="mt-5 space-y-3">
                  {section.list.map((item, i) => (
                    <li
                      key={i}
                      className="relative pl-6 before:absolute before:top-[0.72em] before:left-0.5 before:size-[0.3125rem] before:rotate-45 before:bg-gold-500 before:content-['']"
                    >
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              ) : null}

              {section.quote ? (
                // A pull quote that repeats a sentence of the text is decoration for sighted
                // readers; a screen reader has just read those words.
                <figure aria-hidden={repeats || undefined} className="my-10 border-y border-gold-500/80 py-7 lg:my-12">
                  <blockquote className="display-md mx-auto max-w-[30ch] text-center text-forest-900 italic">
                    {/* No links in a pull quote: it may be hidden from assistive technology. */}
                    <RichText text={withoutLinks(section.quote)} />
                  </blockquote>
                </figure>
              ) : null}
            </section>
            {index === 0 && afterOpening ? afterOpening : null}
          </Fragment>
        );
      })}
    </div>
  );
}
