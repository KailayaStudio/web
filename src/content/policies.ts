/**
 * Help and legal content: the house's commercial terms and the FAQ.
 *
 * ─────────────────────────────────────────────────────────────────────────────────────────
 *  PRE-LAUNCH. The store is NOT taking orders (`site.commerce.checkoutEnabled` is false) and
 *  the house has not yet set its commercial terms. Every constant marked PRE-LAUNCH below is
 *  an honest placeholder statement, not a term. Replace each one with the real term before
 *  checkout opens — and never fill one in with a guess: no shipping prices, carriers,
 *  delivery times, countries, return windows, warranties or thresholds until they are decided.
 * ─────────────────────────────────────────────────────────────────────────────────────────
 *
 * Strings may use the house inline syntax understood by <RichText>: `[label](/internal/path)`
 * for a link and `*italic*` for a romanised term. Nothing else.
 *
 * The pages that read this module: /shipping-returns, /faq, /privacy, /terms (and /care and
 * /size-guide for the packaging line).
 */

import { MAILING_LIST_CONNECTED } from "@/lib/site";

/* ------------------------------------------------------------------ *
 * Dates and switches
 * ------------------------------------------------------------------ */

/**
 * Printed as "Last updated" on /privacy, /terms and /shipping-returns. A fixed string, never
 * the clock: change it by hand with every revision of those pages.
 */
export const POLICY_LAST_UPDATED = "November 29, 2026";

// Whether the newsletter is connected to a mailing service: `MAILING_LIST_CONNECTED` in
// src/lib/site.ts (the sign-up form reads it too).

/* ------------------------------------------------------------------ *
 * Delivery — every value PRE-LAUNCH
 * ------------------------------------------------------------------ */

export interface PolicyTerm {
  /** Stable key, also the row's anchor id. */
  id: string;
  /** What the row is about, as a shopper would ask it. */
  label: string;
  /** The term itself, or its honest pre-launch placeholder. RichText syntax allowed. */
  value: string;
  /** True while `value` is a placeholder rather than a decided term. */
  pending: boolean;
}

/** Shown at the top of /shipping-returns while checkout is closed. */
export const ORDERS_STATUS =
  "We are not taking orders yet. Checkout opens soon; until then nothing is charged and nothing is shipped.";

export const DELIVERY_TERMS: PolicyTerm[] = [
  {
    id: "destinations",
    label: "Where we deliver",
    // PRE-LAUNCH: the list of countries (or regions) the house will deliver to.
    value: "The countries we deliver to will be listed here before checkout opens.",
    pending: true,
  },
  {
    id: "options",
    label: "Delivery options and times",
    // PRE-LAUNCH: services offered and their estimated delivery times.
    value: "Delivery options and estimated times will be published here before checkout opens.",
    pending: true,
  },
  {
    id: "costs",
    label: "Delivery costs",
    // PRE-LAUNCH: prices for each service, and any threshold for free delivery.
    value: "Delivery costs will be published here before checkout opens, and shown in your bag before you pay.",
    pending: true,
  },
  {
    id: "preparation",
    label: "Preparing your order",
    // PRE-LAUNCH: how long the house takes to pack and dispatch an order.
    value: "How long we take to prepare and send an order will be stated here before checkout opens.",
    pending: true,
  },
  {
    id: "tracking",
    label: "Following your parcel",
    // PRE-LAUNCH: whether parcels are tracked, and how tracking details are sent.
    value: "How you can follow your parcel will be explained here before checkout opens.",
    pending: true,
  },
  {
    id: "duties",
    label: "Duties and taxes",
    // PRE-LAUNCH: whether import duties or sales taxes apply, and who pays them.
    value:
      "Whether import duties or taxes apply to an order, and who pays them, will be explained here before checkout opens.",
    pending: true,
  },
];

/* ------------------------------------------------------------------ *
 * Returns — every value PRE-LAUNCH except the first line of `faulty`
 * ------------------------------------------------------------------ */

