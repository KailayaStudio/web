/* ========================================================================================== *
 *  LEGAL REVIEW REQUIRED BEFORE LAUNCH.                                                      *
 *  Plain-language pre-launch terms of use for a catalogue that is not yet taking orders     *
 *  (site.commerce.checkoutEnabled is false). They are not terms of sale: those, the legal    *
 *  entity, and the governing law are PRE-LAUNCH constants in src/content/policies.ts and     *
 *  must be written, and reviewed by a lawyer, before checkout opens.                         *
 * ========================================================================================== */

import { Notice, Prose, RailCard, RuleList, TermList } from "@/components/policy/blocks";
import { PolicyPage, PolicySection } from "@/components/policy/policy-page";
import { JsonLd } from "@/components/seo/json-ld";
import {
  GOVERNING_LAW,
  LEGAL_ENTITY_DETAILS,
  POLICY_LAST_UPDATED,
  STATUTORY_RIGHTS,
  TERMS_OF_SALE,
} from "@/content/policies";
import { buildMetadata, webPageJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const PATH = "/terms";
const TITLE = "Terms of use";
const DESCRIPTION =
  "Plain-language terms for using the Kailaya site before the shop opens: prices, descriptions, what the symbols mean, our words and pictures, your rights.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const sections = [
  { id: "in-short", label: "In short" },
  { id: "about", label: "About these terms" },
  { id: "not-open", label: "The shop is not open yet" },
  { id: "pieces", label: "The pieces" },
  { id: "meaning", label: "Symbols and meaning" },
  { id: "content", label: "Our words and pictures" },
  { id: "using-the-site", label: "Using the site" },
  { id: "liability", label: "Our responsibility" },
  { id: "law", label: "Law and changes" },
];

export default function TermsPage() {
  const checkoutOpen: boolean = site.commerce.checkoutEnabled;

  return (
    <PolicyPage
      kind="legal"
      path={PATH}
      title={TITLE}
      crumb="Terms"
      standfirst="The terms for using this site while the shop is being prepared — kept short and in plain words."
      lastUpdated={POLICY_LAST_UPDATED}
      sections={sections}
      rail={
        <RailCard id="in-short" title="In short">
          <TermList
            stacked
            terms={[
              {
                label: "Nothing can be bought yet",
                value: checkoutOpen
                  ? "Orders are covered by our terms of sale."
                  : "Checkout is not open. Your bag saves pieces on your device; it does not reserve them.",
              },
              { label: "Prices may change", value: "They are shown in US dollars and may change before checkout opens." },
              { label: "Natural materials vary", value: "No two pieces are identical, and screens shift color." },
              {
                label: "Meanings are tradition",
                value: "What we tell of a symbol is not a promise of any effect, and not advice.",
              },
              { label: "Our words and pictures", value: "Share links freely; ask before reusing them commercially." },
              { label: "Your rights", value: "Nothing in these terms takes away the rights the law gives you." },
            ]}
          />
        </RailCard>
      }
    >
      <JsonLd data={webPageJsonLd("WebPage", { name: TITLE, description: DESCRIPTION, path: PATH })} />

      <Notice title="A pre-launch draft" className="mb-10">
        <p>
          These terms cover browsing the site. Terms of sale will be added, and the whole reviewed, before checkout
          opens.
        </p>
      </Notice>

      <PolicySection id="about" title="About these terms">
        <Prose
          className="mt-3"
          paragraphs={[
            `This site is run by ${site.legalName} ("we", "us"). ${LEGAL_ENTITY_DETAILS}`,
            "By using the site you agree to these terms. If you do not agree, please do not use it. Our [privacy notice](/privacy) explains what the site keeps about you.",
          ]}
        />
      </PolicySection>

      <PolicySection id="not-open" title="The shop is not open yet">
        <Prose
          className="mt-3"
          paragraphs={
            checkoutOpen
              ? [TERMS_OF_SALE]
              : [
                  "Checkout is not open, so nothing on the site can be bought yet and no order or contract can be made through it. Adding a piece to your bag saves it on your device; it does not reserve the piece or hold its price.",
                  "Prices are shown in US dollars and may change before checkout opens. The price that applies will be the one shown when you place an order.",
                  TERMS_OF_SALE,
                ]
          }
        />
      </PolicySection>

      <PolicySection id="pieces" title="The pieces">
        <Prose
          className="mt-3"
          paragraphs={[
            "We describe every piece as exactly as we can: its materials, its dimensions and how it is made. Natural stones, seed and cord vary, so the piece you receive will differ a little in color and pattern from the one photographed. Screens shift color too, and dimensions marked \"about\" vary slightly from piece to piece.",
            "If we find a mistake in a description or a price, we will correct it.",
          ]}
        />
      </PolicySection>

      <PolicySection id="meaning" title="Symbols and meaning">
        <Prose
          className="mt-3"
          paragraphs={[
            "What we write about a symbol — its origin, what it has traditionally meant, how it is worn — is told as tradition and offered for interest. It is not a promise that a piece will have any effect, and it is not medical, financial, legal or religious advice.",
          ]}
        />
      </PolicySection>

      <PolicySection id="content" title="Our words and pictures">
        <Prose
          className="mt-3"
          paragraphs={[
            `The text, photographs, symbol drawings, logo and design of this site belong to ${site.legalName} or are used with permission. You are welcome to read, print and share links to our pages for your own use. Please do not copy them, in whole or in part, for commercial use without asking us first.`,
          ]}
        />
      </PolicySection>

      <PolicySection id="using-the-site" title="Using the site">
        <p className="mt-3 max-w-[68ch] text-ink-soft">Please do not:</p>
        <RuleList
          className="mt-3"
          items={[
            "use the site for anything unlawful, or to send anything unlawful or harmful through it;",
            "try to gain access to parts of the site, or the systems behind it, that are not meant for the public;",
            "interfere with the site's working, or put an unreasonable load on it, for example by automated copying;",
            "sign up anyone else to the mailing list without their permission.",
          ]}
        />
      </PolicySection>

      <PolicySection id="liability" title="Our responsibility">
        <Prose
          className="mt-3"
          paragraphs={[
            "We work to keep the site accurate and available, but we cannot promise that it will always be either. We may change, pause or withdraw any part of it.",
            `As far as the law allows, we are not responsible for losses that arise from using the site and that we could not reasonably have foreseen. ${STATUTORY_RIGHTS}`,
          ]}
        />
      </PolicySection>

      <PolicySection id="law" title="Law and changes">
        <Prose
          className="mt-3"
          paragraphs={[
            GOVERNING_LAW,
            "We may update these terms. When we do, the date at the top changes, and the version on this page is the one that applies.",
          ]}
        />
      </PolicySection>
    </PolicyPage>
  );
}
