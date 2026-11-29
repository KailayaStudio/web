import type { Product } from "@/lib/types";

const product: Product = {
  slug: "lotus-bloom-ring",
  sku: "KLY-LOT-04",
  name: "Lotus Bloom Ring",
  nativeName: {
    romanized: "padma",
    gloss: "Sanskrit: the lotus",
  },
  subtitle: "Moonstone & gold vermeil",
  collection: "sacred-lotus",
  category: "rings",
  intentions: ["new-beginnings", "inner-peace"],
  tier: "signature",
  price: 88,
  badges: ["new"],
  featured: false,
  summary:
    "A slim gold vermeil band that opens into a lotus around one white moonstone. In Buddhist tradition, the flower of a mind that rises clean.",
  description: [
    "A slim ring with one flower. The band is a round wire of 18k gold vermeil over sterling silver, about 1.5 mm thick. At the top it opens into a lotus about 14 mm across, holding one natural moonstone: a 6 mm round cabochon, milky white, with a blue sheen that moves as the hand turns.",
    "The lotus is cast in sterling silver with two layers of pointed petals. The inner row stands close around the stone; the outer row spreads flat. Flower and band are finished in gold and polished bright, and the moonstone is set in a plain bezel.",
    "The flower sits flat across the finger and stands about 7 mm above it. The [size guide](/size-guide) explains how to measure. Color and pattern vary from piece to piece.",
  ],
  meaning: {
    title: "A flower that opens above the water",
    body: [
      "The lotus roots in pond mud, climbs through the water and opens in clear air. A bloom opens in the morning and closes again later in the day. Buddhist traditions made [the lotus](/symbols/lotus) their central flower. In an early discourse the Buddha compares himself to a lotus that is born in the water, rises above it and stands unstained.",
      "This ring shows the flower open. In Buddhist art a closed bud is often read as a mind not yet awake, and an open bloom as awakening. *Liánhuá* is the classical Chinese word for “lotus flower”, and the one kept in Buddhist texts: it stands in the Chinese title of the *Lotus Sutra*, “Sutra of the Lotus Flower of the Wonderful Dharma”.",
      "At the center is a moonstone, a feldspar whose blue sheen comes from light scattering between thin layers inside the stone. In India it has long been associated with the moon. Many wear a lotus to mark [a new start](/intentions/new-beginnings) after a difficult period, or as a daily reminder of a clear mind.",
    ],
  },
  symbols: ["lotus"],
  materials: [
    "Natural moonstone, a feldspar: one round cabochon, milky white with a blue sheen",
    "Lotus, bezel and band in 18k gold vermeil over sterling silver",
    "Moonstone is a natural stone: color and pattern vary from piece to piece, and the blue sheen is stronger in some stones than in others",
    "Arrives in a linen-wrapped box with a blessing card that tells the story of its symbol",
  ],
  dimensions: [
    "Lotus: about 14 mm across; stands about 7 mm above the finger",
    "Moonstone: 6 mm round cabochon",
    "Band: round wire, about 1.5 mm",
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
    "Lotus flowers are traditionally offered at Buddhist altars. Many wear the flower every day as a reminder of a clear mind, or give it to someone at the start of something new.",
  care: [
    "Moonstone is about 6 to 6.5 on the Mohs scale and can split along its natural cleavage if struck. Take the ring off for gym work, gardening and anything that knocks the hand.",
    "Put it on after hand cream and perfume, and remove it to wash, swim or bathe. Vermeil is gold over silver and wears soonest where soap, chlorine and friction meet it.",
    "Wipe with a soft dry cloth. Do not use ultrasonic or steam cleaners, silver dip or abrasive polish, and keep the stone away from strong heat.",
    "Store the ring alone in its box. Harder stones can scratch moonstone, and the points of the petals can mark softer pieces.",
  ],
  images: [
    {
      src: "/images/products/lotus-bloom-ring/main.webp",
      alt: "A slim gold ring standing on bone-colored plaster, in three-quarter view: the band opens at the top into a gold lotus with two layers of pointed petals around a round white moonstone that shows a blue sheen.",
      kind: "main",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/lotus-bloom-ring/scene.webp",
      alt: "A hand resting palm down on folds of pale gray silk, the gold lotus ring with its white moonstone worn on the middle finger; dark leaves and the edge of a wooden tray sit out of focus behind.",
      kind: "scene",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/lotus-bloom-ring/detail.webp",
      alt: "Close view of the gold lotus lying on dark green raw silk: pointed petals with raised edges around a milky white moonstone in a plain bezel, a streak of blue light inside the stone and the band out of focus behind.",
      kind: "detail",
      width: 1024,
      height: 1280,
    },
  ],
  related: [
    "lotus-jade-pendant",
    "lotus-mandala-medallion",
    "bodhi-seed-bracelet",
    "auspicious-cloud-necklace",
  ],
  seo: {
    title: "Lotus Moonstone Ring in 18k Gold Vermeil",
    description:
      "A slim 18k gold vermeil ring that opens into a two-layered lotus around a 6 mm white moonstone. The lotus is the Buddhist flower of a clear mind.",
  },
};

export default product;
