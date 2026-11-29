import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AssuranceStrip } from "@/components/pdp/assurance-strip";
import { BuyColumn } from "@/components/pdp/buy-column";
import { CollectionTile } from "@/components/pdp/collection-tile";
import { PdpGallery } from "@/components/pdp/gallery";
import { JournalList } from "@/components/pdp/journal-list";
import { MeaningBand } from "@/components/pdp/meaning-band";
import { Particulars } from "@/components/pdp/particulars";
import { PdpSkeleton } from "@/components/pdp/pdp-skeleton";
import { RelatedProducts } from "@/components/pdp/related-products";
import { StickyColumn } from "@/components/pdp/sticky-column";
import { asIconName } from "@/components/pdp/symbol-icon-name";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import {
  getAllProducts,
  getArticlesByProduct,
  getCategory,
  getCollection,
  getIntention,
  getProduct,
  getProductImage,
  getRelatedProducts,
  getSymbol,
  toSummary,
} from "@/lib/catalog";
import { buildMetadata, productJsonLd } from "@/lib/seo";
import type { Intention, SymbolEntry } from "@/lib/types";

/** Every product page is produced in full at build time; an unknown slug is a real 404. */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return getAllProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};

  const main = getProductImage(product, "main") ?? product.images[0];
  return buildMetadata({
    title: product.seo?.title ?? `${product.name} — ${product.subtitle}`,
    description: product.seo?.description ?? product.summary,
    path: `/products/${product.slug}`,
    image: main,
  });
}

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <Suspense fallback={<PdpSkeleton />}>
      <ProductView params={params} />
    </Suspense>
  );
}

async function ProductView({ params }: Pick<PageProps<"/products/[slug]">, "params">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const collection = getCollection(product.collection);
  const category = getCategory(product.category);
  const intentions = product.intentions
    .map((intention) => getIntention(intention))
    .filter((intention): intention is Intention => Boolean(intention));
  const symbols = product.symbols
    .map((symbol) => getSymbol(symbol))
    .filter((symbol): symbol is SymbolEntry => Boolean(symbol));
  const related = getRelatedProducts(product, 4).map(toSummary);
  const articles = getArticlesByProduct(product.slug).slice(0, 2);

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    ...(category ? [{ name: category.name, href: `/shop/${category.slug}` }] : []),
    { name: product.name, href: `/products/${product.slug}` },
  ];

  return (
    <>
      <div className="shell">
        {/* One line on phones: the trail stays whole and the current page's name truncates. */}
        <Breadcrumbs
          items={crumbs}
          className="pt-3 pb-1.5 lg:pt-4 lg:pb-2 max-sm:[&_li]:shrink-0 max-sm:[&_li:last-child]:shrink max-sm:[&_li:last-child>span]:truncate max-sm:[&_ol]:flex-nowrap"
        />

        <div className="grid gap-y-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start lg:gap-x-12 xl:gap-x-16">
          <div className="-mx-[var(--shell-pad)] lg:mx-0">
            <PdpGallery product={product} mark={asIconName(symbols[0]?.icon)} />
          </div>
          <StickyColumn>
            <BuyColumn product={product} />
          </StickyColumn>
        </div>
      </div>

      <div className="mt-12 lg:mt-16">
        <AssuranceStrip />
      </div>

      <RelatedProducts products={related} collection={collection} />

      <MeaningBand product={product} symbols={symbols} />

      <div className="shell section-y">
        <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-14">
          <div className="lg:col-span-5">
            <Particulars
              product={product}
              collection={collection}
              category={category}
              intentions={intentions}
              symbols={symbols}
            />
          </div>
          <div className="lg:col-span-7">
            {articles.length > 0 ? (
              <JournalList articles={articles} />
            ) : collection ? (
              <CollectionTile collection={collection} />
            ) : null}
          </div>
        </div>
      </div>

      <JsonLd data={productJsonLd(product)} />
    </>
  );
}
