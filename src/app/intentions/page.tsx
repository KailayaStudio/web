import Link from "next/link";

import { SymbolIcon } from "@/components/icons/symbols";
import { IconArrowRight } from "@/components/icons/ui";
import { intentionImage } from "@/components/intention/intention-data";
import { IntentionTile } from "@/components/intention/intention-tile";
import { Rail } from "@/components/intention/rail";
import { ProductCard } from "@/components/product/product-card";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getAllProducts, getIntentions, getProductsByIntention, toSummary } from "@/lib/catalog";
import { buildMetadata, collectionPageJsonLd, itemListJsonLd } from "@/lib/seo";

const TITLE = "Shop by intention";
const PATH = "/intentions";

const NUMBER_WORDS = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

/** "protection, abundance … and new beginnings" — straight from the catalog. */
function listOfNames(names: string[]): string {
  return names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : names.join("");
}

const DESCRIPTION = `Jewelry by what it is traditionally worn for: ${listOfNames(
  getIntentions().map((intention) => intention.name.toLowerCase()),
)}.`;

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  // The social card: the first intention's photograph.
  image: intentionImage(getIntentions()[0]).image,
});

const TILE_SIZES = "(min-width: 1024px) 25vw, 50vw";

export default function IntentionsPage() {
  const intentions = getIntentions();
  const pieceCount = getAllProducts().length;

  // One piece to begin with for each intention: the first whose primary intention it is.
  const starters = intentions
    .map((intention) => ({ intention, piece: getProductsByIntention(intention.slug)[0] }))
    .filter((entry) => Boolean(entry.piece));

  return (
    <>
      <div className="shell pt-3 pb-5 lg:pt-4 lg:pb-7">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: TITLE, href: PATH },
          ]}
        />
        <div className="mt-1 text-center lg:mt-0">
          <h1 className="display-xl">{TITLE}</h1>
          <p className="mt-2 font-display text-[1.1875rem] leading-snug text-ink-soft italic lg:mt-3 lg:display-sm">
            {NUMBER_WORDS[intentions.length] ?? intentions.length} wishes, and the pieces traditionally worn for
            each.
          </p>
        </div>
      </div>

      <ul role="list" aria-label="The intentions" className="grid grid-cols-2 gap-0.5 lg:grid-cols-4">
        {intentions.map((intention, index) => (
          <li key={intention.slug}>
            <IntentionTile intention={intention} sizes={TILE_SIZES} eager={index < 4} />
          </li>
        ))}
        <li className="on-dark relative flex aspect-[4/5] flex-col justify-end bg-forest-900 p-3.5 pb-4 text-bone sm:p-5 lg:p-6">
          <SymbolIcon name="endlessKnot" className="mb-2.5 size-7 text-gold-300 sm:mb-3 sm:size-9" />
          <h2 className="font-display text-[1.0625rem] leading-[1.22] italic sm:display-sm lg:display-md">
            Not sure which? Start with the symbols, or see everything.
          </h2>
          <div className="mt-4 flex flex-col items-start gap-3.5 sm:mt-5 sm:gap-4">
            <Link href="/shop" className="link-line text-bone max-sm:text-[0.6875rem]">
              <span className="figures">Shop all {pieceCount} pieces</span>
              <IconArrowRight className="size-3.5 self-center" />
            </Link>
            <Link href="/symbols" className="link-line text-bone max-sm:text-[0.6875rem]">
              Symbol glossary
              <IconArrowRight className="size-3.5 self-center" />
            </Link>
          </div>
        </li>
      </ul>

      <section aria-labelledby="first-pieces" className="shell section-y">
        <Rail
          label="A piece for each intention"
          heading={
            <div>
              <h2 id="first-pieces" className="display-lg">
                A piece for each intention
              </h2>
              <p className="mt-1.5 text-ink-soft">Where to begin, if you are choosing for the first time.</p>
            </div>
          }
          itemClassName="w-[44vw] sm:w-[30vw] lg:w-[calc((100%-3*1.25rem)/4.35)]"
          items={starters.map(({ intention, piece }) => ({
            key: intention.slug,
            node: (
              <div>
                <p className="eyebrow-sm mb-2 text-gold-700">For {intention.name.toLowerCase()}</p>
                <ProductCard product={toSummary(piece)} sizes="(min-width: 1024px) 23vw, (min-width: 640px) 30vw, 44vw" />
              </div>
            ),
          }))}
        />
      </section>

      <JsonLd
        data={[
          collectionPageJsonLd({ name: TITLE, description: DESCRIPTION, path: PATH }),
          itemListJsonLd(
            TITLE,
            intentions.map((intention) => ({ name: intention.name, href: `/intentions/${intention.slug}` })),
            PATH,
          ),
        ]}
      />
    </>
  );
}