export const RETURN_TERMS: PolicyTerm[] = [
  {
    id: "return-window",
    label: "Time to return a piece",
    // PRE-LAUNCH: the return window, in days, and when it starts.
    value: "The period in which you can return a piece will be set out here before checkout opens.",
    pending: true,
  },
  {
    id: "return-condition",
    label: "How to send a piece back",
    // PRE-LAUNCH: the condition a return must be in, and the steps to arrange it.
    value: "The condition a piece should come back in, and how to arrange a return, will be set out here before checkout opens.",
    pending: true,
  },
  {
    id: "return-costs",
    label: "Cost of a return",
    // PRE-LAUNCH: who pays for return delivery.
    value: "Who pays for return delivery will be set out here before checkout opens.",
    pending: true,
  },
  {
    id: "refunds",
    label: "Refunds",
    // PRE-LAUNCH: how refunds are paid and how long they take.
    value: "How and when refunds are made will be set out here before checkout opens.",
    pending: true,
  },
  {
    id: "exchanges",
    label: "Exchanging for another size",
    // PRE-LAUNCH: whether size exchanges are offered, and on what terms.
    value:
      "Whether a piece can be exchanged for another size will be set out here before checkout opens. Until then, the [size guide](/size-guide) will help you choose.",
    pending: true,
  },
  {
    id: "faulty",
    label: "A damaged or faulty piece",
    // PRE-LAUNCH: the second sentence is a placeholder for the house's process.
    value:
      "If a piece arrives damaged or develops a fault, [write to us](/contact). How we put it right will be set out here before checkout opens.",
    pending: true,
  },
];

/**
 * PRE-LAUNCH. The house has not published a warranty or a repair service. Do not describe one
 * until it exists.
 */
export const WARRANTY =
  "We have not published a warranty or a repair service yet. If we offer either, its terms will appear here.";

/** True for every jurisdiction worth naming: no policy can remove rights the law gives. */
export const STATUTORY_RIGHTS =
  "Nothing in our policies takes away the rights you have under the law where you live.";

/* ------------------------------------------------------------------ *
 * Packaging and gifting
 * ------------------------------------------------------------------ */

/**
 * How pieces arrive. Taken from the product copy, where each piece's "Materials" lists its
 * linen-wrapped box and blessing card; the product page is the authority for what is included.
 */
export const PACKAGING =
  "Our pieces arrive in a linen-wrapped box with a blessing card that tells the story of their symbol. Each product page lists exactly what is included.";

/** PRE-LAUNCH: gift notes, sending to another address, leaving prices out of the parcel. */
export const GIFT_OPTIONS =
  "Whether you can add a gift note, or send a piece straight to someone else, will be explained here before checkout opens.";

/* ------------------------------------------------------------------ *
 * The business — for /privacy and /terms. PRE-LAUNCH where marked.
 * ------------------------------------------------------------------ */

/** PRE-LAUNCH: the legal entity's registered name, form, number and address. */
export const LEGAL_ENTITY_DETAILS =
  "The registered name, address and company details of the business will be added here before checkout opens.";

/** PRE-LAUNCH: the company that hosts the site. */
export const HOSTING_PROVIDER = "The company that hosts this site will be named here before launch.";

/** PRE-LAUNCH: the mailing service, once one is connected (see `MAILING_LIST_CONNECTED`). */
export const MAILING_PROVIDER = "No mailing service is connected yet.";

/** PRE-LAUNCH: the payment provider, once checkout opens. */
export const PAYMENT_PROVIDER =
  "Checkout is not open, so no payment details are collected. The payment provider will be named here before it opens.";

/** PRE-LAUNCH: how long emails to the house are kept. */
export const CORRESPONDENCE_RETENTION =
  "How long we keep correspondence will be set out here before checkout opens; until then we keep it only while we need it to answer you.";

/** PRE-LAUNCH: governing law and the courts that hear disputes. */
export const GOVERNING_LAW =
  "The law that governs these terms, and the courts that hear any dispute, will be named here before checkout opens.";

/** PRE-LAUNCH: the terms of sale (contract formation, pricing errors, cancellations). */
export const TERMS_OF_SALE =
  "Terms of sale — how an order becomes a contract, what happens if a price is shown in error, and how to cancel — will be published here before checkout opens.";

/* ------------------------------------------------------------------ *
 * FAQ — rendered on /faq and emitted as FAQPage structured data
 * ------------------------------------------------------------------ */

export interface FaqEntry {
  /** Anchor id on /faq: `/faq#gold-vermeil`. Unique across the page. */
  id: string;
  question: string;
  /** One string per paragraph. RichText syntax allowed. */
  answer: string[];
}

export interface FaqGroup {
  id: string;
  title: string;
  entries: FaqEntry[];
}

