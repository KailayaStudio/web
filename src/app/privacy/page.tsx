/* ========================================================================================== *
 *  LEGAL REVIEW REQUIRED BEFORE LAUNCH.                                                      *
 *  This is a plain-language pre-launch draft, written to match what the code does today:     *
 *    - the bag lives in the browser's localStorage under BAG_STORAGE_KEY                     *
 *      (src/components/cart/store.ts) and is never sent to the server;                       *
 *    - the newsletter form posts the address to /api/subscribe, which validates it and       *
 *      DISCARDS it (src/app/api/subscribe/route.ts) — see MAILING_LIST_CONNECTED;            *
 *    - no cookies, accounts, payments, analytics, advertising or third-party scripts;         *
 *      fonts and images are self-hosted.                                                     *
 *  Re-check every statement whenever any of those change, and before checkout opens.         *
 * ========================================================================================== */

import { Notice, Prose, RailCard, RuleList, TermList } from "@/components/policy/blocks";
import { PolicyPage, PolicySection } from "@/components/policy/policy-page";
import { BAG_STORAGE_KEY } from "@/components/cart/store";
import { JsonLd } from "@/components/seo/json-ld";
import {
  CORRESPONDENCE_RETENTION,
  HOSTING_PROVIDER,
  LEGAL_ENTITY_DETAILS,
  MAILING_PROVIDER,
  PAYMENT_PROVIDER,
  POLICY_LAST_UPDATED,
} from "@/content/policies";
import { buildMetadata, webPageJsonLd } from "@/lib/seo";
import { MAILING_LIST_CONNECTED, site } from "@/lib/site";

const PATH = "/privacy";
const TITLE = "Privacy notice";
const DESCRIPTION =
  "What this site keeps about you, in plain words: no cookies, no trackers, no accounts. Your bag stays on your device, and the mailing list is still being set up.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const sections = [
  { id: "in-short", label: "In short" },
  { id: "who-we-are", label: "Who we are" },
  { id: "your-bag", label: "Your bag" },
  { id: "mailing-list", label: "The mailing list" },
  { id: "writing-to-us", label: "Writing to us" },
  { id: "technical", label: "Technical records" },
  { id: "what-we-do-not-do", label: "What we do not do" },
  { id: "your-rights", label: "Your rights" },
  { id: "changes", label: "Changes" },
];

