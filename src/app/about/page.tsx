/*
 * DRAFT COPY — every line of copy on this page (in src/components/about/content.ts) is a draft
 * for the brand to read and confirm before launch, the passage about the name above all
 * (`nameStory`): it says what the name is meant to evoke, and makes no claim about who chose
 * it, when or where. Counts come from the catalog; nothing about the company is invented.
 */

import Link from "next/link";
import { AssuranceStrip } from "@/components/about/assurance-strip";
import { ClosingBand } from "@/components/about/closing-band";
import {
  aboutMeta,
  assurances,
  closing,
  editorial,
  gifts,
  hero,
  materials,
  nameStory,
  principles,
  traditions,
  type CatalogCounts,
} from "@/components/about/content";
import { editorialFrame, isPublished, pickFrame, productFrame } from "@/components/about/frames";
import { PrinciplesBand } from "@/components/about/principles-band";
import { StoryHero } from "@/components/about/story-hero";
import { LINK_LINE, SplitHeading, StorySplit } from "@/components/about/story-split";
import { TraditionTiles } from "@/components/about/tradition-tiles";
import { SymbolIcon } from "@/components/icons/symbols";
import { IconArrowRight } from "@/components/icons/ui";
import { ProductCard } from "@/components/product/product-card";
import { JsonLd } from "@/components/seo/json-ld";
import { RichParagraphs, RichText } from "@/components/ui/rich-text";
import {
  getAllProducts,
  getCollection,
  getCollections,
  getProductsByCategory,
  getProductsByCollection,
  getProductsBySymbol,
  toSummary,
} from "@/lib/catalog";
import { buildMetadata, webPageJsonLd } from "@/lib/seo";

const PATH = "/about";

const counts: CatalogCounts = {
  pieces: getAllProducts().length,
  collections: getCollections().length,
};

/** The mountain, or the published dawn photograph until the mountain file lands. */
const heroFrame = () => pickFrame(editorialFrame(editorial.mountain), editorialFrame(editorial.heroWide));

export const metadata = buildMetadata({
  title: aboutMeta.title,
  description: aboutMeta.description(counts),
  path: PATH,
  image: heroFrame().image,
});

function TextLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className={LINK_LINE}>
      {label}
      <IconArrowRight className="size-3.5 self-center" />
    </Link>
  );
}

export default function AboutPage() {
  // Each frame names its editorial photograph first, then a catalog photograph telling the
  // same story, used only while the editorial file has not been delivered (see frames.ts).
  const heroPicture = heroFrame();
  const nameFrame = pickFrame(
    editorialFrame(editorial.ritual),
    productFrame(getProductsBySymbol("sacred-mountain")[0], "scene", "main"),
  );
  const materialsFrame = pickFrame(
    editorialFrame(editorial.materials),
    productFrame(getProductsBySymbol("jade")[0], "detail", "scene"),
  );
  // Gifts: the collection made for the people one keeps close, and its piece for two.
  const bonds = getCollection("sacred-bonds");
  const bondsPieces = getProductsByCollection("sacred-bonds");
  const giftFrame = pickFrame(
    editorialFrame(editorial.giftBox),
    productFrame(bondsPieces.find((piece) => piece.intentions[0] === "love-connection"), "scene", "main"),
  );
  const tiles = getCollections().map((collection) => {
    const pieces = getProductsByCollection(collection.slug);
    return {
      collection,
      count: pieces.length,
      frame: pickFrame(editorialFrame(collection.cover), productFrame(pieces[0], "scene", "main")),
    };
  });
  // Gift sets first; until their photographs exist, pieces from Sacred Bonds stand in, so the
  // row never shows empty frames. (The piece already pictured beside it is left out.)
  const giftSets = getProductsByCategory("gift-sets");
  const photographed = [...giftSets, ...bondsPieces]
    .filter((piece) => `/products/${piece.slug}` !== giftFrame.caption?.href)
    .map(toSummary)
    .filter((piece) => isPublished(piece.image.src));
  const giftRow = (photographed.length > 0 ? photographed : giftSets.map(toSummary)).slice(0, 3);

  return (
    <>
      <StoryHero
        image={heroPicture.image}
        eyebrow={hero.eyebrow}
        title={hero.title}
        standfirst={hero.standfirst}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: hero.eyebrow, href: PATH },
        ]}
      />

      <AssuranceStrip label="What to expect from the house" items={assurances(counts)} />

      {/* The name */}
      <StorySplit id="about-name" frame={nameFrame} icon="mountain" imageSide="left">
        <SymbolIcon name="mountain" className="mb-4 size-10 text-gold-600" />
        <SplitHeading id="about-name" eyebrow={nameStory.eyebrow} title={nameStory.title} />
        <RichParagraphs paragraphs={nameStory.paragraphs} className="mt-5 space-y-3.5 text-ink-soft" />
        <div className="mt-6">
          <TextLink {...nameStory.link} />
        </div>
      </StorySplit>

      <TraditionTiles
        title={traditions.title}
        lede={traditions.lede(counts)}
        link={traditions.link}
        tiles={tiles}
      />

      <PrinciplesBand eyebrow={principles.eyebrow} title={principles.title} items={principles.items(counts)} />

      {/* Materials */}
      <StorySplit
        id="about-materials"
        frame={materialsFrame}
        icon="crystal"
        imageSide="right"
        tone="sand"
        mobileRatio="3/2"
      >
        <SplitHeading id="about-materials" eyebrow={materials.eyebrow} title={materials.title} />
        <p className="mt-4 text-ink-soft">{materials.intro}</p>
        <dl className="mt-5 border-t border-line">
          {materials.rows.map((row) => (
            <div key={row.term} className="grid grid-cols-[7.5rem_1fr] gap-x-4 border-b border-line py-2.5 sm:grid-cols-[9rem_1fr]">
              <dt className="eyebrow-sm pt-0.5 text-ink">{row.term}</dt>
              <dd className="body-sm text-ink-soft">{row.detail}</dd>
            </div>
          ))}
        </dl>
        <p className="body-sm mt-4 text-ink-soft">
          <RichText text={materials.outro} />
        </p>
        <div className="mt-5">
          <TextLink {...materials.link} />
        </div>
      </StorySplit>

      {/* Made to be given */}
      <StorySplit
        id="about-gifts"
        frame={giftFrame}
        icon="endlessKnot"
        imageSide="left"
        bodyClassName="max-w-[38rem]"
      >
        <SplitHeading id="about-gifts" eyebrow={gifts.eyebrow} title={gifts.title} />
        <p className="mt-4 text-ink-soft">{gifts.body(bonds?.name)}</p>
        {giftRow.length > 0 ? (
          <ul
            role="list"
            className="no-scrollbar -mx-(--shell-pad) mt-4.5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-(--shell-pad) px-(--shell-pad) py-1.5 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0"
          >
            {giftRow.map((product) => (
              <li key={product.slug} className="w-[44vw] shrink-0 snap-start sm:w-[30vw] lg:w-auto">
                <ProductCard product={product} sizes="(min-width: 1024px) 13vw, (min-width: 640px) 30vw, 44vw" />
              </li>
            ))}
          </ul>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
          <TextLink {...gifts.link} />
          {bonds ? <TextLink href={`/collections/${bonds.slug}`} label={gifts.collectionLink(bonds.name)} /> : null}
        </div>
      </StorySplit>

      <ClosingBand {...closing} />

      <JsonLd
        data={webPageJsonLd("AboutPage", {
          name: aboutMeta.title,
          description: aboutMeta.description(counts),
          path: PATH,
          image: heroPicture.image,
        })}
      />
    </>
  );
}
