import Link from "next/link";
import { SymbolIcon } from "@/components/icons/symbols";
import { IconArrowRight } from "@/components/icons/ui";
import { Prose, RailCard, TermList } from "@/components/policy/blocks";
import { PolicyPage, PolicySection } from "@/components/policy/policy-page";
import { JsonLd } from "@/components/seo/json-ld";
import { Picture } from "@/components/ui/picture";
import { RichText } from "@/components/ui/rich-text";
import {
  DELIVERY_TERMS,
  GIFT_OPTIONS,
  ORDERS_STATUS,
  PACKAGING,
  POLICY_LAST_UPDATED,
  RETURN_TERMS,
  STATUTORY_RIGHTS,
  WARRANTY,
} from "@/content/policies";
import { buildMetadata, webPageJsonLd } from "@/lib/seo";
import { MAILING_LIST_CONNECTED, site } from "@/lib/site";

const PATH = "/shipping-returns";
const TITLE = "Shipping & returns";
const DESCRIPTION =
  "Checkout is not open yet. What our delivery and returns terms will cover, how pieces arrive, and how to hear when ordering opens.";

export const metadata = buildMetadata({
  title: "Shipping & returns",
  description: DESCRIPTION,
  path: PATH,
});

/** The house's gift box, photographed for the site (the file may not have arrived yet). */
const GIFT_BOX = {
  src: "/images/editorial/gift-box.webp",
  alt: "A forest-green linen gift box tied with ribbon, beside its blessing card.",
  width: 1024,
  height: 1280,
};

const sections = [
  { id: "delivery", label: "Delivery" },
  { id: "returns", label: "Returns" },
  { id: "warranty", label: "Warranty and repairs" },
  { id: "packaging", label: "How it arrives" },
];

/** A text link (`link-line` carries its own 44px tap area). */
const ACTION = "link-line text-ink";

export default function ShippingReturnsPage() {
  const checkoutOpen: boolean = site.commerce.checkoutEnabled;

  return (
    <PolicyPage
      kind="help"
      path={PATH}
      title={TITLE}
      standfirst="Our delivery and returns terms are being set. Here is what they will cover, and what we can tell you now."
      lastUpdated={POLICY_LAST_UPDATED}
      sections={sections}
      rail={
        checkoutOpen ? undefined : (
          <RailCard id="before-checkout" title="Before checkout opens">
            <p className="text-[0.9375rem] leading-[1.55] text-ink">{ORDERS_STATUS}</p>
            <p className="mt-2.5 text-[0.875rem] leading-[1.55] text-ink-soft">
              Your bag already works: pieces you add are kept in this browser, on this device, until you are ready.
            </p>
            <p className="mt-2.5 text-[0.875rem] leading-[1.55] text-ink-soft">
              {MAILING_LIST_CONNECTED ? (
                <>Sign up at the foot of the page and we will write when ordering opens, with these terms in full.</>
              ) : (
                <>
                  The mailing list is still being set up (the{" "}
                  <Link href="/privacy" className="link-text text-ink">
                    privacy notice
                  </Link>{" "}
                  explains what happens to an address until then), so to hear when ordering opens, write to us.
                </>
              )}
            </p>
            <div className="mt-4 flex flex-col items-start gap-y-5 border-t border-line pt-4">
              <Link href="/shop" className={ACTION}>
                Browse all pieces
                <IconArrowRight className="size-3.5 self-center" />
              </Link>
              <Link href="/contact" className={ACTION}>
                Write to us
                <IconArrowRight className="size-3.5 self-center" />
              </Link>
            </div>
          </RailCard>
        )
      }
    >
      <JsonLd data={webPageJsonLd("WebPage", { name: TITLE, description: DESCRIPTION, path: PATH })} />

      <PolicySection id="delivery" title="Delivery">
        <p className="mt-2.5 max-w-[68ch] text-ink-soft">
          We would rather not guess. Each of these will be published here, and shown in your bag, before you are asked
          to pay.
        </p>
        <TermList className="mt-5" terms={DELIVERY_TERMS} />
      </PolicySection>

      <PolicySection id="returns" title="Returns and exchanges">
        <p className="mt-2.5 max-w-[68ch] text-ink-soft">
          The returns policy will be in place before the first order is taken. {STATUTORY_RIGHTS}
        </p>
        <TermList className="mt-5" terms={RETURN_TERMS} />
      </PolicySection>

      <PolicySection id="warranty" title="Warranty and repairs">
        <Prose
          className="mt-2.5"
          paragraphs={[
            WARRANTY,
            "For a piece that needs attention, the [care guide](/care) says what a jeweller can do: restringing, re-knotting and re-plating.",
          ]}
        />
      </PolicySection>

      <PolicySection id="packaging" title="How it arrives">
        <div className="mt-5 grid items-center gap-6 sm:grid-cols-[10rem_minmax(0,1fr)] lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-10">
          <div className="relative isolate w-32 sm:w-auto">
            {/* The house mark shows on sand until the photograph arrives; then the photograph covers it. */}
            <div aria-hidden="true" className="absolute inset-0 -z-10 flex items-center justify-center bg-sand">
              <SymbolIcon name="endlessKnot" className="size-14 text-gold-600/70" />
            </div>
            <Picture image={GIFT_BOX} ratio="4/5" sizes="(min-width: 1024px) 12rem, 10rem" className="bg-transparent" />
          </div>
          <div className="max-w-[68ch] space-y-3 text-[1rem] leading-[1.7] text-ink-soft">
            <p className="text-[1.0625rem] text-ink">
              <RichText text={PACKAGING} />
            </p>
            <p>
              <RichText text={GIFT_OPTIONS} />
            </p>
            <Link href="/shop/gift-sets" className={ACTION}>
              See the gift sets
              <IconArrowRight className="size-3.5 self-center" />
            </Link>
          </div>
        </div>
      </PolicySection>
    </PolicyPage>
  );
}
