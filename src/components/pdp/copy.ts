/**
 * Interface wording for the product page that is not catalog content.
 *
 * Everything here describes the house's own service, so it is kept in one place
 * for the brand to edit. Nothing in it is a promise the catalog does not already
 * make: the packaging line repeats what the product copy says about the box and
 * the blessing card; the bag line describes how the bag actually works today.
 */
export const pdpCopy = {
  packaging: {
    /** Fourth gallery frame: the shared photograph of the gift box. */
    image: {
      src: "/images/editorial/gift-box.webp",
      alt: "The forest-green linen gift box, tied with ribbon, beside its blessing card.",
      width: 1024,
      height: 1280,
    },
    eyebrow: "How it arrives",
    title: "Gift-boxed, with its story",
    body: "Every piece is packed in a linen-wrapped gift box with a blessing card that tells the story of its symbol.",
    /** Assurance line in the buy column. */
    assurance: "Arrives gift-boxed, with a card that tells the story of its symbol",
  },
  /** Shown only when the product copy itself says the material varies. */
  naturalVariation: "No two are quite alike: color and markings vary from piece to piece",
  /** Shown while `site.commerce.checkoutEnabled` is false. */
  checkoutSoon: "Checkout is opening soon. Your bag is kept on this device until then.",
  /** The serif-italic strip under the gallery. Each line is true of every piece. */
  strip: [
    "Every symbol explained",
    "Gift-boxed with a blessing card",
    "Thirty-six pieces, six traditions",
    "Rooted in Eastern symbolism",
  ],
} as const;
