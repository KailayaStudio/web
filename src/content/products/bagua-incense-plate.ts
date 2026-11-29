import type { Product } from "@/lib/types";

const product: Product = {
  slug: "bagua-incense-plate",
  sku: "KLY-TAO-05",
  name: "Bagua Incense Plate",
  nativeName: {
    romanized: "bāguà",
    gloss: "the eight trigrams",
  },
  subtitle: "Solid brass, hand-finished",
  collection: "tao",
  category: "home-living",
  intentions: ["inner-peace", "balance-harmony"],
  tier: "signature",
  price: 64,
  badges: [],
  featured: false,
  summary:
    "A solid brass plate for one stick of incense, engraved with the bagua: eight trigrams long read as a map of heaven, earth and change.",
  description: [
    "A round plate of solid brass, 11 cm across, made to hold one stick of incense and catch its ash. The face is engraved with the eight trigrams, set in a ring around a small raised boss with a single hole at its center. No letters, no characters.",
    "The brass is turned, then finished by hand to an aged satin grain, with fine concentric brushing that shows when light crosses it. Each trigram is three short bars, whole or broken, cut as grooves a shade darker than the face.",
    "It lies low and flat; a shallow rim keeps the ash on the brass, and the stick stands upright in the boss. Incense is not included. [The Balance Ritual Set](/products/balance-ritual-set) adds sandalwood incense and the Jade Taiji Bracelet.",
  ],
  meaning: {
    title: "Eight trigrams, one stick of incense",
    body: [
      "The [bagua](/symbols/bagua), *bāguà*, are eight figures of three lines each. A line is solid, for yang, or broken, for yin; three lines allow eight combinations and no more. Tradition credits them to the legendary sage Fu Xi and pairs each with an image from nature: heaven, earth, thunder, wind, water, fire, mountain, lake.",
      "The plate follows the arrangement called Earlier Heaven, in which opposites face each other across the circle. Three solid lines, heaven, sit across from three broken lines, earth; fire faces water. Many read the ring as a map of change, each state already turning toward the next.",
      "In Chinese, the word for incense also means fragrance. Incense has been burned in China for more than two thousand years, in temples, at household altars and in the scholar's study. A stick was also a measure of time: Chan monasteries have long timed a period of sitting by the burning of one. Here it stands at the center of the trigrams, where the [Bagua Signet Ring](/products/bagua-signet-ring) carries the yin-yang.",
    ],
  },
  symbols: ["bagua"],
  materials: [
    "Solid brass, hand-finished to an aged satin grain",
    "Eight trigrams engraved in the face in the Earlier Heaven arrangement; no letters or characters",
    "Raised central boss with a single hole for one stick of incense",
    "Brass darkens slowly with air, smoke and handling; each plate will age a little differently",
    "Arrives in a linen-wrapped box with a blessing card that tells the story of its symbol",
  ],
  dimensions: [
    "Diameter: 11 cm (110 mm)",
    "Height at the rim: about 9 mm",
    "Central boss: about 9 mm across; takes one incense stick up to 2 mm thick",
    "Each trigram: about 15 mm wide",
  ],
  options: [],
  ritual:
    "Stand one stick upright in the center, light the tip, then blow out the flame so the stick smolders. Many sit quietly until it has burned down, an old way of measuring a pause.",
  care: [
    "Let the ash cool, then tip it out and wipe the plate with a soft dry cloth.",
    "For resin marks left by incense, use a cloth dampened with warm water and a drop of mild soap, then dry the brass at once.",
    "Brass darkens with time. Leave the patina, or even it with a soft cloth; metal polish and abrasive pads strip the aged finish and brighten the engraved lines.",
    "Burn incense on a level surface, away from curtains and drafts, and never leave it unattended.",
  ],
  images: [
    {
      src: "/images/products/bagua-incense-plate/main.webp",
      alt: "A round satin-brass incense plate engraved with a ring of eight trigrams around a small raised center with a single hole, lying flat on warm bone-colored plaster in soft daylight.",
      kind: "main",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/bagua-incense-plate/scene.webp",
      alt: "The brass plate on a dark wooden side table with one incense stick burning upright at its center, a thin thread of smoke rising and a few flecks of ash on the brass; a small ivory ceramic cup of tea stands behind it in window light.",
      kind: "scene",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/bagua-incense-plate/detail.webp",
      alt: "Close view of the trigram of three unbroken bars cut into the brushed brass, lit warmly from the right, with the rim of the plate and dark green raw silk behind it; the central boss lies out of focus in the foreground.",
      kind: "detail",
      width: 1024,
      height: 1280,
    },
  ],
  related: [
    "balance-ritual-set",
    "bagua-signet-ring",
    "lotus-incense-burner",
    "himalayan-singing-bowl",
  ],
  seo: {
    title: "Bagua Incense Plate — solid brass, eight trigrams",
    description:
      "A solid brass incense plate, 11 cm across, engraved with the eight trigrams of the bagua. Holds one stick and catches its ash. Hand-finished satin brass.",
  },
};

export default product;
