import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { IconArrowRight } from "@/components/icons/ui";
import { ArticleBody, getArticleHeadings } from "@/components/journal/article-body";
import { ArticleCard } from "@/components/journal/article-card";
import { ArticleCover } from "@/components/journal/article-cover";
import { StoryMeta } from "@/components/journal/story-meta";
import { ArticleToc } from "@/components/journal/article-toc";
import {
  articleIcon,
  getArticleSymbols,
  getNextArticles,
  getShareImage,
  getStoryImage,
  getStoryProducts,
  topicSlug,
  withoutLinks,
} from "@/components/journal/journal-data";
import { StoryRail, StoryStrip } from "@/components/journal/story-rail";
import { StorySymbols } from "@/components/journal/story-symbols";
import { ProductGrid } from "@/components/product/product-grid";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { RichText } from "@/components/ui/rich-text";
import { SectionHeading } from "@/components/ui/section-heading";
import { getArticle, getArticles, getCategory, getCollection, toSummary } from "@/lib/catalog";
import { articleJsonLd, buildMetadata, plainText } from "@/lib/seo";
import type { Article, Product } from "@/lib/types";

export const ensureStatic = "navigation";

export function generateStaticParams() {
  return getArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return buildMetadata({
    title: plainText(article.title),
    description: article.excerpt,
    path: `/journal/${article.slug}`,
    image: getShareImage(article),
    type: "article",
    publishedTime: article.publishedAt,
  });
}

export default function JournalArticlePage({ params }: PageProps<"/journal/[slug]">) {
  return (
    <Suspense fallback={<ArticleFallback />}>
      <ArticleView params={params} />
    </Suspense>
  );
}

function ArticleFallback() {
  return (
    <div className="shell pt-14 pb-24" aria-hidden="true">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="h-48 bg-sand/60 lg:col-span-5" />
        <div className="aspect-[3/2] bg-sand lg:col-span-7" />
      </div>
    </div>
  );
}

const SHOP_ANCHOR = "shop-the-story";

async function ArticleView({ params }: Pick<PageProps<"/journal/[slug]">, "params">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const headings = getArticleHeadings(article);
  const toc = headings.length >= 3 ? headings.map((h) => ({ id: h.id, label: plainText(h.label) })) : null;
  const { featured, all } = getStoryProducts(article, 4);
  const pieces = featured.map(toSummary);
  const cover = getStoryImage(article);
  const topic = topicSlug(article.topic);

  return (
    <>
      <article data-article>
        <header className="shell pt-3 lg:pt-4">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Journal", href: "/journal" },
              { name: plainText(article.title), href: `/journal/${article.slug}` },
            ]}
            className="[&_li:last-child]:max-sm:hidden [&_li:nth-last-child(2)>span[aria-hidden]]:max-sm:hidden"
          />

          <div className="mt-3 grid gap-y-6 lg:mt-5 lg:grid-cols-12 lg:items-center lg:gap-x-10">
            <div className="lg:col-span-5 lg:py-4">
              <Link
                href={`/journal?topic=${topic}`}
                className="eyebrow relative inline-flex min-h-11 items-center text-gold-700 transition-colors duration-300 ease-soft hover:text-ink lg:min-h-0"
              >
                {article.topic}
              </Link>
              <h1 className="display-xl max-w-[22ch] lg:mt-2">
                <RichText text={withoutLinks(article.title)} />
              </h1>
              <p className="prose-serif mt-4 max-w-[42ch] text-ink-soft">
                <RichText text={article.excerpt} />
              </p>
              <StoryMeta article={article} className="body-sm mt-5 text-ink-soft" />
            </div>

            <figure className="max-lg:-mx-(--shell-pad) lg:col-span-7">
              <ArticleCover
                image={cover.image}
                sizes="(min-width: 1472px) 820px, (min-width: 1024px) 58vw, 100vw"
                preload
                quality={85}
                icon={articleIcon(article)}
                iconClassName="w-[11%]"
              />
              {/* The caption describes the story's own photograph, so it appears only with it (not
                  with a piece standing in). It repeats the image's alt text: screen readers skip it. */}
              {cover.isCover ? (
                <figcaption aria-hidden="true" className="body-sm mt-2.5 text-ink-soft max-lg:px-(--shell-pad)">
                  {cover.image.alt}
                </figcaption>
              ) : null}
            </figure>
          </div>
        </header>

        <div className="shell mt-10 lg:mt-16 lg:grid lg:grid-cols-12 lg:gap-x-10">
          {toc ? (
            <div className="hidden lg:col-span-3 lg:block">
              <ArticleToc items={toc} className="sticky top-[calc(var(--header-h)+2.5rem)]" />
            </div>
          ) : null}
          <div className={toc ? "lg:col-span-9 xl:col-span-6" : "lg:col-span-9 lg:col-start-2 xl:col-span-6 xl:col-start-4"}>
            <div className="max-w-[68ch]">
              <ArticleBody
                article={article}
                afterOpening={
                  <StoryStrip products={pieces} shopAnchor={SHOP_ANCHOR} className="my-8 xl:hidden" />
                }
              />
              <p className="body-sm mt-12 border-t border-line pt-5 text-ink-soft">
                Filed under{" "}
                <Link href={`/journal?topic=${topic}`} className="link-text text-ink">
                  {article.topic}
                </Link>
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                <StoryMeta article={article} as="span" />
              </p>
            </div>
          </div>
          <div className="hidden xl:col-span-3 xl:block">
            <div className="sticky top-[calc(var(--header-h)+2.5rem)]">
              <StoryRail products={pieces} shopAnchor={SHOP_ANCHOR} />
            </div>
          </div>
        </div>
      </article>

      {all.length > 0 ? (
        <section
          id={SHOP_ANCHOR}
          aria-labelledby={`${SHOP_ANCHOR}-title`}
          className="shell section-y scroll-mt-[var(--header-h)]"
        >
          <SectionHeading
            align="center"
            title={<span id={`${SHOP_ANCHOR}-title`}>Shop the story</span>}
            lede={shopLede(featured, all)}
            action={shopLink(featured)}
            className="mb-8 lg:mb-10"
          />
          <ProductGrid products={all.map(toSummary)} />
        </section>
      ) : null}

      <StorySymbols symbols={getArticleSymbols(article)} />

      <ContinueReading article={article} />

      <JsonLd data={articleJsonLd(article)} />
    </>
  );
}

