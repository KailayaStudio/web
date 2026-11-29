import type { Product } from "@/lib/types";

const product: Product = {
  slug: "bagua-signet-ring",
  sku: "KLY-TAO-03",
  name: "Bagua Signet Ring",
  nativeName: {
    romanized: "bāguà",
    gloss: "the eight trigrams",
  },
  subtitle: "Engraved gold vermeil",
  collection: "tao",
  category: "rings",
  intentions: ["balance-harmony", "protection", "strength-courage"],
  tier: "premium",
  price: 148,
  badges: [],
  featured: false,
  summary:
    "A round signet ring in 18k gold vermeil, engraved with a yin-yang ringed by the eight trigrams: the bagua, an old Chinese diagram of change.",
  description: [
    "A signet ring with a round, flat face, 15 mm across, in 18k gold vermeil over sterling silver. Where a signet once carried a seal, this one carries a diagram: a small yin-yang ringed by the eight trigrams. No letters, no characters.",
    "The face is brushed to a soft grain, so the engraving reads by its shadow. Each trigram is three short bars, solid or broken, cut shallow and square. Half of the yin-yang is recessed and left matte. Shoulders and band are polished bright.",
    "The band is broad at the shoulders and tapers to about 4 mm at the back, so the ring sits low and steady. A signet is traditionally worn on the little or index finger; the [size guide](/size-guide) explains how to measure.",
  ],
  meaning: {
    title: "Eight figures of three lines",
    body: [
      "The *bāguà* are eight figures of three lines each. A line is solid, for yang, or broken, for yin; three lines allow eight combinations and no more. Tradition credits the figures to the legendary sage Fuxi and pairs each with an image from nature: heaven, earth, thunder, wind, water, fire, mountain, lake. Doubled, they give the sixty-four hexagrams of the *Yijing*, the Book of Changes.",
      "The ring follows the arrangement called Earlier Heaven, in which opposites face across the circle. Three solid lines, heaven, stand at the top and three broken lines, earth, at the bottom; fire faces water. At the center is the [taiji](/symbols/taiji). The Great Commentary to the *Yijing* names it as the source: from it come yin and yang, and from them, by stages, the eight trigrams.",
      "In feng shui, a [bagua](/symbols/bagua) is traditionally hung above a door, where it is said to turn ill fortune away, and many wear the figure as a guard. Others read it more plainly, as a map of change: every state has its opposite, and nothing stays fixed.",
    ],
  },
  symbols: ["bagua", "taiji"],
  materials: [
    "18k gold vermeil over sterling silver",
    "Flat round face brushed to a satin grain; shoulders and band polished bright",
    "Engraved with the taiji and the eight trigrams, left in bare gold without enamel or darkening",
    "Arrives in a linen-wrapped box with a blessing card that tells the story of its symbol",
  ],
  dimensions: [
    "Face: 15 mm in diameter, flat",
    "Taiji at the center: about 6 mm across",
    "Band: broad at the shoulders, tapering to about 4 mm at the back",
    "Whole US sizes 5 to 10",
  ],
  options: [
    {
      name: "Size",
      values: ["US 5", "US 6", "US 7", "US 8", "US 9", "US 10"],
      hint: "Between sizes? Choose the larger.",
    },
  ],
  ritual:
    "In feng shui the bagua is traditionally hung at a threshold, facing out. On the hand, many wear it in the same spirit: face out, on the hand they lead with.",
  care: [
    "Vermeil is gold over silver. Put the ring on after hand cream and perfume, and take it off to wash, swim or bathe; soap, chlorine and friction wear the gold soonest.",
    "Remove it for gym work, gardening and anything that grips metal. A flat brushed face shows scratches sooner than a polished one.",
    "Wipe with a soft dry cloth, along the grain of the face, and lift dust from the engraving with a soft dry brush. Do not use silver dip, abrasive polish or ultrasonic cleaners.",
    "Store it alone in its box or a soft pouch, away from harder pieces.",
  ],
  images: [
    {
      src: "/images/products/bagua-signet-ring/main.webp",
      alt: "A gold signet ring standing upright on bone-colored plaster, seen from slightly above: its round brushed face is engraved with a small yin-yang ringed by the eight trigrams, above a polished, tapering band.",
      kind: "main",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/bagua-signet-ring/scene.webp",
      alt: "A hand resting around a small celadon cup of green tea on a dark wooden table, the gold signet ring on the index finger with its engraved face toward the camera and an ivory linen cuff at the wrist.",
      kind: "scene",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/bagua-signet-ring/detail.webp",
      alt: "Close view of the ring's face on dark green raw silk: a yin-yang cut in low relief at the center and the eight trigrams around it, three bars each, in brushed gold lit warmly from the right.",
      kind: "detail",
      width: 1024,
      height: 1280,
    },
  ],
  related: [
    "taiji-inlay-pendant",
    "bagua-incense-plate",
    "obsidian-dome-ring",
    "dorje-pendant",
  ],
  seo: {
    title: "Bagua Signet Ring: Eight Trigrams in 18k Gold Vermeil",
    description:
      "A 15 mm round signet ring in 18k gold vermeil, engraved with the yin-yang and the eight trigrams of the bagua in the Earlier Heaven arrangement.",
  },
};

export default product;
