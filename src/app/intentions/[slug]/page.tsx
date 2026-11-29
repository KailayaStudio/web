import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { intentionImage, intentionTitle } from "@/components/intention/intention-data";
import { IntentionEdit } from "@/components/intention/intention-edit";
import { IntentionHeader } from "@/components/intention/intention-header";
import { IntentionStory } from "@/components/intention/intention-story";
import { IntentionTile } from "@/components/intention/intention-tile";
import { Rail } from "@/components/intention/rail";
import { JsonLd } from "@/components/seo/json-ld";
import { getCategories, getIntention, getIntentions, getProductsByIntention, toSummary } from "@/lib/catalog";
import { collectionPageJsonLd, buildMetadata, itemListJsonLd } from "@/lib/seo";
import type { Intention } from "@/lib/types";

export const ensureStatic = "navigation";

export function generateStaticParams() {
  return getIntentions().map((intention) => ({ slug: intention.slug }));
}

export async function generateMetadata({ params }: PageProps<"/intentions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const intention = getIntention(slug);
  if (!intention) return {};
  return buildMetadata({
    title: intentionTitle(intention),
    description: intention.summary,
    path: `/intentions/${intention.slug}`,
    image: intentionImage(intention).image,
  });
}

export default function IntentionPage({ params }: PageProps<"/intentions/[slug]">) {
  return (
    <Suspense fallback={<div aria-hidden="true" className="min-h-[70vh] bg-bone" />}>
      <IntentionView params={params} />
    </Suspense>
  );
}

async function IntentionView({ params }: Pick<PageProps<"/intentions/[slug]">, "params">) {
  const { slug } = await params;
  const intention = getIntention(slug);
  if (!intention) notFound();

  const pieces = getProductsByIntention(intention.slug);
  const summaries = pieces.map(toSummary);
  const present = new Set(pieces.map((piece) => piece.category));
  const categories = getCategories()
    .filter((category) => present.has(category.slug))
    .map(({ slug: categorySlug, name }) => ({ slug: categorySlug, name }));
  const path = `/intentions/${intention.slug}`;
  const title = intentionTitle(intention);

  return (
    <>
      <IntentionHeader intention={intention} />

      <section aria-label={`Pieces for ${intention.name.toLowerCase()}`} className="shell pt-6 pb-14 sm:pt-8 lg:pt-10 lg:pb-18">
        <IntentionEdit
          products={summaries}
          categories={categories}
          title={`Pieces for ${intention.name.toLowerCase()}`}
        />
      </section>

      <IntentionStory intention={intention} pieces={pieces} />

      <OtherIntentions current={intention} />

      <JsonLd
        data={[
          collectionPageJsonLd({
            name: title,
            description: intention.summary,
            path,
            image: intentionImage(intention).image,
          }),
          itemListJsonLd(title, pieces, path),
        ]}
      />
    </>
  );
}

function OtherIntentions({ current }: { current: Intention }) {
  const others = getIntentions().filter((intention) => intention.slug !== current.slug);

  return (
    <section aria-labelledby="other-intentions" className="section-y bg-sand">
      <div className="shell">
        <Rail
          label="Other intentions"
          heading={
            <h2 id="other-intentions" className="display-lg">
              Shop another intention
            </h2>
          }
          gapClassName="gap-2 lg:gap-3"
          itemClassName="w-[40vw] sm:w-[28vw] lg:w-[calc((100%-5*0.75rem)/6)]"
          items={others.map((intention) => ({
            key: intention.slug,
            node: (
              <IntentionTile
                intention={intention}
                size="sm"
                headingLevel="h3"
                sizes="(min-width: 1024px) 16vw, (min-width: 640px) 28vw, 40vw"
              />
            ),
          }))}
        />
      </div>
    </section>
  );
}
