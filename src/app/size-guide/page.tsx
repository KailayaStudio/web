import { HairlineTable, Prose, RuleList, Steps } from "@/components/policy/blocks";
import { NecklineDiagram } from "@/components/policy/neckline-diagram";
import { PolicyPage, PolicySection } from "@/components/policy/policy-page";
import { JumpCards, ProductStrip } from "@/components/policy/visuals";
import { JsonLd } from "@/components/seo/json-ld";
import { getProduct, getProductImage, getProductsByCategory, toSummary } from "@/lib/catalog";
import { buildMetadata, webPageJsonLd } from "@/lib/seo";
import type { CategorySlug, ProductImage } from "@/lib/types";

const PATH = "/size-guide";
const TITLE = "Size guide";
const DESCRIPTION =
  "Bracelet sizes measured around the inside, a US ring size chart from 5 to 10 with inside diameters and circumferences, and where each necklace length sits.";

export const metadata = buildMetadata({
  title: "Size guide: bracelets, rings & necklaces",
  description: DESCRIPTION,
  path: PATH,
});

/* ------------------------------------------------------------------ *
 * The measurements
 * ------------------------------------------------------------------ */

/** Inner circumference of each bracelet size, and the wrists it suits (wrist + 1 to 2 cm). */
const BRACELET_SIZES: Array<[size: string, inside: string, wrist: string]> = [
  ["Small", "15 cm · 5.9 in", "13–14 cm"],
  ["Medium", "16.5 cm · 6.5 in", "14.5–15.5 cm"],
  ["Large", "18 cm · 7.1 in", "16–17 cm"],
];

/** US ring sizes: inside diameter and inside circumference, in millimetres. */
const RING_SIZES: Array<[us: string, diameter: string, circumference: string]> = [
  ["5", "15.7", "49.3"],
  ["6", "16.5", "51.9"],
  ["7", "17.3", "54.4"],
  ["8", "18.1", "57.0"],
  ["9", "18.9", "59.5"],
  ["10", "19.8", "62.1"],
];

/** Necklace lengths, and where each falls on most people. */
const NECKLACE_LENGTHS: Array<{ cm: number; inches: number; sits: string }> = [
  { cm: 40, inches: 16, sits: "Close, at the base of the neck." },
  { cm: 45, inches: 18, sits: "Just below the collarbone." },
  { cm: 50, inches: 20, sits: "A little below the collarbone, at the neckline of an open collar." },
  { cm: 60, inches: 24, sits: "At the breastbone." },
  { cm: 70, inches: 28, sits: "Low on the chest: over knitwear, or layered beneath a shorter chain." },
];

/* ------------------------------------------------------------------ *
 * Page
 * ------------------------------------------------------------------ */

/** A worn photograph of a piece, for the card that leads to each section. */
function wornPhoto(slug: string, category: CategorySlug): ProductImage | undefined {
  const preferred = getProduct(slug);
  const product = preferred?.category === category ? preferred : getProductsByCategory(category)[0];
  return product ? (getProductImage(product, "scene") ?? product.images[0]) : undefined;
}

function piecesIn(category: CategorySlug) {
  return getProductsByCategory(category).slice(0, 8).map(toSummary);
}

const sections = [
  { id: "bracelets", label: "Bracelets" },
  { id: "rings", label: "Rings" },
  { id: "necklaces", label: "Necklaces" },
];

