import type { Product } from "@/lib/types";

const product: Product = {
  slug: "pixiu-guardian-bracelet",
  sku: "KLY-FOR-01",
  name: "Pixiu Guardian Bracelet",
  nativeName: {
    romanized: "píxiū",
    gloss: "the guardian of fortune",
  },
  subtitle: "Black obsidian & gold vermeil",
  collection: "fortune",
  category: "bracelets",
  intentions: ["abundance", "protection"],
  tier: "signature",
  price: 98,
  badges: ["signature"],
  featured: true,
  summary:
    "Polished black obsidian beads with one sculpted gold vermeil pixiu, the winged creature of Chinese legend said to gather wealth and keep it.",
  description: [
    "A single strand of polished black obsidian, a natural volcanic glass, in 8 mm rounds. At its center crouches one pixiu in 18k gold vermeil over sterling silver: a small winged lion with a single horn, flanked by a plain gold spacer bead on each side.",
    "The pixiu is sculpted in the round and drilled from head to tail, so it lies along the strand in profile. Its gold has a satin finish that leaves the mane, wing feathers and claws easy to read. The beads are strung on doubled jeweller's elastic.",
    "It rolls on over the hand and sits close at the wrist. Obsidian is cool at first touch and very smooth. Color and pattern vary from piece to piece.",
  ],
  meaning: {
    title: "A guardian that keeps what it gathers",
    body: [
      "The [pixiu](/symbols/pixiu), *píxiū*, is an old creature in Chinese legend. Early texts name it as a fierce beast, and the *Book of Rites* has its image raised on a banner to warn marching troops. Later tradition gave it the form it has here: a lion's body, a dragon's head, wings and a horn, kin to the winged stone beasts that guard Han-dynasty tombs. One tradition calls the single-horned kind *tiānlù*, “heavenly fortune”.",
      "The story most often told is a later one. The pixiu, it goes, lives on gold, silver and jewels, and nothing it swallows ever leaves it. So it became an emblem of wealth gathered and kept. In feng shui a pixiu is set facing a door, where it is said to draw fortune in and turn harm away.",
      "Worn at the wrist, it is the same wish made portable. Black obsidian is the stone most often strung with it today; many wear it as a guard against ill luck. The journal has more on [how a pixiu is worn](/journal/pixiu-meaning-how-to-wear).",
    ],
  },
  symbols: ["pixiu"],
  materials: [
    "Black obsidian, a natural volcanic glass, polished; color and pattern vary from piece to piece",
    "Pixiu bead in 18k gold vermeil over sterling silver, satin finish",
    "Two plain spacer beads in 18k gold vermeil over sterling silver",
    "Strung on doubled jeweller's elastic; no clasp",
    "Arrives in a linen-wrapped box with a blessing card that tells the story of its symbol",
  ],
  dimensions: [
    "Obsidian beads: 8 mm round",
    "Pixiu bead: about 22 mm long and 12 mm high; spacer beads: 4 mm",
    "Inner circumference: Small 15 cm, Medium 16.5 cm, Large 18 cm",
    "18 obsidian beads in Small, 20 in Medium, 22 in Large, each with the one pixiu and two spacers",
  ],
  options: [
    {
      name: "Size",
      values: ["Small — 15 cm", "Medium — 16.5 cm", "Large — 18 cm"],
      hint: "Measure your wrist, then add 1 cm for a close fit or 2 cm for a relaxed one.",
    },
  ],
  ritual:
    "By custom a pixiu is worn on the left wrist, the hand said to receive, with its head turned outward toward the little finger. It is often given to mark a new venture: a shop opened, a post taken up.",
  care: [
    "Roll the bracelet on and off over the hand. Do not stretch it wide or pull on the pixiu.",
    "Obsidian is glass and can chip. Take the bracelet off for sport and heavy work, and keep it from knocking against stone, tile or metal.",
    "Take it off to swim, shower and sleep. Water, perfume, lotion and sunscreen wear gold vermeil and weaken elastic.",
    "Wipe the beads and the gold with a soft dry cloth after wearing. Store it flat in its box, apart from harder stones, and have it restrung if the elastic loosens.",
  ],
  images: [
    {
      src: "/images/products/pixiu-guardian-bracelet/main.webp",
      alt: "A bracelet of eighteen polished black obsidian beads and one satin-gold pixiu bead, a crouching winged lion with a single horn, between two small gold spacers, lying in a circle on warm bone-colored plaster in soft daylight.",
      kind: "main",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/pixiu-guardian-bracelet/scene.webp",
      alt: "The bracelet on a left wrist below the ribbed cuff of a black cashmere sleeve, the gold pixiu on top of the wrist with its head toward the little finger; the hand rests palm down on a dark lacquered surface.",
      kind: "scene",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/pixiu-guardian-bracelet/detail.webp",
      alt: "Close view of the gold pixiu bead in profile on dark green raw silk, lit warmly from the right: ribbed horn, open jaw, feathered wing and curled tail, with a gold spacer and a black obsidian bead at each side.",
      kind: "detail",
      width: 1024,
      height: 1280,
    },
  ],
  related: [
    "brass-pixiu-guardian",
    "hulu-gourd-pendant",
    "five-emperor-coins-charm",
    "obsidian-dome-ring",
  ],
  seo: {
    title: "Pixiu Guardian Bracelet in Black Obsidian & Gold Vermeil",
    description:
      "An 8 mm black obsidian bead bracelet with one 18k gold vermeil pixiu, the winged creature of Chinese legend said to gather and guard wealth. Three sizes.",
  },
};

export default product;
