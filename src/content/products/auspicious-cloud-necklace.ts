import type { Product } from "@/lib/types";

const product: Product = {
  slug: "auspicious-cloud-necklace",
  sku: "KLY-FOR-03",
  name: "Auspicious Cloud Necklace",
  nativeName: {
    romanized: "xiángyún",
    gloss: "auspicious clouds",
  },
  subtitle: "Gold vermeil",
  collection: "fortune",
  category: "necklaces",
  intentions: ["new-beginnings", "abundance"],
  tier: "signature",
  price: 98,
  badges: [],
  featured: false,
  summary:
    "An openwork cloud in 18k gold vermeil, held level on a fine chain. The auspicious cloud is a traditional Chinese sign of good fortune on its way.",
  description: [
    "A single cloud drawn in gold: three rounded lobes above, two curls turning inward below. This is the auspicious cloud of Chinese ornament, in its traditional lobed form. The pendant is 18 mm wide, in 18k gold vermeil over sterling silver.",
    "It is openwork. The cloud is one rounded line with nothing filled in, polished bright all round, so skin or cloth shows through and the piece changes with what it is worn over.",
    "There is no bail. A fine cable chain in 18k gold vermeil with a lobster clasp joins a small ring at each side of the cloud, so it sits flat, level and centered. It arrives in a linen-wrapped box with a blessing card that tells the story of its symbol.",
  ],
  meaning: {
    title: "The cloud as a good omen",
    body: [
      "[Xiangyun](/symbols/xiangyun), *xiángyún*, are the “auspicious clouds” of Chinese ornament. Curling cloud patterns drift across Han-dynasty lacquer and silk. The lobed form used here took shape in later dynasties and appears across the robes, porcelain and carved stone of the Ming and Qing courts.",
      "Clouds bring rain, and rain brings the harvest. In myth they carry dragons and immortals across the sky, and court histories recorded many-colored clouds as omens of good government. The word helps too: *yún*, cloud, sounds close to *yùn*, luck. The head of the motif shares its outline with the *rúyì*, the scepter whose name means “as you wish”.",
      "So the cloud is traditionally read as a wish that good fortune is on its way, and as a wish for rising. An old blessing for someone starting a new post is “to step straight up into the blue clouds”. Many give it to mark a [new beginning](/intentions/new-beginnings).",
    ],
  },
  symbols: ["xiangyun"],
  materials: [
    "Cloud pendant in 18k gold vermeil over sterling silver, polished",
    "Fine cable chain in 18k gold vermeil with a lobster clasp",
    "Chain joined to a small ring at each side of the cloud; no bail",
  ],
  dimensions: [
    "Cloud: 18 mm wide, about 12 mm tall",
    "Gold line: about 1.2 mm across",
    "Chain: 1 mm cable",
    "Overall length, cloud included: 40 cm / 16 in, 45 cm / 18 in or 50 cm / 20 in",
  ],
  options: [
    {
      name: "Length",
      values: ["40 cm / 16 in", "45 cm / 18 in", "50 cm / 20 in"],
      hint: "45 cm sits just below the collarbone on most.",
    },
  ],
  ritual:
    "The cloud is a traditional wish for someone starting out: a new post, a new home, a new year. Many wear it every day, alone, with the cloud level at the base of the neck or just below the collarbone.",
  care: [
    "Put it on last, after perfume, sunscreen and hair products; alcohol and oils dull gold vermeil over time.",
    "Take it off to swim, shower, exercise or sleep. Chlorine, salt water and sweat wear the gold layer, and a fine chain kinks under strain.",
    "Wipe it with a soft dry cloth after wearing. No silver dip, no treated polishing cloths and no ultrasonic cleaners; they strip the gold.",
    "Store it fastened and flat in its box, on its own, so the chain does not knot and the open curls do not catch on other pieces.",
  ],
  images: [
    {
      src: "/images/products/auspicious-cloud-necklace/main.webp",
      alt: "A fine gold chain, clasp fastened, lying in an open curve on a bone-colored surface, with a small openwork gold cloud fixed level at its lowest point: three rounded lobes above two inward curls.",
      kind: "main",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/auspicious-cloud-necklace/scene.webp",
      alt: "The gold cloud necklace worn over a deep forest-green silk dress with a high round neckline; the openwork cloud rests level on the silk below the base of the neck, the fine chain running up either side of the bare throat.",
      kind: "scene",
      width: 1024,
      height: 1280,
    },
    {
      src: "/images/products/auspicious-cloud-necklace/detail.webp",
      alt: "Close view of the polished gold cloud on dark green raw silk, lit warmly from the right: the rounded outline, the two inward spiral curls and the small ring at each side where the chain joins.",
      kind: "detail",
      width: 1024,
      height: 1280,
    },
  ],
  related: [
    "hulu-gourd-pendant",
    "red-thread-bracelet",
    "lotus-bloom-ring",
    "pixiu-guardian-bracelet",
  ],
  seo: {
    title: "Auspicious Cloud Necklace (Xiangyun) in 18k Gold Vermeil",
    description:
      "An 18 mm openwork auspicious cloud in 18k gold vermeil on a fine cable chain. Xiangyun, a traditional Chinese sign of good fortune and new beginnings.",
  },
};

export default product;