export default function SizeGuidePage() {
  const lengthsTitle = `Where each necklace length sits: ${NECKLACE_LENGTHS.map((l) => `${l.cm} cm, ${l.sits.toLowerCase()}`).join(" ")}`;

  return (
    <PolicyPage
      kind="help"
      path={PATH}
      title={TITLE}
      standfirst="Bracelet, ring and necklace sizes, and how to measure for each at home."
      sections={sections}
      lead={
        <JumpCards
          label="Sizes by piece"
          cta="Find your size"
          cards={[
            {
              href: "#bracelets",
              label: "Bracelets",
              note: "Small, Medium and Large, measured around the inside",
              image: wornPhoto("jade-taiji-bracelet", "bracelets"),
            },
            {
              href: "#rings",
              label: "Rings",
              note: "US sizes 5 to 10, with diameters in millimetres",
              image: wornPhoto("endless-knot-ring", "rings"),
            },
            {
              href: "#necklaces",
              label: "Necklaces",
              note: "Lengths from 40 to 70 cm, and where each sits",
              image: wornPhoto("auspicious-cloud-necklace", "necklaces"),
            },
          ]}
        />
      }
    >
      <JsonLd data={webPageJsonLd("WebPage", { name: TITLE, description: DESCRIPTION, path: PATH })} />

      <PolicySection id="bracelets" title="Bracelets">
        <Prose
          className="mt-3"
          paragraphs={[
            "Beaded bracelets come in three sizes, measured around the inside. Bracelets on braided cord close with a sliding knot and fit a range of wrists.",
          ]}
        />
        <div className="mt-6 grid gap-x-12 gap-y-8 xl:grid-cols-2">
          <HairlineTable
            caption="Bracelet sizes"
            columns={[{ label: "Size" }, { label: "Inside" }, { label: "Suits a wrist of" }]}
            rows={BRACELET_SIZES.map(([size, inside, wrist]) => [size, inside, wrist])}
          />
          <div>
            <h3 className="eyebrow-sm mb-3.5 text-gold-700">How to measure</h3>
            <Steps
              items={[
                "Wrap a soft tape measure, or a strip of paper, around your wrist at the wrist bone, where a bracelet sits.",
                "Hold it snug but not tight and mark where it overlaps. Lay the paper flat against a ruler.",
                "Add 1 cm for a close fit or 2 cm for a relaxed one, and choose the nearest size. Between two sizes, choose the larger: a beaded bracelet that is too tight strains its elastic.",
              ]}
            />
          </div>
        </div>
        <div className="mt-7 max-w-[68ch] border-l-2 border-gold-500 pl-4">
          <h3 className="eyebrow-sm text-ink">Adjustable cords</h3>
          <p className="mt-1.5 text-ink-soft">
            Hold the sliding knot and draw the tails to tighten it; ease the knot back to loosen. Each product page
            gives the range a cord fits.
          </p>
        </div>
        <ProductStrip title="The bracelets" products={piecesIn("bracelets")} className="mt-8" />
      </PolicySection>

      <PolicySection id="rings" title="Rings">
        <Prose className="mt-3" paragraphs={["Our rings come in whole US sizes from 5 to 10."]} />
        <div className="mt-6 grid gap-x-12 gap-y-8 xl:grid-cols-2">
          <HairlineTable
            caption="Ring sizes"
            columns={[
              { label: "US size" },
              { label: "Inside diameter", numeric: true },
              { label: "Circumference", numeric: true },
            ]}
            rows={RING_SIZES.map(([us, diameter, circumference]) => [us, `${diameter} mm`, `${circumference} mm`])}
          />
          <div className="space-y-6">
            <div>
              <h3 className="eyebrow-sm mb-3.5 text-gold-700">With a ring you own</h3>
              <Steps
                items={[
                  "Choose a ring that fits the finger you have in mind.",
                  "Measure straight across the inside, at the widest point, in millimetres, and find the nearest inside diameter in the chart.",
                ]}
              />
            </div>
            <div>
              <h3 className="eyebrow-sm mb-3.5 text-gold-700">With a strip of paper</h3>
              <Steps
                items={[
                  "Wrap a thin strip of paper around the base of the finger and mark where it meets.",
                  "Measure the length to the mark in millimetres. That is the circumference: find the nearest one in the chart.",
                ]}
              />
            </div>
          </div>
        </div>
        <RuleList
          className="mt-7"
          items={[
            "Measure at the end of the day, with warm hands. Fingers are larger in the heat and smaller in the cold.",
            "A ring has to pass over the knuckle. If yours is wider than the base of the finger, measure there too and go by the larger.",
            "Wide bands, such as a signet, sit more snugly than a fine band of the same size. Between sizes, choose the larger.",
          ]}
        />
        <ProductStrip title="The rings" products={piecesIn("rings")} className="mt-8" />
      </PolicySection>

      <PolicySection id="necklaces" title="Necklaces">
        <Prose
          className="mt-3"
          paragraphs={[
            "Each necklace comes in the lengths shown on its product page. Where a length falls depends on your build and the size of your neck; the chart is for most people.",
          ]}
        />
        <div className="mt-6 grid items-start gap-x-12 gap-y-8 md:grid-cols-[minmax(0,1fr)_18rem] xl:grid-cols-[minmax(0,1fr)_21rem]">
          <HairlineTable
            caption="Necklace lengths"
            columns={[{ label: "Length" }, { label: "Where it sits" }]}
            rows={NECKLACE_LENGTHS.map((length) => [
              <span key="l" className="whitespace-nowrap">
                {length.cm} cm <span className="font-normal text-ink-soft">· {length.inches} in</span>
              </span>,
              length.sits,
            ])}
          />
          <figure className="mx-auto w-full max-w-[21rem] bg-sand px-4 pt-4 pb-3">
            <NecklineDiagram
              title={lengthsTitle}
              lengths={NECKLACE_LENGTHS.map((length) => ({
                label: `${length.cm} cm`,
                depth: (length.cm - 40) / 30,
              }))}
            />
            <figcaption className="eyebrow-sm mt-2 text-center text-ink-soft">Where each length falls</figcaption>
          </figure>
        </div>
        <RuleList
          className="mt-7"
          items={[
            "A pendant hangs below the chain by its own drop, which is given on its product page.",
            "To check a length, lay a piece of string around your neck to where you want the piece to sit, then measure the string.",
          ]}
        />
        <ProductStrip title="The necklaces" products={piecesIn("necklaces")} className="mt-8" />
      </PolicySection>
    </PolicyPage>
  );
}
