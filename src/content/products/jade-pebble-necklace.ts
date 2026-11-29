import type { Product } from "@/lib/types";

const product: Product = {
  slug: "jade-pebble-necklace",
  sku: "KLY-EAR-04",
  name: "Jade Pebble Necklace",
  nativeName: {
    romanized: "yù",
    gloss: "jade",
  },
  subtitle: "Celadon nephrite jade & gold vermeil",
  collection: "sacred-earth",
  category: "necklaces",
  intentions: ["balance-harmony", "protection"],
  tier: "signature",
  price: 98,
  badges: ["new"],
  featured: false,
  summary:
    "A 14 mm pebble of pale celadon nephrite jade on a fine gold vermeil chain. Uncarved: the stone is the symbol, traditionally worn against the skin.",
  description: [
    "A single pebble of natural nephrite jade, about 14 mm across, in pale celadon green: the gray-green of an old Chinese glaze long praised for its likeness to jade. It hangs from a small plain bail of 18k gold vermeil over sterling silver, on a fine cable chain in 18k gold vermeil with a lobster clasp.",
    "The stone is ground and polished into the shape of a river pebble: a soft rounded triangle, broader at the base, with no facet or carving. The finish is waxy, not glassy: the natural luster of nephrite. Color, pattern and outline vary from piece to piece.",
    "The pebble is small and lies flat. At 45 cm it rests just below the collarbone. Jade is cool when first put on and warms on the skin.",
  ],
  meaning: {
    title: "The stone that is kept on",
    body: [
      "[Jade](/symbols/jade), *yù* in Chinese, has been worked in China since the Neolithic. A proverb gives its standing: gold has a price; jade has none. The classical jade is nephrite, and the nephrite most prized came as water-worn pebbles from the rivers of Khotan, far to the west, gathered rather than quarried. A pebble is the stone as it was found.",
      "The *Book of Rites* has Confucius compare jade to a person of good character: its warm luster is kindness, its fine close grain is intelligence, its edges that do not cut are justice. The same book says that a gentleman does not, without good cause, let his jade leave his person.",
      "So jade is traditionally worn against the skin and kept on. It is said to grow more lustrous with wear, and many wear it as a guardian: in folk belief, a piece that cracks has taken a blow meant for its owner. These are customs, not promises. This pendant has no carving and no emblem. The stone is the whole of the symbol.",
    ],
  },
  symbols: ["jade"],
  materials: [
    "Natural nephrite jade, pale celadon green, uncarved, with a soft waxy polish",
    "Bail in 18k gold vermeil over sterling silver",
    "Fine cable chain in 18k gold vermeil with a lobster clasp",
    "Jade is a natural stone: color and pattern vary from piece to piece, and no two pebbles share an outline",
    "Arrives in a linen-wrapped box with a blessing card that tells the story of its symbol",
  ],
  dimensions: [
    "Jade pebble: about 14 mm across, 13 mm high and 6 mm thick",
    "Drop from the top of the bail: about 19 mm",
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
    "By tradition jade is worn against the skin, under a collar or just inside it, and kept on from day to day. It is often given at a beginning, such as a birth or a marriage.",
  care: [
    "Put it on last, after perfume, lotion and sunscreen. Vermeil is gold over silver and wears soonest where chemicals and friction meet it.",
    "Take it off before swimming, bathing or exercise. Chlorine, salt water and sweat dull the gold.",
    "Wipe the jade with a soft cloth, dry or slightly damp, then dry it. No ultrasonic cleaners, steam, silver dip or abrasive polish.",
    "Nephrite is tough but not unbreakable: a sharp knock on tile or stone can chip it. Store the necklace clasped, on its own, in its box.",
  ],
  images: [
    {
      src: "/images/products/jade-pebble-necklace/main.webp",
      alt: "A small rounded pebble of pale celadon-green jade hanging from a plain gold bail on a fine gold chain with a lobster clasp, laid in an open teardrop curve on bone-colored plaster.",
      kind: "main",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/jade-pebble-necklace/scene.webp",
      alt: "The jade pebble necklace worn on bare skin just below the collarbones, inside the open collar of a white cotton shirt, in bright daylight.",
      kind: "scene",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/jade-pebble-necklace/detail.webp",
      alt: "Close view of the pale green jade pebble and its polished gold bail lying on rough dark slate, the waxy surface and faint clouding of the stone lit warmly from the right.",
      kind: "detail",
      width: 1024,
      height: 1280,
    },
  ],
  related: [
    "ping-an-kou-pendant",
    "jade-taiji-bracelet",
    "raw-amethyst-pendant",
    "obsidian-dome-ring",
  ],
  seo: {
    title: "Jade Pebble Necklace in Celadon Nephrite & Gold Vermeil",
    description:
      "A 14 mm pebble of natural celadon nephrite jade on a fine 18k gold vermeil chain. Uncarved, and traditionally worn against the skin every day.",
  },
};

export default product;