/** Most common value, if it accounts for at least half the list. */
function majority<T>(values: T[]): T | undefined {
  const counts = new Map<T, number>();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  const [top] = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  return top && top[1] * 2 >= values.length ? top[0] : undefined;
}

/** Where "Shop the story" leads on: the collection most of the pieces share, else their category, else the shop. */
function shopLink(featured: Product[]): { label: string; href: string } {
  const collection = getCollection(majority(featured.map((p) => p.collection)) ?? "");
  if (collection) return { label: `The ${collection.name} collection`, href: `/collections/${collection.slug}` };
  const category = getCategory(majority(featured.map((p) => p.category)) ?? "");
  if (category) return { label: `Shop ${category.name.toLowerCase()}`, href: `/shop/${category.slug}` };
  return { label: "Shop all pieces", href: "/shop" };
}

/** One line under "Shop the story", saying honestly where any extra pieces come from. */
function shopLede(featured: Product[], all: Product[]): string {
  const extras = all.slice(featured.length);
  if (extras.length === 0) return "The pieces this story is written around.";
  const collections = new Set(featured.map((p) => p.collection));
  const sameCollection = extras.every((p) => collections.has(p.collection));
  return sameCollection
    ? `The pieces this story is written around, and more from the same ${collections.size > 1 ? "collections" : "collection"}.`
    : "The pieces this story is written around, and pieces related to them.";
}

function ContinueReading({ article }: { article: Article }) {
  const next = getNextArticles(article, 2);
  if (next.length === 0) return null;

  return (
    <section aria-labelledby="continue-reading" className="shell section-y">
      <div className="grid gap-y-6 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-10 lg:grid-cols-3 lg:gap-x-6">
        <div className="sm:col-span-2 lg:col-span-1 lg:pr-10">
          <p className="eyebrow text-gold-700">The journal</p>
          <h2 id="continue-reading" className="display-lg mt-2">
            Continue reading
          </h2>
          <p className="mt-3 max-w-[36ch] text-ink-soft">
            More on the symbols, materials and practices behind the pieces.
          </p>
          <Link href="/journal" className="link-line mt-5">
            All stories
            <IconArrowRight className="size-3.5 self-center" />
          </Link>
        </div>
        {next.map((story) => (
          <ArticleCard key={story.slug} article={story} />
        ))}
      </div>
    </section>
  );
}
