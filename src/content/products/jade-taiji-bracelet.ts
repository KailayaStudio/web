import type { Product } from "@/lib/types";

const product: Product = {
  slug: "jade-taiji-bracelet",
  sku: "KLY-TAO-01",
  name: "Jade Taiji Bracelet",
  nativeName: {
    romanized: "tàijí",
    gloss: "the supreme ultimate",
  },
  subtitle: "Nephrite jade & gold vermeil",
  collection: "tao",
  category: "bracelets",
  intentions: ["balance-harmony", "inner-peace"],
  tier: "signature",
  price: 98,
  badges: ["signature"],
  featured: true,
  summary:
    "A strand of deep-green nephrite jade with one gold vermeil yin-yang bead: the Taoist taiji, long read as two forces held in balance.",
  description: [
    "A single strand of natural nephrite jade, deep green and polished smooth. At its center sits one round bead in 18k gold vermeil over sterling silver, its face worked in low relief with the yin-yang circle, the *tàijí*: one curve, and a small dot set into each half.",
    "The beads are 8 mm rounds, strung on doubled jeweller's elastic with the knot tucked out of sight. There is no clasp and nothing else on the strand: green, then one point of gold.",
    "It rolls on over the hand and sits close at the wrist. Nephrite is dense; it feels cool at first and warms against the skin. As with any natural stone, color and pattern vary from piece to piece.",
  ],
  meaning: {
    title: "Two forces, one circle",
    body: [
      "[Taiji](/symbols/taiji) means “the supreme ultimate.” The term appears in the commentaries to the *Yijing*, the Book of Changes, where it names the single source from which yin and yang arise. Yin first meant the shaded side of a hill and yang the sunlit side: two aspects of one slope, neither better than the other.",
      "The diagram is younger than the idea. Its two halves are divided by a curve rather than a straight line, and each carries a dot of the other. In Taoist thought nothing is wholly one thing, and every state holds the seed of its opposite. The circle is read as turning. Many wear it as a reminder that balance is a motion, something kept rather than reached.",
      "[Jade](/symbols/jade) has been carved in China since the Neolithic and was long prized above gold. Confucius is said to have likened its qualities to the virtues of a person of character, and it is traditionally worn against the skin.",
    ],
  },
  symbols: ["taiji", "jade"],
  materials: [
    "Natural nephrite jade, deep green, polished",
    "Taiji bead in 18k gold vermeil over sterling silver",
    "Strung on doubled jeweller's elastic; no clasp",
    "Jade is a natural stone: color and pattern vary from piece to piece",
    "Arrives in a linen-wrapped box with a blessing card that tells the story of its symbol",
  ],
  dimensions: [
    "Jade beads: 8 mm round",
    "Taiji bead: 8 mm round",
    "Inner circumference: Small 15 cm, Medium 16.5 cm, Large 18 cm",
    "21 jade beads in Small, 23 in Medium, 25 in Large, each with the one gold bead",
  ],
  options: [
    {
      name: "Size",
      values: ["Small — 15 cm", "Medium — 16.5 cm", "Large — 18 cm"],
      hint: "Measure your wrist, then add 1 cm for a close fit or 2 cm for a relaxed one.",
    },
  ],
  ritual:
    "One custom holds that jade belongs on the left wrist, the side nearer the heart. Wear the taiji facing up, or turn it to the inside of the wrist and keep it to yourself.",
  care: [
    "Roll the bracelet on and off over the hand. Do not stretch it wide or pull on a single bead.",
    "Take it off to swim, shower and sleep. Water, perfume, lotion and sunscreen wear gold vermeil and weaken elastic.",
    "Wipe the jade and the gold bead with a soft dry cloth after wearing. Nephrite needs no polish.",
    "Store it flat, apart from harder stones and metal. Elastic relaxes with time; have the bracelet restrung if it loosens.",
  ],
  images: [
    {
      src: "/images/products/jade-taiji-bracelet/main.webp",
      alt: "A bracelet of twenty-one deep-green nephrite jade beads and one polished gold yin-yang bead, lying in a circle on warm bone-colored plaster in soft daylight.",
      kind: "main",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/jade-taiji-bracelet/scene.webp",
      alt: "The jade bracelet on a woman's wrist with the gold yin-yang bead facing up; an ivory linen sleeve is pushed back and her hand rests on dark, worn wood.",
      kind: "scene",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/jade-taiji-bracelet/detail.webp",
      alt: "Close view of the gold yin-yang bead between polished green jade beads on dark green raw silk, lit warmly from the right; the far side of the bracelet falls out of focus.",
      kind: "detail",
      width: 1024,
      height: 1280,
    },
  ],
  related: [
    "taiji-inlay-pendant",
    "wuxing-bracelet",
    "jade-pebble-necklace",
    "bodhi-seed-bracelet",
  ],
  seo: {
    title: "Jade Taiji Bracelet — nephrite jade & gold yin-yang bead",
    description:
      "An 8 mm nephrite jade bead bracelet with one 18k gold vermeil yin-yang bead. The Taoist taiji, traditionally worn as a sign of balance. Three sizes.",
  },
};

export default product;
