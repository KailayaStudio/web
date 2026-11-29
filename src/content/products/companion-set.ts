import type { Product } from "@/lib/types";

const product: Product = {
  slug: "companion-set",
  sku: "KLY-BON-06",
  name: "The Companion Set",
  nativeName: {
    romanized: "xiāngbàn",
    gloss: "to keep each other company",
  },
  subtitle: "Matching jade bracelet & pet collar charm",
  collection: "sacred-bonds",
  category: "pet-charms",
  intentions: ["love-connection", "protection"],
  tier: "signature",
  price: 78,
  badges: [],
  featured: false,
  summary:
    "A red cord bracelet with a small jade ring for you, and a larger ring of jade for the collar of your dog or cat. One wish, worn twice.",
  description: [
    "A pair for a person and an animal who share a house. The bracelet is a fine hand-braided cord in cinnabar red with one 8 mm ring of natural nephrite jade at its center, bound in with fine red thread, and a sliding knot. It is the same bracelet as each of the [Red Thread Pair Bracelets](/products/red-thread-pair-bracelets).",
    "The charm is the [Ping An Pet Charm](/products/ping-an-pet-charm): a 14 mm ring of nephrite on a gold-tone swivel clasp that clips to the D-ring of a collar. The two rings are one shape at two sizes. Color varies from piece to piece, so they are never identical.",
    "Both arrive in a linen-wrapped box with a blessing card that tells the story of its symbol.",
  ],
  meaning: {
    title: "One wish, at the wrist and the collar",
    body: [
      "The set's name means “to keep each other company”. Both pieces carry a [ping an kou](/symbols/ping-an-kou), “the clasp of peace”: a plain ring of jade, round outside and open within. It is traditionally given as a wish that someone goes out and comes home unharmed: to a newborn, to a child leaving for school, to anyone setting out.",
      "The bracelet adds the [red thread](/symbols/red-thread). In a Tang-dynasty tale an old man under the moon ties red cords between people bound to meet, and red cord at the wrist is traditionally worn for luck and protection. The tale is about marriage; the cord now passes between friends, family and anyone whose life is bound up with yours.",
      "Giving the clasp of peace to an animal is a modern use of an old gift, not an ancient custom. The wish is the same, made twice: that the one at the wrist and the one at the collar keep each other company, and both come home. The pieces promise nothing. They record the wish.",
    ],
  },
  symbols: ["ping-an-kou", "red-thread"],
  materials: [
    "Natural nephrite jade, green, uncarved, polished: an 8 mm ring on the bracelet and a 14 mm ring on the charm",
    "Bracelet: hand-braided cotton-silk cord in cinnabar red, the ring bound in fine red thread; sliding knot closure, no metal",
    "Charm: link and swivel lobster clasp in gold-tone stainless steel",
    "Jade is a natural stone; color and pattern vary from piece to piece",
    "Arrives in a linen-wrapped box with a blessing card that tells the story of its symbol",
  ],
  dimensions: [
    "Box: about 12 × 9 × 4 cm",
    "Bracelet: cord about 2 mm thick, jade ring 8 mm across; adjusts from about 14 to 20 cm inner circumference",
    "Charm: jade ring 14 mm across; about 34 mm from the top of the clasp to the foot of the ring, the clasp opening to about 4 mm",
  ],
  options: [],
  ritual:
    "The ping an kou is traditionally a gift for arrivals and departures, and a red cord is by custom fastened by the giver. This set suits the day an animal first comes home: the cord for your wrist, the charm for the D-ring beside the name tag.",
  care: [
    "Take the bracelet off to swim, shower and exercise. Water and sweat fade the red and soften the braid.",
    "Unclip the charm before baths, swimming and grooming. After mud or salt water, rinse it in fresh water and dry it with a soft cloth.",
    "Wipe both jade rings with a soft damp cloth. Nephrite is tough but not unbreakable; a hard knock on tile or stone can chip it.",
    "Check the clasp and link from time to time. Take the charm off if your animal chews at it, and retire it if the metal shows wear.",
  ],
  includes: [
    "Jade ping an kou cord bracelet (adjustable)",
    "Matching Ping An Pet Charm",
    "Blessing card",
    "Linen-wrapped gift box",
  ],
  images: [
    {
      src: "/images/products/companion-set/main.webp",
      alt: "A red braided cord bracelet with one small green jade ring at the front and a sliding knot at the back, lying on bone-colored plaster beside a collar charm: a larger green jade ring on a gold-tone swivel clasp.",
      kind: "main",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/companion-set/scene.webp",
      alt: "A hand resting in the golden fur of a dog's neck, the red cord bracelet with its small jade ring at the wrist; just below, the matching jade charm hangs from the D-ring of a brown leather collar.",
      kind: "scene",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/companion-set/detail.webp",
      alt: "Close view on dark green raw silk of the bracelet's small pale jade ring bound into red braided cord, beside the charm's larger, deeper green ring on its gold-tone link.",
      kind: "detail",
      width: 1024,
      height: 1280,
    },
  ],
  related: [
    "ping-an-pet-charm",
    "red-thread-pair-bracelets",
    "cloud-blessing-pet-tag",
    "ping-an-kou-pendant",
  ],
  seo: {
    title: "The Companion Set: jade cord bracelet & matching pet charm",
    description:
      "A red cord bracelet with an 8 mm nephrite ring and a matching 14 mm jade collar charm for a dog or cat. The ping an kou, a wish for safe return.",
  },
};

export default product;
