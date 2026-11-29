import type { Product } from "@/lib/types";

const product: Product = {
  slug: "dorje-pendant",
  sku: "KLY-HIM-02",
  name: "Dorje Pendant",
  nativeName: {
    romanized: "vajra",
    gloss: "Sanskrit: the thunderbolt",
  },
  subtitle: "Oxidised sterling silver & brass",
  collection: "himalayan",
  category: "pendants-charms",
  intentions: ["strength-courage", "protection"],
  tier: "premium",
  price: 168,
  badges: [],
  featured: false,
  summary:
    "A 34 mm dorje in oxidised sterling silver with a brass sphere and lotus collars: the diamond sceptre of Himalayan Buddhism, an emblem of resolve.",
  description: [
    "A dorje in miniature, 34 mm tall, in oxidised sterling silver and brass. At the center is a brass sphere. A brass collar of lotus petals opens on either side, and from each collar five silver prongs spring: one straight, four curving around it to meet at a point.",
    "The silver is darkened, then polished back, so the recesses stay near black and the edge of each prong shows gray. The brass is matte and deepens in tone with wear. The two ends are alike; there is no front or back.",
    "It hangs from a plain silver bail on a fine cable chain in oxidised sterling silver with a lobster clasp. At 60 cm it rests at the breastbone on most, over a sweater or under a collar.",
  ],
  meaning: {
    title: "Thunderbolt and diamond",
    body: [
      "Dorje is the Tibetan name. The Sanskrit is *vajra*, which means both thunderbolt and diamond. In the Vedic hymns of ancient India it is the weapon of the storm god Indra. Buddhism kept the word and changed its use: the [dorje](/symbols/dorje) became a ritual sceptre and gave its name to Vajrayana, “the diamond vehicle”, the Buddhism of Tibet and the Himalaya.",
      "A diamond cuts and is not cut; a thunderbolt cannot be turned aside. Together they stand for a mind that is clear and cannot be shaken. The form is read part by part: the sphere at the center as emptiness, the five prongs at each end, commonly, as the five wisdoms. One tradition holds that the prongs of Indra's weapon stood open, and that the Buddha pressed them closed.",
      "In ritual the dorje is held in the right hand with a bell in the left: method and wisdom, neither used without the other. Small dorjes have long been worn in the Himalaya as amulets. Many wear one as a sign of [resolve](/intentions/strength-courage), a reminder to hold steady.",
    ],
  },
  symbols: ["dorje"],
  materials: [
    "Prongs and bail: oxidised sterling silver (925 sterling silver, darkened)",
    "Central sphere and lotus-petal collars: brass, matte finish",
    "Fine cable chain in oxidised sterling silver with a lobster clasp",
    "Arrives in a linen-wrapped box with a blessing card that tells the story of its symbol",
  ],
  dimensions: [
    "Pendant: 34 mm tall, about 9 mm across at its widest",
    "Drop, including the bail: about 42 mm",
    "Chain: 50 cm / 20 in, 60 cm / 24 in or 70 cm / 28 in",
    "Cable links: about 1.5 mm wide",
  ],
  options: [
    {
      name: "Length",
      values: ["50 cm / 20 in", "60 cm / 24 in", "70 cm / 28 in"],
      hint: "60 cm rests at the breastbone on most.",
    },
  ],
  ritual:
    "Wear it long, at the breastbone, over clothing or beneath it. Many put it on before a demanding day as a reminder of resolve; given to someone else, it is a wish for a steady mind.",
  care: [
    "The dark finish is a surface layer. Do not use silver dip, metal polish or a treated polishing cloth, which strip it.",
    "Keep it dry. Take it off to bathe, swim and exercise, and put it on after perfume and lotion have dried.",
    "Wipe with a soft dry cloth after wearing. In time the raised edges of the silver brighten and the brass deepens; that is ordinary wear.",
    "Store it in its box or a soft pouch with the clasp fastened, apart from harder pieces, so the chain does not knot.",
  ],
  images: [
    {
      src: "/images/products/dorje-pendant/main.webp",
      alt: "A small dorje pendant in dark oxidised silver, with a brass sphere at its center between two brass lotus-petal collars, lying on warm bone-colored plaster below its dark silver chain, which is laid in a closed circle with the lobster clasp at the top.",
      kind: "main",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/dorje-pendant/scene.webp",
      alt: "The pendant worn on its long fine chain over a charcoal knit crew-neck sweater, hanging at the breastbone of a man seen from the base of the neck to the ribs, in soft window light.",
      kind: "scene",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/dorje-pendant/detail.webp",
      alt: "Close view of the pendant lying on rough dark slate, lit warmly from the right: the brass sphere and lotus petals in focus, and dark silver prongs curving in to a small bead at the tip.",
      kind: "detail",
      width: 1024,
      height: 1280,
    },
  ],
  related: [
    "nine-eye-dzi-bracelet",
    "endless-knot-ring",
    "turquoise-gau-locket",
    "tigers-eye-bracelet",
  ],
  seo: {
    title: "Dorje Vajra Pendant — oxidised sterling silver & brass",
    description:
      "A 34 mm dorje, or vajra, in oxidised sterling silver with a brass sphere and lotus collars, on a long silver chain. The diamond sceptre of the Himalaya.",
  },
};

export default product;
