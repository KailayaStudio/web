import Link from "next/link";
import { IconArrowRight } from "@/components/icons/ui";
import { RichText } from "@/components/ui/rich-text";
import type { Article } from "@/lib/types";
import { ArticleCover } from "./article-cover";
import { StoryMeta } from "./story-meta";
import { articleIcon, getStoryImage, withoutLinks } from "./journal-data";

/**
 * The newest story (or the newest in the chosen topic) as a feature banner: the cover on
 * the left, a compact forest panel on the right with topic, title, standfirst and date.
 * The whole banner is one link (the title, stretched).
 */
export function LeadArticle({
  article,
  label,
  preload = false,
}: {
  article: Article;
  /** Small kicker before the topic, e.g. "Latest". */
  label?: string;
  preload?: boolean;
}) {
  return (
    <article className="group relative grid lg:grid-cols-12">
      <ArticleCover
        image={getStoryImage(article).image}
        alt=""
        sizes="(min-width: 1472px) 860px, (min-width: 1024px) 58vw, 100vw"
        icon={articleIcon(article)}
        preload={preload}
        loading={preload ? undefined : "eager"}
        quality={85}
        zoom
        iconClassName="w-[11%]"
        className="lg:col-span-7"
      />

      <div className="on-dark flex flex-col justify-center bg-forest-900 px-5 py-7 text-bone sm:px-10 sm:py-10 lg:col-span-5 lg:px-12 xl:px-16">
        <p className="eyebrow text-gold-300">
          {label ? (
            <>
              {label}
              <span aria-hidden="true" className="mx-2 text-gold-300/60">
                ·
              </span>
            </>
          ) : null}
          {article.topic}
        </p>
        <h2 className="display-md mt-3 max-w-[24ch]">
          <Link
            href={`/journal/${article.slug}`}
            className="outline-hidden decoration-1 underline-offset-[0.18em] after:absolute after:inset-0 after:content-[''] group-hover:underline focus-visible:after:outline focus-visible:after:outline-1 focus-visible:after:outline-offset-4 focus-visible:after:outline-gold-300"
          >
            <RichText text={withoutLinks(article.title)} />
          </Link>
        </h2>
        <p className="mt-3 max-w-[48ch] text-bone/80 lg:mt-4">
          <RichText text={withoutLinks(article.excerpt)} />
        </p>
        <StoryMeta article={article} className="body-sm mt-4 text-bone/70" />
        <span aria-hidden="true" className="link-line mt-6 self-start text-bone lg:mt-8">
          Read the story
          <IconArrowRight className="size-3.5 self-center" />
        </span>
      </div>
    </article>
  );
}
