/**
 * DRAFT COPY for /about and /contact — for the brand to read and confirm before launch,
 * the passage about the name above all (`nameStory`).
 *
 * Honesty rules (DESIGN-SPEC §2) hold for every line here: no founders, founding year, city,
 * workshop, team, numbers beyond the catalog's own counts, certifications, press or sourcing
 * claims. Meaning is offered as tradition, never as a promise. Counts ("thirty-six pieces",
 * "six collections") are computed from the catalog by the pages, never typed in.
 *
 * Long-form strings use the RichText syntax: [label](/path) and *italic*.
 */

import type { SymbolIconName } from "@/components/icons/symbols";
import { symbolIcons } from "@/components/icons/symbols";
import type { EditorialImage } from "@/lib/types";

/* ------------------------------------------------------------------ *
 * Editorial photographs (fixed paths, DESIGN-SPEC §10; the files may not exist yet —
 * every frame that shows one falls back to its backdrop and a symbol mark).
 * ------------------------------------------------------------------ */

export const editorial = {
  mountain: {
    src: "/images/editorial/mountain.webp",
    alt: "A lone snow peak catching the first light above a valley still in shadow",
    width: 1536,
    height: 1024,
  },
  /** Already published (the home page hero); stands in for the mountain until that file lands. */
  heroWide: {
    src: "/images/editorial/hero-wide.webp",
    alt: "A jade bracelet and a clear quartz point on mossy stone, snow peaks catching the dawn beyond",
    width: 1536,
    height: 1024,
  },
  ritual: {
    src: "/images/editorial/ritual.webp",
    alt: "Incense smoke rising beside a bronze bowl in morning window light",
    width: 1024,
    height: 1280,
  },
  materials: {
    src: "/images/editorial/materials.webp",
    alt: "Raw jade, quartz, bodhi seeds, red cord and gold wire laid out on linen",
    width: 1536,
    height: 1024,
  },
  giftBox: {
    src: "/images/editorial/gift-box.webp",
    alt: "A forest-green linen gift box tied with ribbon, a blessing card beside it",
    width: 1024,
    height: 1280,
  },
  bench: {
    src: "/images/editorial/about-bench.webp",
    alt: "A jeweller's bench with loose stones, calipers and a half-strung bracelet",
    width: 1536,
    height: 1024,
  },
} satisfies Record<string, EditorialImage>;

/* ------------------------------------------------------------------ *
 * Helpers
 * ------------------------------------------------------------------ */

const ONES = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen",
];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

/** 36 becomes "thirty-six". Counts in running copy are spelled out; anything past 99 stays in figures. */
export function numberWord(value: number): string {
  if (!Number.isInteger(value) || value < 0 || value > 99) return String(value);
  if (value < 20) return ONES[value];
  const tens = TENS[Math.floor(value / 10)];
  const ones = value % 10;
  return ones ? `${tens}-${ONES[ones]}` : tens;
}

export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** A catalog icon key, if it names one of the drawn symbol icons. */
export function toSymbolIcon(icon: string): SymbolIconName | undefined {
  return Object.hasOwn(symbolIcons, icon) ? (icon as SymbolIconName) : undefined;
}

/* ------------------------------------------------------------------ *
 * /about
 * ------------------------------------------------------------------ */

export interface CatalogCounts {
  pieces: number;
  collections: number;
}

export const aboutMeta = {
  title: "Our story",
  description: (c: CatalogCounts) =>
    `Kailaya makes jewelry around the old symbols of the East — Taoist, Himalayan, Buddhist, feng shui, jade and crystal — and explains each one plainly. ${capitalize(numberWord(c.pieces))} pieces in ${numberWord(c.collections)} collections.`,
};

export const hero = {
  eyebrow: "Our story",
  title: "Objects that carry meaning",
  standfirst:
    "Kailaya makes jewelry and small objects around the old symbols of the East, and tells you plainly what each one is and what it has meant.",
};

/** The short honest assurances under the hero, set in the serif italic. */
export const assurances = (c: CatalogCounts) => [
  `${capitalize(numberWord(c.pieces))} pieces, ${numberWord(c.collections)} traditions`,
  "Every symbol explained",
  "Materials named plainly",
  "Meaning offered as tradition",
];

