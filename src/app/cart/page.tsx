import { BagCollections } from "@/components/cart/bag-collections";
import { CartView } from "@/components/cart/cart-view";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Your bag",
  description: "The pieces you have set aside, with their sizes, quantities and subtotal.",
  path: "/cart",
  noindex: true,
});

/**
 * The bag lives in the customer's browser, so this route is a static frame:
 * the client view fills it in once the stored bag has been read. The index of
 * collections is rendered here, on the server, and shown only beside an empty bag.
 */
export default function CartPage() {
  return <CartView emptyAside={<BagCollections />} />;
}
