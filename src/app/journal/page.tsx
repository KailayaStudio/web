import { ArticleCard } from "@/components/journal/article-card";
import { GlossaryTile } from "@/components/journal/glossary-tile";
import { JournalBrowser, type JournalEntry } from "@/components/journal/journal-browser";
import {
  getJournalProducts,
  getJournalTopics,
  getShareImage,
  topicSlug,
} from "@/components/journal/journal-data";
import { LeadArticle } from "@/components/journal/lead-article";
import { ProductGrid } from "@/components/product/product-grid";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { SectionHeading } from "@/components/ui/section-heading";
import { getArticles, toSummary } from "@/lib/catalog";
import { buildMetadata, collectionPageJsonLd, itemListJsonLd, plainText } from "@/lib/seo";

const TITLE = "Journal";
const DESCRIPTION =
  "Plain guides to the symbols, stones and customs behind our jewelry: where each one comes from, what it has meant, and how it is worn.";

const newest = getArticles()[0];

export const metadata = buildMetadata({
  title: "Journal: symbols, materials and practice",
  description: DESCRIPTION,
  path: "/journal",
  image: newest ? getShareImage(newest) : undefined,
});

export default function JournalPage() {
  const articles = getArticles();
  const topics = getJournalTopics(articles);
  const pieces = getJournalProducts(4).map(toSummary);

  const entries: JournalEntry[] = articles.map((article) => ({
    slug: article.slug,
    topic: topicSlug(article.topic),
    lead: (
      <LeadArticle
        article={article}
        label={article.slug === newest?.slug ? "Latest" : undefined}
        preload={article.slug === newest?.slug}
      />
    ),
    card: <ArticleCard article={article} as="h2" />,
  }));

  return (
    <>
      <div className="shell pt-3 lg:pt-4">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: TITLE, href: "/journal" }]} />

        <div className="mt-2 lg:mt-3">
          <JournalBrowser
            heading={
              <>
                <h1 className="display-xl">{TITLE}</h1>
                <p className="mt-2 max-w-[60ch] text-ink-soft">
                  Notes on the symbols, materials and practices behind the pieces.
                </p>
              </>
            }
            topics={topics}
            entries={entries}
            promo={<GlossaryTile />}
          />
        </div>
      </div>

      {pieces.length > 0 ? (
        <section aria-labelledby="journal-pieces" className="shell section-y">
          <SectionHeading
            align="center"
            title={<span id="journal-pieces">Pieces from the journal</span>}
            lede="The jewelry and objects these stories are written around."
            action={{ label: "Shop all pieces", href: "/shop" }}
            className="mb-8 gap-y-4 lg:mb-10"
          />
          <ProductGrid products={pieces} />
        </section>
      ) : null}

      <JsonLd
        data={[
          collectionPageJsonLd({
            name: TITLE,
            description: DESCRIPTION,
            path: "/journal",
            image: newest ? getShareImage(newest) : undefined,
          }),
          itemListJsonLd(
            TITLE,
            articles.map((article) => ({ name: plainText(article.title), href: `/journal/${article.slug}` })),
            "/journal",
          ),
        ]}
      />
    </>
  );
}
