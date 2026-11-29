import type { Product } from "@/lib/types";

const product: Product = {
  slug: "lotus-jade-pendant",
  sku: "KLY-LOT-01",
  name: "Lotus Jade Pendant",
  nativeName: {
    romanized: "padma",
    gloss: "Sanskrit: the lotus",
  },
  subtitle: "Nephrite jade & gold vermeil",
  collection: "sacred-lotus",
  category: "necklaces",
  intentions: ["inner-peace", "new-beginnings"],
  tier: "premium",
  price: 158,
  badges: ["signature"],
  featured: true,
  summary:
    "A 20 mm disc of dark nephrite jade in a gold vermeil frame, a raised lotus at its center: the flower that opens clean above the mud.",
  description: [
    "A round pendant, 20 mm across. The stone is natural nephrite jade in a dark spinach green, cut as a disc and polished to a low dome. A slim frame of 18k gold vermeil over sterling silver holds it at the edge.",
    "At the center sits one lotus in low relief: five petals opening upward from a small rounded base. It is cast in sterling silver, finished in the same gold, and set onto the face of the stone. The metal is polished bright. The jade keeps its own soft mottling, which differs from piece to piece.",
    "The pendant hangs from a plain bail on a fine cable chain with a lobster clasp. It is small and lies flat. At 45 cm it rests just below the collarbone.",
  ],
  meaning: {
    title: "Out of the mud, unstained",
    body: [
      "The lotus roots in the mud of a pond, climbs through the water and opens above the surface with nothing clinging to its petals. Buddhist traditions across Asia have long taken [the lotus](/symbols/lotus) as an image of the awakened mind: in the world, and not soiled by it. Buddhas and bodhisattvas are shown seated on an open bloom.",
      "Chinese scholars read the flower in a similar way. In the eleventh century Zhou Dunyi called it the gentleman among flowers: “it rises from the mud unstained.” The bloom closes late in the day and opens again in the morning, and many wear it to mark a new start.",
      "The stone carries its own meaning. [Jade](/symbols/jade) has been worked in China since the Neolithic, and Confucian texts compare its qualities — warm, even, hiding no flaw — to those of a person of good character. It is traditionally worn close to the skin.",
    ],
  },
  symbols: ["lotus", "jade"],
  materials: [
    "Natural nephrite jade, dark spinach green",
    "Frame, lotus and bail in 18k gold vermeil over sterling silver",
    "Fine cable chain in 18k gold vermeil with a lobster clasp",
    "Jade is a natural stone: color and pattern vary from piece to piece",
    "Arrives in a linen-wrapped box with a blessing card that tells the story of its symbol",
  ],
  dimensions: [
    "Pendant: 20 mm diameter; approx. 26 mm drop including the bail",
    "Lotus relief: approx. 11 mm across",
    "Chain: 1 mm cable, in 40 cm / 16 in, 45 cm / 18 in or 50 cm / 20 in",
  ],
  options: [
    {
      name: "Length",
      values: ["40 cm / 16 in", "45 cm / 18 in", "50 cm / 20 in"],
      hint: "45 cm sits just below the collarbone on most.",
    },
  ],
  ritual:
    "In Chinese custom jade is worn against the skin and is often given at a beginning, such as a birth or a marriage. Many wear the lotus every day, alone on its chain, as a reminder of a clear mind.",
  care: [
    "Put it on last, after perfume, lotion and sunscreen. Vermeil is gold over silver and wears soonest where chemicals and friction meet it.",
    "Remove before swimming, bathing or exercise. Chlorine and salt water dull the gold.",
    "Wipe the jade and the frame with a soft dry cloth after wear. Do not use ultrasonic cleaners, silver dip or abrasive polish.",
    "Nephrite is tough, but a sharp knock on a hard surface can chip it. Store the pendant on its own in its box, with the chain clasped.",
  ],
  images: [
    {
      src: "/images/products/lotus-jade-pendant/main.webp",
      alt: "A round pendant of dark green nephrite jade in a slim gold frame, with a small raised gold lotus at its center, lying on bone-colored plaster with its fine gold chain in an open curve.",
      kind: "main",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/lotus-jade-pendant/scene.webp",
      alt: "The jade and gold lotus pendant worn on a fine gold chain just below the collarbones, above the neckline of a black silk top, in warm window light.",
      kind: "scene",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/lotus-jade-pendant/detail.webp",
      alt: "Close view of the raised gold lotus on the polished dark green jade disc, the gold frame catching warm light, resting on dark green raw silk.",
      kind: "detail",
      width: 1024,
      height: 1280,
    },
  ],
  related: [
    "lotus-bloom-ring",
    "bodhi-seed-bracelet",
    "jade-taiji-bracelet",
    "auspicious-cloud-necklace",
  ],
  seo: {
    title: "Lotus Jade Pendant in Nephrite & 18k Gold Vermeil",
    description:
      "A 20 mm nephrite jade pendant with a raised gold lotus, on a fine 18k gold vermeil chain. The lotus is the traditional image of a mind that rises clean.",
  },
};

export default product;
