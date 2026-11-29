import { PolicyPage, PolicySection } from "@/components/policy/policy-page";
import { GuideCards, ProductStrip } from "@/components/policy/visuals";
import { JsonLd } from "@/components/seo/json-ld";
import { Accordion } from "@/components/ui/accordion";
import { RichParagraphs } from "@/components/ui/rich-text";
import { FAQ_GROUPS, allFaqEntries } from "@/content/policies";
import { getProduct, getProductImage, getProductsByCategory, toSummary } from "@/lib/catalog";
import { buildMetadata, faqJsonLd } from "@/lib/seo";

const PATH = "/faq";

export const metadata = buildMetadata({
  title: "Frequently asked questions",
  description:
    "Answers on our natural stones, gold vermeil and modern dzi, what the symbols mean, ordering before checkout opens, gifting, pet charms, care and sizing.",
  path: PATH,
});

/** A photograph of a piece for a guide card, or none if the piece has left the catalog. */
function photo(slug: string, kind: "detail" | "scene") {
  const product = getProduct(slug);
  return product ? (getProductImage(product, kind) ?? product.images[0]) : undefined;
}

export default function FaqPage() {
  const petCharms = getProductsByCategory("pet-charms").map(toSummary);

  return (
    <PolicyPage
      kind="help"
      path={PATH}
      crumb="FAQ"
      title="Frequently asked questions"
      standfirst="The pieces, what the symbols mean, ordering, gifting, pet charms, and care and sizing."
      sections={FAQ_GROUPS.map((group) => ({ id: group.id, label: group.title }))}
      railOn="wide"
      rail={
        <GuideCards
          title="The guides"
          cards={[
            {
              href: "/care",
              label: "Care guide",
              note: "Jade, vermeil, silver, stone, seed and cord",
              image: photo("jade-taiji-bracelet", "detail"),
            },
            {
              href: "/size-guide",
              label: "Size guide",
              note: "Bracelets, rings and necklace lengths",
              image: photo("auspicious-cloud-necklace", "scene"),
            },
          ]}
        />
      }
    >
      <JsonLd data={faqJsonLd(allFaqEntries())} />

      {FAQ_GROUPS.map((group, groupIndex) => (
        <PolicySection key={group.id} id={group.id} title={group.title} ruled={false}>
          <Accordion
            className="mt-4"
            items={group.entries.map((entry, index) => ({
              id: entry.id,
              title: entry.question,
              defaultOpen: groupIndex === 0 && index === 0,
              content: (
                <RichParagraphs
                  paragraphs={entry.answer}
                  className="space-y-3 text-[1rem] leading-[1.7] text-ink-soft"
                />
              ),
            }))}
          />
          {group.id === "pet-charms" ? (
            <ProductStrip title="The pet charms" products={petCharms} className="mt-6" />
          ) : null}
        </PolicySection>
      ))}
    </PolicyPage>
  );
}