export default function PrivacyPage() {
  const email = site.contact.email;

  return (
    <PolicyPage
      kind="legal"
      path={PATH}
      title={TITLE}
      crumb="Privacy"
      standfirst="What this site keeps about you, where it is kept and why — in plain words."
      lastUpdated={POLICY_LAST_UPDATED}
      sections={sections}
      rail={
        <RailCard id="in-short" title="In short">
          <TermList
            stacked
            terms={[
              { label: "Cookies", value: "None. This site sets no cookies." },
              {
                label: "Analytics and advertising",
                value:
                  "None. No analytics, advertising or tracking scripts, and nothing is loaded from other companies' servers: the fonts and images come from this site.",
              },
              { label: "Accounts", value: "None. There are no accounts or passwords." },
              { label: "Payments", value: PAYMENT_PROVIDER },
              { label: "Your bag", value: "Kept in your browser, on your device. It is never sent to us." },
              {
                label: "Mailing list",
                value: MAILING_LIST_CONNECTED
                  ? "Your address is kept by our mailing service to send you letters from the house. See below."
                  : "Being set up. An address entered today is checked and then discarded: not stored, not logged.",
              },
            ]}
          />
        </RailCard>
      }
    >
      <JsonLd data={webPageJsonLd("WebPage", { name: TITLE, description: DESCRIPTION, path: PATH })} />

      <Notice title="A pre-launch draft" className="mb-10">
        <p>
          The shop is not open yet. This notice describes the site as it works today, and it will be reviewed and
          completed before checkout or the mailing list opens.
        </p>
      </Notice>

      <PolicySection id="who-we-are" title="Who we are">
        <Prose
          className="mt-3"
          paragraphs={[
            `This site is run by ${site.legalName}, which decides how the little information described here is used. ${LEGAL_ENTITY_DETAILS}`,
            email
              ? `For anything about this notice or your information, write to ${email}.`
              : "For anything about this notice or your information, [write to us](/contact).",
          ]}
        />
      </PolicySection>

      <PolicySection id="your-bag" title="Your bag">
        <Prose
          className="mt-3"
          paragraphs={[
            `When you add a piece to your bag, your browser keeps a short list — each piece, the size or length you chose, and the quantity — in its own storage on your device, under the name "${BAG_STORAGE_KEY}". It is not a cookie, it is not sent to us with your visits, and we cannot see it.`,
            "It stays until you empty the bag or clear this site's data in your browser. If your browser does not allow storage, the bag is held only for the length of your visit.",
          ]}
        />
      </PolicySection>

      <PolicySection id="mailing-list" title="The mailing list">
        <Prose
          className="mt-3"
          paragraphs={
            MAILING_LIST_CONNECTED
              ? [
                  `When you sign up, your email address is sent to our server and passed to our mailing service. ${MAILING_PROVIDER}`,
                  "We use it only to send letters from the house: new pieces, the stories behind them, and news of the shop. Every letter has a link to unsubscribe.",
                ]
              : [
                  `When you sign up, the form sends your email address to our server, which checks that it looks like a real address. ${MAILING_PROVIDER} Until one is, the address goes no further: it is not stored, forwarded or written to any log.`,
                  "When the list is connected, this notice will name the service that keeps it and say how to leave the list, before any address is stored.",
                ]
          }
        />
      </PolicySection>

      <PolicySection id="writing-to-us" title="Writing to us">
        <Prose
          className="mt-3"
          paragraphs={[
            "If you write to us, we receive your email address and whatever your message contains, and we use them to answer you. We do not add you to the mailing list because you wrote.",
            CORRESPONDENCE_RETENTION,
          ]}
        />
      </PolicySection>

      <PolicySection id="technical" title="Technical records">
        <Prose
          className="mt-3"
          paragraphs={[
            `Like any website, the servers that deliver these pages may record technical details of each request — the IP address, the type of browser, the page asked for and the time — to keep the site running and secure. ${HOSTING_PROVIDER} We do not use these records to identify or profile visitors.`,
          ]}
        />
      </PolicySection>

      <PolicySection id="what-we-do-not-do" title="What we do not do">
        <RuleList
          className="mt-4"
          items={[
            "We do not sell or rent information about you, or share it for advertising.",
            "We do not track you across other websites, and no other company tracks you through ours.",
            "We do not build profiles of visitors or make automated decisions about them.",
          ]}
        />
      </PolicySection>

      <PolicySection id="your-rights" title="Your rights">
        <Prose
          className="mt-3"
          paragraphs={[
            "Depending on where you live, the law may give you the right to ask what information we hold about you, to have it corrected or deleted, to object to how it is used, and to complain to a data protection authority.",
            email
              ? `To ask, write to ${email}. Because the site itself keeps nothing about you on our side, most requests will concern emails you have sent us.`
              : "To ask, [write to us](/contact). Because the site itself keeps nothing about you on our side, most requests will concern emails you have sent us.",
            "The site is not directed at children, and we do not knowingly collect information from anyone under 13.",
          ]}
        />
      </PolicySection>

      <PolicySection id="changes" title="Changes to this notice">
        <Prose
          className="mt-3"
          paragraphs={[
            "When this notice changes, the date at the top changes with it. It will be rewritten before checkout opens, to cover orders, payment and delivery, and before the mailing list stores any address. You can also read our [terms of use](/terms).",
          ]}
        />
      </PolicySection>
    </PolicyPage>
  );
}