const listStatus = MAILING_LIST_CONNECTED
  ? "Join the list at the foot of any page and we will write when checkout opens. You can also [write to us](/contact)."
  : "The mailing list at the foot of each page is being set up; until it is connected, the [privacy notice](/privacy) explains what happens to an address you enter. In the meantime, [write to us](/contact) and ask us to let you know.";

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "the-pieces",
    title: "The pieces",
    entries: [
      {
        id: "natural-stones",
        question: "Are the stones natural?",
        answer: [
          "Yes. The jade, quartz, obsidian and other stones in the collection are natural, and each product page names a piece's materials exactly, under Materials.",
          "Because they are natural, color, pattern and small inclusions vary from piece to piece. The piece you receive will not be identical to the one in the photograph, and no two are quite alike.",
        ],
      },
      {
        id: "dzi-antique",
        question: "Is the dzi bead antique?",
        answer: [
          "No. Our dzi beads are modern: natural agate, etched with the traditional pattern of eyes and lines, and made today. We say so on the product page.",
          "Old dzi are rare and costly, and in the Himalaya they are kept in families for generations. A bead sold as antique at an ordinary price is almost never what it claims to be. The story of the bead is told in the [symbol glossary](/symbols/dzi).",
        ],
      },
      {
        id: "gold-vermeil",
        question: "What is gold vermeil?",
        answer: [
          "A layer of 18k gold over a base of sterling silver. In the United States the word is reserved for gold of at least 10 karat, at least 2.5 microns thick, over sterling silver — a heavier layer than ordinary gold plating.",
          "Vermeil is not solid gold. With care it keeps its color for years, but friction and chemicals wear any gold layer in time; the [care guide](/care#vermeil) explains how to slow that. Where a piece is gold-plated or gold-tone instead, its product page says so.",
        ],
      },
      {
        id: "different-from-photo",
        question: "Why might my piece look different from the photographs?",
        answer: [
          "Natural stones vary in color and pattern, and one jade bead may be paler or more clouded than another. Screens shift color too, and we photograph in daylight on plaster, which warms it.",
          "Dimensions on each product page marked \"about\" vary slightly from piece to piece. If anything about a piece is unclear, [write to us](/contact) before you choose.",
        ],
      },
    ],
  },
  {
    id: "meaning",
    title: "Meaning and tradition",
    entries: [
      {
        id: "spiritual-power",
        question: "Do the pieces have spiritual power?",
        answer: [
          "We do not claim that they do. We will not tell you that a piece will protect you, heal you or bring you money, and we would be wary of anyone who did.",
          "What we can tell you is what each symbol has meant to the people who made and wore it: where it comes from, how it is traditionally worn, and what it was given for. We tell it as tradition, not as a promise. Many people find that a symbol worn every day becomes a reminder of something they mean to keep hold of. That part belongs to you.",
        ],
      },
      {
        id: "wearing-other-traditions",
        question: "Is it respectful to wear a symbol from a tradition that is not my own?",
        answer: [
          "We think it can be, and we take the question seriously. Many of these symbols — the lotus, the red thread, the *píng'ān kòu*, the auspicious cloud — are everyday emblems, worn and given across East Asia by people of every faith and none. Others belong to living religious practice: the dorje and the mala are ritual objects in Buddhism, and the dzi is treasured in Tibetan families.",
          "A good rule for both: learn what a symbol means before you wear it, wear it for that meaning rather than as a costume, and treat ritual objects with the care their owners give them. In Buddhist custom, for example, a mala is not set down on the floor. The [symbol glossary](/symbols) tells where each symbol comes from.",
        ],
      },
      {
        id: "cleansing",
        question: "Do I need to cleanse, charge or bless a piece before wearing it?",
        answer: [
          "No. Nothing is required, and our pieces are not blessed or charged before they leave us. Some people like to mark the first wearing with a small act of their own; each product page has a short note on how the piece is traditionally worn or used.",
        ],
      },
      {
        id: "blessing-card",
        question: "What is the blessing card?",
        answer: [
          "A card that comes with the piece and tells the story of its symbol: where it comes from and what it has traditionally meant. It is written to be kept, or passed on with a gift.",
        ],
      },
    ],
  },
  {
    id: "ordering",
    title: "Ordering",
    entries: [
      {
        id: "order-now",
        question: "Can I order now?",
        answer: [
          "Not yet — checkout is opening soon. Until then you can browse the whole collection and add pieces to your bag. The bag is kept in this browser, on this device, so your choices will be waiting when checkout opens. Nothing is charged.",
        ],
      },
      {
        id: "hear-when-open",
        question: "How will I hear when checkout opens?",
        answer: [listStatus],
      },
      {
        id: "currency",
        question: "Which currency are prices in?",
        answer: ["US dollars. Prices are shown in whole dollars and may change before checkout opens."],
      },
      {
        id: "delivery-and-returns",
        question: "Where do you deliver, and what is your returns policy?",
        answer: [
          "We have not set these yet, and we would rather say so than guess. Delivery countries, options, times and costs, and the returns policy, will be published on [Shipping & returns](/shipping-returns) before checkout opens.",
        ],
      },
    ],
  },
  {
    id: "gifting",
    title: "Gifting",
    entries: [
      {
        id: "how-it-arrives",
        question: "How do pieces arrive?",
        answer: [PACKAGING],
      },
      {
        id: "gift-note",
        question: "Can I add a gift note or send a piece to someone else?",
        answer: [GIFT_OPTIONS],
      },
      {
        id: "gift-sets",
        question: "Do you make gift sets?",
        answer: [
          "Yes. Our [gift sets](/shop/gift-sets) bring together pieces chosen to be given together, and each set's page lists exactly what is inside.",
        ],
      },
      {
        id: "unsure-of-size",
        question: "I do not know their size. What should I choose?",
        answer: [
          "A bracelet on braided cord closes with a sliding knot and fits a range of wrists, and a necklace needs no size at all. For a ring or a beaded bracelet, the [size guide](/size-guide) shows how to measure — a ring they already wear on that finger is the surest guide.",
        ],
      },
    ],
  },
  {
    id: "pet-charms",
    title: "Pet charms",
    entries: [
      {
        id: "pet-charm-safety",
        question: "Are the pet charms safe for my animal?",
        answer: [
          "They are made to hang from the D-ring of a collar, beside an identity tag and never in place of one. Like any collar charm they are small, hard objects, so a little care goes a long way.",
          "Fit a charm only to a collar your animal already wears comfortably; for cats, a breakaway collar is the safer choice. Take the charm off if your animal chews it or catches it, and before baths, swimming and grooming. Check the clasp or ring from time to time and retire the charm if the metal shows wear. A charm is not a toy, and is best kept from animals that chew everything.",
        ],
      },
      {
        id: "pet-charm-fit",
        question: "Will a charm fit my pet's collar?",
        answer: [
          "Each pet charm's product page gives the size of its clasp or ring, so you can check it against the D-ring of your collar before you choose. You will find them all under [pet charms](/shop/pet-charms).",
        ],
      },
    ],
  },
  {
    id: "care-sizing",
    title: "Care and sizing",
    entries: [
      {
        id: "care-basics",
        question: "How do I look after my piece?",
        answer: [
          "Put it on last and take it off first: after perfume and lotion, before washing, swimming, exercise and sleep. Wipe it with a soft dry cloth after wearing and store it on its own in its box. The [care guide](/care) goes material by material, from jade and vermeil to bodhi seed and braided cord.",
        ],
      },
      {
        id: "bracelet-size",
        question: "Which bracelet size should I choose?",
        answer: [
          "Measure your wrist, then add 1 cm for a close fit or 2 cm for a relaxed one. Small is 15 cm around the inside, Medium 16.5 cm and Large 18 cm. The [size guide](/size-guide#bracelets) shows how to measure.",
        ],
      },
      {
        id: "ring-size",
        question: "How do I find my ring size?",
        answer: [
          "Measure the inside of a ring you already wear on that finger, or wrap a strip of paper around the finger, and compare the result with the chart in the [size guide](/size-guide#rings). Our rings come in US sizes 5 to 10.",
        ],
      },
      {
        id: "necklace-length",
        question: "Which necklace length should I choose?",
        answer: [
          "On most people, 45 cm sits just below the collarbone and 60 cm rests at the breastbone. The [size guide](/size-guide#necklaces) shows where each length falls.",
        ],
      },
      {
        id: "elastic-loose",
        question: "My beaded bracelet has loosened. What should I do?",
        answer: [
          "Elastic relaxes with wear and age; that is the nature of the material. A jeweller can restring it. To keep it longer, roll the bracelet on and off over the hand instead of stretching it, and take it off to wash and swim.",
        ],
      },
    ],
  },
];

/** Every FAQ entry, in page order — for the structured data. */
export function allFaqEntries(): FaqEntry[] {
  return FAQ_GROUPS.flatMap((group) => group.entries);
}
