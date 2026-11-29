import Link from "next/link";
import { Price } from "@/components/product/price";
import { NativeTerm } from "@/components/ui/native-term";
import { RichParagraphs, RichText } from "@/components/ui/rich-text";
import { getCollection, getIntention, toSummary } from "@/lib/catalog";
import { site } from "@/lib/site";
import type { Intention, Product } from "@/lib/types";
import { BuyBox } from "./buy-box";
import { pdpCopy } from "./copy";
import { IconClock, IconGift, IconStone } from "./icons";
import { BulletList, PdpAccordion, type PdpAccordionItem } from "./pdp-accordion";

/** The id of the meaning band further down the page, which the accordion links to. */
export const MEANING_ANCHOR = "the-meaning";

/**
 * The right-hand column above the fold: what it is, what it costs, the form, three
 * honest lines about what happens next, and the information rows.
 */
export function BuyColumn({ product }: { product: Product }) {
  const collection = getCollection(product.collection);
  const intentions = product.intentions
    .map((slug) => getIntention(slug))
    .filter((intention): intention is Intention => Boolean(intention));

  const checkoutOpen: boolean = site.commerce.checkoutEnabled;
  // Only where the product copy itself says the material varies.
  const variesNaturally = [...product.materials, ...product.description].some((line) =>
    /\bvar(?:y|ies)\b/i.test(line),
  );

  return (
    <div>
      {collection ? (
        <Link
          href={`/collections/${collection.slug}`}
          // 24px of type, a 44px target: the hit area reaches past the line above and below.
          className="eyebrow-sm link-draw relative inline-flex min-h-6 items-center text-gold-700 after:absolute after:-inset-x-1 after:-inset-y-2.5 after:content-['']"
        >
          {collection.name} collection
        </Link>
      ) : null}

      <h1 className="display-md mt-1.5">{product.name}</h1>
      {product.nativeName ? (
        <p className="mt-1 text-ink-soft">
          <NativeTerm native={product.nativeName} gloss />
        </p>
      ) : null}

      <p className="mt-3 text-xl leading-none font-semibold">
        <Price amount={product.price} />
      </p>

      {product.summary ? (
        <p className="mt-4 text-ink-soft">
          <RichText text={product.summary} />
        </p>
      ) : null}

      <dl className="body-sm mt-4 grid grid-cols-[5.25rem_1fr] gap-x-3 gap-y-1.5">
        {product.subtitle ? (
          <>
            <dt className="eyebrow-sm pt-px text-ink-soft">{product.category === "gift-sets" ? "In the set" : "Made of"}</dt>
            <dd>{product.subtitle}</dd>
          </>
        ) : null}
        {intentions.length > 0 ? (
          <>
            <dt className="eyebrow-sm pt-px text-ink-soft">For</dt>
            <dd>
              {intentions.map((intention, index) => (
                <span key={intention.slug}>
                  {index > 0 ? ", " : null}
                  <Link href={`/intentions/${intention.slug}`} className="link-text">
                    {intention.name}
                  </Link>
                </span>
              ))}
            </dd>
          </>
        ) : null}
      </dl>

      <BuyBox product={toSummary(product)} className="mt-6" />

      <ul className="body-sm mt-5 space-y-2 text-ink-soft">
        <li className="flex gap-3">
          <IconGift className="size-5 shrink-0 text-gold-600" />
          <span className="pt-px">{pdpCopy.packaging.assurance}</span>
        </li>
        {variesNaturally ? (
          <li className="flex gap-3">
            <IconStone className="size-5 shrink-0 text-gold-600" />
            <span className="pt-px">{pdpCopy.naturalVariation}</span>
          </li>
        ) : null}
        {!checkoutOpen ? (
          <li className="flex gap-3">
            <IconClock className="size-5 shrink-0 text-gold-600" />
            <span className="pt-px">{pdpCopy.checkoutSoon}</span>
          </li>
        ) : null}
      </ul>

      <PdpAccordion items={accordionItems(product)} className="mt-7" />
    </div>
  );
}

function accordionItems(product: Product): PdpAccordionItem[] {
  const items: PdpAccordionItem[] = [];
  const { meaning } = product;

  if (product.description.length > 0) {
    items.push({
      id: "description",
      title: "Description",
      defaultOpen: true,
      content: <RichParagraphs paragraphs={product.description} className="space-y-3" />,
    });
  }

  if (meaning.body.length > 0) {
    items.push({
      id: "meaning",
      title: "The meaning",
      content: (
        <>
          {meaning.title ? <p className="title-sans text-ink">{meaning.title}</p> : null}
          <p>
            <RichText text={meaning.body[0]} />
          </p>
          {meaning.body.length > 1 ? (
            <p>
              <a href={`#${MEANING_ANCHOR}`} className="link-text text-ink">
                Read the whole story
              </a>
            </p>
          ) : null}
        </>
      ),
    });
  }

  if (product.materials.length > 0 || product.dimensions.length > 0) {
    items.push({
      id: "materials",
      title: "Materials & dimensions",
      content: (
        <>
          {product.materials.length > 0 ? (
            <div>
              <p className="eyebrow-sm mb-1.5 text-ink">Materials</p>
              <BulletList items={product.materials} />
            </div>
          ) : null}
          {product.dimensions.length > 0 ? (
            <div>
              <p className="eyebrow-sm mb-1.5 text-ink">Dimensions</p>
              <BulletList items={product.dimensions} />
            </div>
          ) : null}
        </>
      ),
    });
  }

  if (product.ritual) {
    items.push({
      id: "how-to-wear",
      title: product.category === "home-living" ? "How to use it" : "How to wear it",
      content: (
        <p>
          <RichText text={product.ritual} />
        </p>
      ),
    });
  }

  if (product.care.length > 0) {
    items.push({
      id: "care",
      title: "Care",
      content: (
        <>
          <BulletList items={product.care} />
          <p>
            <Link href="/care" className="link-text text-ink">
              The care guide
            </Link>
          </p>
        </>
      ),
    });
  }

  if (product.includes && product.includes.length > 0) {
    items.push({
      id: "included",
      title: "What’s included",
      content: <BulletList items={product.includes} />,
    });
  }

  if (product.options.length > 0) {
    items.push({
      id: "sizing",
      title: "Sizing",
      content: (
        <>
          {product.options.map((option) => (
            <div key={option.name}>
              <p className="eyebrow-sm mb-1.5 text-ink">{option.name}</p>
              <BulletList items={option.values} className="figures" />
              {option.hint ? <p className="mt-2">{option.hint}</p> : null}
            </div>
          ))}
          <p>
            <Link href="/size-guide" className="link-text text-ink">
              The size guide
            </Link>
          </p>
        </>
      ),
    });
  }

  return items;
}
