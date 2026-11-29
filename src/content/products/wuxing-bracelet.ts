import type { Product } from "@/lib/types";

const product: Product = {
  slug: "wuxing-bracelet",
  sku: "KLY-TAO-04",
  name: "Wu Xing Bracelet",
  nativeName: {
    romanized: "wǔxíng",
    gloss: "the five phases",
  },
  subtitle: "Five stones for the five elements",
  collection: "tao",
  category: "bracelets",
  intentions: ["balance-harmony", "new-beginnings"],
  tier: "signature",
  price: 78,
  badges: [],
  featured: false,
  summary:
    "A slim bracelet of five stones in the colors of the five phases, strung in the order in which each is said to feed the next.",
  description: [
    "A slim strand of 6 mm stone beads in five groups, one for each phase: sage-green aventurine for wood, deep red carnelian for fire, natural nephrite jade in honey yellow for earth and milky white for metal, black obsidian for water. The tones are muted, not bright.",
    "The beads are polished and strung on doubled jeweller's elastic in the generating order, so each stone sits beside the one it is said to feed. A plain 3 mm bead in 18k gold vermeil over sterling silver marks each change of color. There is no clasp.",
    "It rolls on over the hand and sits close and light at the wrist, slim enough to wear beside a watch. Color and pattern vary from piece to piece.",
  ],
  meaning: {
    title: "Each one feeds the next",
    body: [
      "[Wu xing](/symbols/wuxing), *wǔxíng*, is usually translated “the five elements,” but its second syllable means to walk or to move, and many scholars prefer “five phases.” Wood, fire, earth, metal and water are listed in the *Book of Documents*, one of the oldest Chinese classics. By the Han dynasty each had been given a color, a season and a direction.",
      "The bracelet follows the order of the generating cycle. Wood feeds fire. Fire leaves ash, which becomes earth. Earth bears metal. Metal gives rise to water, and water nourishes wood. Green stands for wood and spring, red for fire and summer, yellow for earth and the center, white for metal and autumn, black for water and winter.",
      "The old correspondence is with color, not with any species of stone; the five here were chosen for their hue. The scheme runs through Taoist thought, the old calendar and feng shui, and it has no strongest member. Many wear the five together as a sign of balance, or to mark a beginning. The journal has [a plain guide to wu xing](/journal/five-elements-wu-xing-guide).",
    ],
  },
  symbols: ["wuxing"],
  materials: [
    "Green aventurine, red carnelian and black obsidian; natural nephrite jade in honey yellow and milky white",
    "Five spacer beads in 18k gold vermeil over sterling silver",
    "Strung on doubled jeweller's elastic; no clasp",
    "Natural materials throughout: color and pattern vary from piece to piece",
    "Arrives in a linen-wrapped box with a blessing card that tells the story of its symbol",
  ],
  dimensions: [
    "Stone beads: 6 mm round",
    "Gold spacer beads: 3 mm round",
    "Inner circumference: Small 15 cm, Medium 16.5 cm, Large 18 cm",
  ],
  options: [
    {
      name: "Size",
      values: ["Small — 15 cm", "Medium — 16.5 cm", "Large — 18 cm"],
      hint: "Measure your wrist, then add 1 cm for a close fit or 2 cm for a relaxed one.",
    },
  ],
  ritual:
    "There is no fixed rule for wearing it: either wrist, any stone uppermost. It suits the start of something, a new year or a new home, when the wish is for things to come in their right order.",
  care: [
    "Roll the bracelet on and off over the hand. Do not stretch it wide or pull on a single bead.",
    "Take it off to swim, shower and sleep. Water, perfume, lotion and sunscreen wear gold vermeil and weaken elastic.",
    "Obsidian is glass and can chip, and the five stones differ in hardness. Keep the bracelet from knocking against tile, stone or metal.",
    "Wipe the beads with a soft dry cloth after wearing and store the bracelet flat in its box, apart from harder pieces. Have it restrung if the elastic loosens.",
  ],
  images: [
    {
      src: "/images/products/wuxing-bracelet/main.webp",
      alt: "A slim bracelet of small round stone beads in five color groups, sage green, deep red, honey yellow, milky white and black, with a small gold bead between each group, lying in a circle on warm bone-colored plaster in soft daylight.",
      kind: "main",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/wuxing-bracelet/scene.webp",
      alt: "The bracelet on a wrist below a rolled ivory linen cuff: five green aventurine beads between two small gold beads, with black obsidian to one side and red carnelian to the other. The hand rests palm down on the blank page of an open cloth-bound book.",
      kind: "scene",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/wuxing-bracelet/detail.webp",
      alt: "Close view on dark green raw silk, lit warmly from the right: one small polished gold bead between honey-yellow jade beads and deep red carnelian beads; the far side of the bracelet is a blur of white, black and green.",
      kind: "detail",
      width: 1024,
      height: 1280,
    },
  ],
  related: [
    "jade-taiji-bracelet",
    "bagua-signet-ring",
    "red-thread-bracelet",
    "jade-pebble-necklace",
  ],
  seo: {
    title: "Wu Xing Bracelet — five element stone bead bracelet",
    description:
      "A 6 mm bead bracelet of aventurine, carnelian, jade and obsidian in the order of the five phases, wu xing, with gold vermeil spacers. Three sizes.",
  },
};

export default product;
