import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { bannerArt, coverImage, featureImage } from "@/components/collection/collection-art";
import { BANNER_HEIGHT, CollectionBanner } from "@/components/collection/collection-banner";
import { CollectionPieces } from "@/components/collection/collection-pieces";
import { CollectionRail } from "@/components/collection/collection-rail";
import { CollectionStory } from "@/components/collection/collection-story";
import { CollectionSymbols } from "@/components/collection/collection-symbols";
import { JsonLd } from "@/components/seo/json-ld";
import { Reveal } from "@/components/ui/reveal";
import { getCollection, getCollections, getProductsByCollection, getSymbol, toSummary } from "@/lib/catalog";
import { buildMetadata, collectionPageJsonLd, itemListJsonLd } from "@/lib/seo";
import type { Collection, SymbolEntry } from "@/lib/types";

export const ensureStatic = "navigation";

export function generateStaticParams() {
  return getCollections().map((collection) => ({ slug: collection.slug }));
}

const pathOf = (collection: Collection) => `/collections/${collection.slug}`;
const titleOf = (collection: Collection) => `${collection.name} collection`;

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();
  return buildMetadata({
    title: titleOf(collection),
    description: collection.summary,
    path: pathOf(collection),
    image: bannerArt(collection, getProductsByCollection(collection.slug)).images[0],
  });
}

export default function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  return (
    <Suspense fallback={<div aria-hidden="true" className={`bg-forest-900 ${BANNER_HEIGHT}`} />}>
      <CollectionView params={params} />
    </Suspense>
  );
}

/** The symbols carried by the collection's pieces, each once, in the order the pieces carry them. */
function symbolsOf(products: ReturnType<typeof getProductsByCollection>): SymbolEntry[] {
  const seen = new Set<string>();
  const out: SymbolEntry[] = [];
  for (const product of products) {
    for (const slug of product.symbols) {
      if (seen.has(slug)) continue;
      seen.add(slug);
      const symbol = getSymbol(slug);
      if (symbol) out.push(symbol);
    }
  }
  return out;
}

async function CollectionView({ params }: Pick<PageProps<"/collections/[slug]">, "params">) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const products = getProductsByCollection(collection.slug);
  const banner = bannerArt(collection, products);
  const feature = featureImage(
    products,
    banner.images.map((image) => image.src),
  );
  const others = getCollections()
    .filter((other) => other.slug !== collection.slug)
    .map((other) => {
      const pieces = getProductsByCollection(other.slug);
      return { collection: other, cover: coverImage(other, pieces), pieceCount: pieces.length };
    });

  return (
    <>
      <CollectionBanner collection={collection} images={banner.images} />

      <CollectionPieces
        collection={collection}
        products={products.map(toSummary)}
        feature={feature ? { image: feature.image, product: feature.product } : undefined}
      />

      <Reveal>
        <CollectionStory collection={collection} />
      </Reveal>

      <Reveal>
        <CollectionSymbols collection={collection} symbols={symbolsOf(products)} />
      </Reveal>

      <Reveal>
        <CollectionRail items={others} title="More collections" />
      </Reveal>

      <JsonLd
        data={[
          collectionPageJsonLd({
            name: titleOf(collection),
            description: collection.summary,
            path: pathOf(collection),
            image: banner.images[0],
          }),
          products.length > 0 && itemListJsonLd(titleOf(collection), products, pathOf(collection)),
        ]}
      />
    </>
  );
}
