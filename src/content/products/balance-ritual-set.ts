import type { Product } from "@/lib/types";

const product: Product = {
  slug: "balance-ritual-set",
  sku: "KLY-TAO-06",
  name: "The Balance Ritual Set",
  subtitle: "Jade Taiji Bracelet, Bagua Incense Plate & sandalwood incense",
  collection: "tao",
  category: "gift-sets",
  intentions: ["balance-harmony", "inner-peace"],
  tier: "premium",
  price: 168,
  badges: [],
  featured: false,
  summary:
    "The Jade Taiji Bracelet and the Bagua Incense Plate in one linen-wrapped box, with twenty sticks of sandalwood: the yin-yang and its ring of eight trigrams.",
  description: [
    "A forest-green linen box with an ivory insert fitted to four things. On the left lies the [Bagua Incense Plate](/products/bagua-incense-plate), solid brass engraved with the eight trigrams. On the right, the [Jade Taiji Bracelet](/products/jade-taiji-bracelet): deep-green nephrite with one gold vermeil yin-yang bead. Along the front run twenty sticks of sandalwood incense in a paper band, and a blessing card sits beside the bracelet.",
    "The two pieces come from one diagram. On the traditional chart the trigrams ring a small yin-yang at the center. Here the circle goes out on the wrist, and the ring stays at home, holding one stick at a time.",
    "The lid is stamped with the house emblem, small, in gold foil. Choose the size of the bracelet; the set arrives ready to give.",
  ],
  meaning: {
    title: "The circle at the center of the eight",
    body: [
      "In Taoist thought the [taiji](/symbols/taiji), “the supreme ultimate,” is the single source from which yin and yang arise. A commentary to the *Book of Changes* sets out the sequence: the supreme ultimate gives rise to the two forces, the two to four images, and the four to the eight trigrams. The traditional diagram follows that order: the yin-yang at the center, the trigrams in a ring around it.",
      "The [bagua](/symbols/bagua) are those eight figures of three lines each, solid for yang and broken for yin, read as heaven, earth, thunder, wind, water, fire, mountain and lake. In the Earlier Heaven arrangement, which the plate follows, each faces its opposite across the circle. Many read the ring as a picture of change, and the circle at its center as the balance that change turns on.",
      "Incense belongs to the same world. It has long been burned at Taoist altars and in the scholar's study, and one stick was an old measure of a pause. On this plate the stick stands where the yin-yang sits on the chart.",
    ],
  },
  symbols: ["taiji", "bagua"],
  materials: [
    "Jade Taiji Bracelet: natural nephrite jade with one taiji bead in 18k gold vermeil over sterling silver, strung on doubled jeweller's elastic",
    "Bagua Incense Plate: solid brass, hand-finished to an aged satin grain, engraved with the eight trigrams; no letters or characters",
    "Sandalwood stick incense, 20 sticks, held in a plain paper band",
    "Jade is a natural stone, and its color and pattern vary from piece to piece; brass darkens slowly with time",
    "Arrives in a linen-wrapped box with a blessing card that tells the story of its symbols",
  ],
  dimensions: [
    "Box: about 26 × 20 × 5 cm",
    "Bracelet: 8 mm beads; inner circumference Small 15 cm, Medium 16.5 cm, Large 18 cm",
    "Incense plate: 11 cm across, about 9 mm high at the rim",
    "Incense sticks: about 21 cm long",
  ],
  options: [
    {
      name: "Size",
      values: ["Small — 15 cm", "Medium — 16.5 cm", "Large — 18 cm"],
      hint: "Measure your wrist, then add 1 cm for a close fit or 2 cm for a relaxed one.",
    },
  ],
  ritual:
    "Stand one stick in the center of the plate, light it and blow out the flame so it smolders; a single stick was traditionally lit to mark a pause, and many sit quietly until it has burned down. The plate stays on a table or shelf, and the bracelet is worn.",
  care: [
    "Bracelet: roll it on and off over the hand, and take it off to swim, shower and sleep. Wipe the jade and the gold bead with a soft dry cloth after wearing.",
    "Plate: let the ash cool, tip it out and wipe the brass with a soft dry cloth. Metal polish and abrasive pads strip the aged finish.",
    "Keep the incense in its band, dry and away from heat and direct sun.",
    "Burn incense on a level surface, away from curtains and drafts, and never leave it unattended.",
  ],
  includes: [
    "Jade Taiji Bracelet",
    "Bagua Incense Plate",
    "Sandalwood incense, 20 sticks",
    "Blessing card",
    "Linen-wrapped gift box",
  ],
  images: [
    {
      src: "/images/products/balance-ritual-set/main.webp",
      alt: "The Balance Ritual Set in an open forest-green linen box: a round satin-brass incense plate engraved with a ring of eight trigrams, a deep-green jade bracelet with one gold yin-yang bead, a small ivory card and a bundle of thin sandalwood sticks in a paper band, with the lid, stamped with a small gold emblem, leaning behind on warm bone-colored plaster.",
      kind: "main",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/balance-ritual-set/scene.webp",
      alt: "The closed forest-green linen box tied with an ivory cotton ribbon on a pale limestone table, a small gold emblem on its lid; behind it, softly out of focus, the same set stands open with its brass plate, jade bracelet and incense.",
      kind: "scene",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/balance-ritual-set/detail.webp",
      alt: "Close view of the gold yin-yang bead between two green jade beads, resting on the brushed brass plate just beyond a trigram of three broken bars; the raised center of the plate is soft behind it, with dark green silk below.",
      kind: "detail",
      width: 1024,
      height: 1280,
    },
  ],
  related: [
    "jade-taiji-bracelet",
    "bagua-incense-plate",
    "taiji-inlay-pendant",
    "stillness-ritual-set",
  ],
  seo: {
    title: "The Balance Ritual Set — jade taiji bracelet & bagua plate",
    description:
      "A gift set of a nephrite jade bracelet with a gold yin-yang bead, a solid brass bagua incense plate and 20 sticks of sandalwood, in a linen-wrapped box.",
  },
};

export default product;
