import { Suspense } from "react";
import { BrowseBand } from "@/components/listing/browse-band";
import { CategoryChips } from "@/components/listing/category-chips";
import { CollectionFeature } from "@/components/listing/collection-feature";
import { ListingBrowser } from "@/components/listing/listing-browser";
import { getCategoryChips, getFacetGroups, getFeaturePieces, toListing } from "@/components/listing/listing-data";
import { ListingHeader } from "@/components/listing/listing-header";
import { ListingView } from "@/components/listing/listing-view";
import { JsonLd } from "@/components/seo/json-ld";
import { getAllProducts, getCollection, getProductsByCollection } from "@/lib/catalog";
import { buildMetadata, collectionPageJsonLd, itemListJsonLd } from "@/lib/seo";
import type { CollectionSlug } from "@/lib/types";

const PATH = "/shop";
const TITLE = "All pieces";
const DESCRIPTION = "Jewelry and objects made around the symbols of Eastern tradition.";

/** The collection given the banner that breaks the grid after its second row (a merchandising choice). */
const FEATURED_COLLECTION: CollectionSlug = "himalayan";

export const metadata = buildMetadata({
  title: "Shop all jewelry and objects",
  description:
    "Every Kailaya piece in one place: jewelry and objects for the home, made around the symbols of Eastern tradition. Filter by intention, collection or price.",
  path: PATH,
});

/**
 * /shop — every piece, with filters and sort.
 *
 * The head (title, count, category chips) is static. The toolbar and grid read their state
 * from the query string in the browser; the Suspense fallback is the same listing in its
 * default state, so the prerendered HTML carries every product.
 */
export default function ShopPage() {
  const all = getAllProducts();
  const products = toListing(all);
  const groups = getFacetGroups({ withType: true });
  const collection = getCollection(FEATURED_COLLECTION);
  const collectionPieces = collection ? getProductsByCollection(collection.slug) : [];
  const feature = collection ? (
    <CollectionFeature
      collection={collection}
      count={collectionPieces.length}
      pieces={getFeaturePieces(collectionPieces)}
    />
  ) : undefined;

  return (
    <>
      <JsonLd
        data={[
          collectionPageJsonLd({ name: TITLE, description: DESCRIPTION, path: PATH }),
          itemListJsonLd(TITLE, products, PATH),
        ]}
      />

      <ListingHeader
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Shop", href: PATH },
        ]}
        title={TITLE}
        description={DESCRIPTION}
        count={products.length}
      >
        <CategoryChips chips={getCategoryChips(all)} current="all" />
      </ListingHeader>

      <Suspense fallback={<ListingView products={products} groups={groups} feature={feature} />}>
        <ListingBrowser products={products} groups={groups} feature={feature} />
      </Suspense>

      <BrowseBand />
    </>
  );
}
