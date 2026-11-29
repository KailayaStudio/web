import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BrowseBand } from "@/components/listing/browse-band";
import { CategoryStory } from "@/components/listing/category-story";
import { ListingBrowser } from "@/components/listing/listing-browser";
import { getFacetGroups, toListing } from "@/components/listing/listing-data";
import { ListingHeader } from "@/components/listing/listing-header";
import { ListingView } from "@/components/listing/listing-view";
import { SiblingLinks } from "@/components/listing/sibling-links";
import { JsonLd } from "@/components/seo/json-ld";
import { getCategories, getCategory, getProductsByCategory } from "@/lib/catalog";
import { buildMetadata, collectionPageJsonLd, itemListJsonLd } from "@/lib/seo";

/** Every category is prerendered; an unknown one is a real 404. */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return getCategories().map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[category]">): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  const count = getProductsByCategory(category.slug).length;
  return buildMetadata({
    title: category.title,
    description: `${category.summary} ${count} ${count === 1 ? "piece" : "pieces"}, each with the story of its symbol.`,
    path: `/shop/${category.slug}`,
  });
}

/** /shop/[category] — one product type, with filters and sort. */
export default function CategoryPage({ params }: PageProps<"/shop/[category]">) {
  return (
    <Suspense fallback={<CategorySkeleton />}>
      <CategoryListing params={params} />
    </Suspense>
  );
}

async function CategoryListing({ params }: Pick<PageProps<"/shop/[category]">, "params">) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const path = `/shop/${category.slug}`;
  const products = toListing(getProductsByCategory(category.slug));
  const groups = getFacetGroups({ withType: false });
  const siblings = [
    { name: "All pieces", href: "/shop" },
    ...getCategories().map((entry) => ({ name: entry.name, href: `/shop/${entry.slug}` })),
  ];

  return (
    <>
      <JsonLd
        data={[
          collectionPageJsonLd({ name: category.name, description: category.summary, path }),
          itemListJsonLd(category.name, products, path),
        ]}
      />

      <ListingHeader
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Shop", href: "/shop" },
          { name: category.name, href: path },
        ]}
        title={category.name}
        description={category.summary}
        count={products.length}
      >
        <SiblingLinks links={siblings} current={path} />
      </ListingHeader>

      <Suspense fallback={<ListingView products={products} groups={groups} />}>
        <ListingBrowser products={products} groups={groups} />
      </Suspense>

      <CategoryStory category={category} />
      <BrowseBand />
    </>
  );
}

/** What a navigation shows for the instant before the category's own static page arrives. */
function CategorySkeleton() {
  return (
    <div aria-hidden="true" className="shell pt-12 pb-20">
      <div className="h-10 w-56 bg-sand" />
      <div className="mt-4 h-4 w-80 max-w-full bg-sand" />
      <div className="mt-24 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:gap-x-5 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="aspect-[4/5] bg-sand" />
        ))}
      </div>
    </div>
  );
}