/** DRAFT — the passage about the name. Phrased as what the name evokes, not as an etymology. */
export const nameStory = {
  eyebrow: "The name",
  title: "A name that looks toward the mountain",
  paragraphs: [
    "*Kailaya* is meant to call to mind Kailash, the peak in far western Tibet that four traditions hold sacred: Hindu, Buddhist, Jain and Bön. Many identify it with Meru, the mountain at the center of the world.",
    "Kailash is walked around, not climbed. Pilgrims circle it on foot and leave the summit alone. That is the idea the name carries for us: what matters is kept in view and approached with care, never conquered. It is how we hope our pieces are worn.",
  ],
  link: { label: "The sacred mountain", href: "/symbols/sacred-mountain" },
};

export const traditions = {
  title: "Six traditions",
  lede: (c: CatalogCounts) =>
    `${capitalize(numberWord(c.pieces))} pieces in ${numberWord(c.collections)} collections, each drawn from the symbols of one tradition.`,
  link: { label: "All collections", href: "/collections" },
};

export const principles = {
  eyebrow: "How we work",
  title: "Four things we hold to",
  items: (c: CatalogCounts) => [
    {
      title: "A small collection",
      body: `${capitalize(numberWord(c.pieces))} pieces in ${numberWord(c.collections)} collections, each made around one symbol. We would rather make fewer things and know each of them well.`,
    },
    {
      title: "Every symbol explained",
      body: "Each piece comes with the story of its symbol: where it began and what it has meant. The [glossary](/symbols) keeps the longer versions.",
    },
    {
      title: "Materials named plainly",
      body: "We say what a piece is made of, and nothing more. Our dzi beads are modern etched agate, and we describe them that way.",
    },
    {
      title: "Tradition, not promise",
      body: "We tell you what a symbol has meant to the people who made it. What it comes to mean to you is yours to decide.",
    },
  ],
};

export const materials = {
  eyebrow: "Materials",
  title: "What it is made of, said plainly",
  intro:
    "Natural materials differ from piece to piece, and we would rather tell you so than hide it. This is what you will find across the collection.",
  rows: [
    { term: "Jade", detail: "Natural nephrite, the classical jade of China. Color and cloud vary from stone to stone." },
    { term: "Gold vermeil", detail: "18k gold over sterling silver." },
    { term: "Dzi beads", detail: "Modern agate, etched with the traditional patterns. Not antiques." },
    { term: "Brass & bronze", detail: "Finished by hand; marks and patina vary from piece to piece." },
  ],
  outro:
    "The [care guide](/care) explains how to keep each material, and the glossary tells [why jade is so prized](/symbols/jade).",
  link: { label: "Caring for your piece", href: "/care" },
};

export const gifts = {
  eyebrow: "Gifts",
  title: "Made to be given",
  /** `bonds` is the Sacred Bonds collection's name, from the catalog (the clause is dropped without it). */
  body: (bonds?: string) =>
    `Every piece arrives with its story, written on a blessing card, so the meaning travels with the gift. Our gift sets gather pieces around one intention${
      bonds ? `, and ${bonds} is made for the people you keep close.` : "."
    }`,
  link: { label: "Shop gift sets", href: "/shop/gift-sets" },
  collectionLink: (bonds: string) => `The ${bonds} collection`,
};

export const closing = {
  title: "Begin with a collection, or with a story",
  body: "Browse the six traditions, or read the journal for the history behind the symbols.",
  primary: { label: "View the collections", href: "/collections" },
  secondary: { label: "Read the journal", href: "/journal" },
};

/* ------------------------------------------------------------------ *
 * /contact
 * ------------------------------------------------------------------ */

export const contact = {
  title: "Contact",
  description:
    "Write to Kailaya about a piece, a size, an order or a gift. Answers on shipping, returns, care and sizing are one click away.",
  lede: "A question about a piece, a size, an order or a gift? Write to us at the address below.",
  note: "Many answers are already on the site; the pages underneath are a good place to start.",
  emailLabel: "Write to us",
  answersTitle: "Find answers first",
  answers: [
    { label: "FAQ", detail: "Orders, the bag, gifts and meaning", href: "/faq" },
    { label: "Shipping & returns", detail: "How orders travel and how returns work", href: "/shipping-returns" },
    { label: "Care", detail: "Keeping jade, stone, vermeil and silver well", href: "/care" },
    { label: "Size guide", detail: "Bracelet and ring sizes, and how to measure", href: "/size-guide" },
  ],
};
