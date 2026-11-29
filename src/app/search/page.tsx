import { Suspense, type ReactNode } from "react";
import { ProductCard } from "@/components/product/product-card";
import { getSearchLinks } from "@/components/search/search-data";
import { SearchResults, SearchResultsFallback } from "@/components/search/search-results";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getProductSummaries } from "@/lib/catalog";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Search",
  description: "Search the Kailaya catalogue by piece, stone, symbol or intention.",
  path: "/search",
  noindex: true,
});

/**
 * Search results. The shell — breadcrumb, title, the field at rest — is static; the query
 * lives in `?q=` and is read in the browser by <SearchResults>, never on the server.
 *
 * Every product card is rendered here, once, and handed to the client as a finished element:
 * the browser picks and orders them, and the catalog modules stay on the server.
 */
export default function SearchPage() {
  const links = getSearchLinks();
  const cards: Record<string, ReactNode> = {};
  for (const product of getProductSummaries()) {
    cards[product.slug] = <ProductCard product={product} />;
  }

  return (
    <div className="shell pt-3 pb-16 lg:pt-4 lg:pb-24">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Search" }]} />
      <div className="mt-4 lg:mt-6 lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-10">
        <h1 className="display-xl lg:col-span-4">Search</h1>
        <Suspense fallback={<SearchResultsFallback />}>
          <SearchResults links={links} cards={cards} />
        </Suspense>
      </div>
    </div>
  );
}
