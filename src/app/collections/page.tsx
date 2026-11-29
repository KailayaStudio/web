import { coverImage } from "@/components/collection/collection-art";
import { CollectionTile } from "@/components/collection/collection-tile";
import { IntentionsBand } from "@/components/collection/intentions-band";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getAllProducts, getCollections, getIntentions, getProductsByCollection } from "@/lib/catalog";
import { buildMetadata, collectionPageJsonLd, itemListJsonLd } from "@/lib/seo";

const PATH = "/collections";
const TITLE = "The collections";

function listNames(names: string[]): string {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

function describe(): string {
  const names = getCollections().map((collection) => collection.name);
  return `Jewelry rooted in Eastern symbolism, in ${names.length} collections: ${listNames(names)}. Each draws on one tradition and is marked by one symbol.`;
}

export const metadata = buildMetadata({ title: TITLE, description: describe(), path: PATH });

const TILE_SIZES = "(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 84vw";

export default function CollectionsPage() {
  const collections = getCollections();
  const pieceTotal = getAllProducts().length;

  return (
    <>
      <header className="shell pt-3 pb-6 lg:pt-4 lg:pb-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Collections", href: PATH },
          ]}
        />
        <div className="mt-3 flex flex-col gap-x-12 gap-y-3 md:flex-row md:items-end md:justify-between lg:mt-4">
          <h1 className="display-xl">{TITLE}</h1>
          <p className="max-w-[44ch] text-ink-soft md:pb-1.5 md:text-right">
            {pieceTotal} pieces in {collections.length} collections. Each draws on one Eastern tradition and is marked by
            one symbol.
          </p>
        </div>
      </header>

      <section aria-label="All collections" className="shell pb-10 lg:pb-16">
        {/* Phones: a swipeable rail, one tile and a peek of the next. From `sm`: a grid. */}
        <ul
          role="list"
          className="no-scrollbar -mx-(--shell-pad) flex snap-x snap-mandatory scroll-px-(--shell-pad) gap-3 overflow-x-auto px-(--shell-pad) sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-4 sm:gap-y-7 sm:overflow-visible sm:px-0 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-9"
        >
          {collections.map((collection, index) => {
            const products = getProductsByCollection(collection.slug);
            const fromPrice = products.length > 0 ? Math.min(...products.map((p) => p.price)) : undefined;
            return (
              <li key={collection.slug} className="w-[84%] min-w-0 shrink-0 snap-start sm:w-auto">
                <CollectionTile
                  collection={collection}
                  cover={coverImage(collection, products)}
                  pieceCount={products.length}
                  fromPrice={fromPrice}
                  sizes={TILE_SIZES}
                  eager={index < 3}
                />
              </li>
            );
          })}
        </ul>
      </section>

      <IntentionsBand intentions={getIntentions()} />

      <JsonLd
        data={[
          collectionPageJsonLd({ name: TITLE, description: describe(), path: PATH }),
          itemListJsonLd(
            TITLE,
            collections.map((collection) => ({ name: collection.name, href: `/collections/${collection.slug}` })),
            PATH,
          ),
        ]}
      />
    </>
  );
}
