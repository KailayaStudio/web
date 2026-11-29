import {
  getAllProducts,
  getArticles,
  getCategory,
  getCollection,
  getCollections,
  getFeaturedProducts,
  getIntentions,
  getProduct,
  getProductImage,
  getProductsByCategory,
  getProductsByCollection,
  getProductsByIntention,
  getSymbol,
  toSummary,
} from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";
import type {
  CategorySlug,
  CollectionSlug,
  EditorialImage,
  Product,
  ProductImageKind,
  ProductSummary,
  SymbolEntry,
  SymbolSlug,
} from "@/lib/types";
import type { BrandBlockProps } from "./brand-block";
import type { CategoryTile } from "./category-tiles";
import type { FeatureBannerProps } from "./feature-banner";
import type { HeroProps } from "./hero";
import { createImagePicker, isPublished } from "./home-images";
import type { IntentionTile } from "./intention-tiles";
import type { JournalCard } from "./journal-row";

/* ------------------------------------------------------------------ *
 * The home page's own words and choices. Everything factual (names, prices, copy,
 * photographs and their alt text) is read from the catalog; what lives here is the
 * merchandising: which pieces and photographs go where, and the few lines the page
 * itself speaks in.
 * ------------------------------------------------------------------ */

/** Editorial photographs with fixed paths (DESIGN-SPEC §10). Alt text as briefed to the photographers. */
const editorial = {
  heroWide: {
    src: "/images/editorial/hero-wide.webp",
    alt: "A jade taiji bracelet and a quartz point on a stone ledge, a Himalayan peak at dawn beyond",
    width: 1536,
    height: 1024,
  },
  giftBox: {
    src: "/images/editorial/gift-box.webp",
    alt: "A forest-green linen gift box tied with ribbon, a blessing card beside it",
    width: 1024,
    height: 1280,
  },
  craftHands: {
    src: "/images/editorial/craft-hands.webp",
    alt: "Hands stringing green jade beads at a wooden workbench",
    width: 1024,
    height: 1280,
  },
  materials: {
    src: "/images/editorial/materials.webp",
    alt: "Raw jade, quartz, bodhi seeds, red cord, gold wire and old coins laid out on linen",
    width: 1536,
    height: 1024,
  },
  ritual: {
    src: "/images/editorial/ritual.webp",
    alt: "A bronze singing bowl and a stick of incense in a shaft of morning light",
    width: 1024,
    height: 1280,
  },
} satisfies Record<string, EditorialImage>;

export const HERO_COPY = {
  title: "Ancient wisdom, made to be worn",
  line: "Jade, stone and gold vermeil, each piece made around a symbol of Taoist, Himalayan or Buddhist tradition.",
  cta: { label: "Shop the collection", href: "/shop" },
};

/** Short, checkable statements about what the house sends out. */
export const ASSURANCES = [
  "Natural jade & stone",
  "Gold vermeil & sterling silver",
  "Every symbol explained",
  "Arrives gift-ready",
] as const;

/** The collection given the full-width banner. */
const FEATURED_COLLECTION: CollectionSlug = "tao";

/** The category row, in shelf order, with the worn photographs that represent each best. */
const CATEGORY_ROW: Array<{ slug: CategorySlug; photographs: string[] }> = [
  { slug: "bracelets", photographs: ["tigers-eye-bracelet", "jade-taiji-bracelet"] },
  { slug: "necklaces", photographs: ["ping-an-kou-pendant", "lotus-jade-pendant"] },
  { slug: "rings", photographs: ["obsidian-dome-ring", "bagua-signet-ring"] },
  { slug: "pendants-charms", photographs: ["five-emperor-coins-charm", "turquoise-gau-locket"] },
  { slug: "home-living", photographs: ["himalayan-singing-bowl", "lotus-incense-burner"] },
  { slug: "gift-sets", photographs: [] },
];

/** Marks shown in "A language of symbols". */
const SYMBOL_ROW: SymbolSlug[] = ["taiji", "lotus", "dzi", "pixiu", "ping-an-kou", "hulu", "endless-knot", "xiangyun"];

/** "Given with meaning": gift sets, and jewelry under this price. */
const GIFT_PRICE_LIMIT = 100;
const JEWELRY: ReadonlySet<CategorySlug> = new Set(["bracelets", "necklaces", "rings", "pendants-charms"]);

/* ------------------------------------------------------------------ */

function photo(slug: string, kind: ProductImageKind): EditorialImage | undefined {
  const product = getProduct(slug);
  return product ? getProductImage(product, kind) : undefined;
}

const photos = (products: Product[], kind: ProductImageKind) => products.map((p) => getProductImage(p, kind));

const byPrice = (a: Product, b: Product) => a.price - b.price;

/** "Gift Sets" → "Gift sets", to sit beside the page's other sentence-case labels. */
const sentenceCase = (name: string) => name.charAt(0) + name.slice(1).toLowerCase();

export interface HomeContent {
  hero: HeroProps;
  signature: ProductSummary[];
  categories: CategoryTile[];
  intentions: IntentionTile[];
  banner: Omit<FeatureBannerProps, "id">;
  gifts: ProductSummary[];
  giftSubtitle: string;
  brand: Omit<BrandBlockProps, "id">;
  symbols: SymbolEntry[];
  journal: JournalCard[];
}

/**
 * Everything the home page shows, worked out in page order, so the image picker hands each
 * photograph to the first module that wants it and the later ones take their next choice.
 */
export function getHomeContent(): HomeContent {
  const picker = createImagePicker();
  const pick = picker.pick;
  const products = getAllProducts();
  const giftSets = getProductsByCategory("gift-sets");

  /* Hero ------------------------------------------------------------ */
  const himalayan = getCollection("himalayan");
  const bracelets = getCategory("bracelets");
  const giftCategory = getCategory("gift-sets");
  pick([editorial.heroWide]);
  const hero: HeroProps = {
    image: editorial.heroWide,
    ...HERO_COPY,
    tiles: [
      {
        label: sentenceCase(bracelets?.name ?? "Bracelets"),
        href: "/shop/bracelets",
        image: pick([photo("nine-eye-dzi-bracelet", "scene"), photo("pixiu-guardian-bracelet", "scene")]),
      },
      {
        label: "Shop by intention",
        href: "/intentions",
        image: pick([photo("red-thread-pair-bracelets", "scene")]),
      },
      {
        label: sentenceCase(giftCategory?.name ?? "Gift sets"),
        href: "/shop/gift-sets",
        image: pick([editorial.giftBox, photo("two-halves-pair-necklaces", "scene")]),
      },
      ...(himalayan
        ? [
            {
              label: `${himalayan.name} collection`,
              href: `/collections/${himalayan.slug}`,
              image: pick([himalayan.cover, photo("turquoise-gau-locket", "scene")]),
            },
          ]
        : []),
    ],
  };

  /* Signature pieces -------------------------------------------------- */
  const signature = getFeaturedProducts().map(toSummary);

  /* Shop by category ------------------------------------------------ */
  const categories: CategoryTile[] = CATEGORY_ROW.flatMap(({ slug, photographs }) => {
    const category = getCategory(slug);
    if (!category) return [];
    const candidates =
      slug === "gift-sets"
        ? [...photos(giftSets, "scene"), ...photos(giftSets, "main"), editorial.giftBox, photo("bagua-incense-plate", "scene")]
        : [...photographs.map((s) => photo(s, "scene")), ...photos(getProductsByCategory(slug), "scene")];
    return [{ name: category.name, href: `/shop/${slug}`, image: pick(candidates) }];
  });

  /* Shop by intention ------------------------------------------------- */
  const intentions: IntentionTile[] = getIntentions().map((intention) => {
    const primary = getProductsByIntention(intention.slug).filter((p) => p.intentions[0] === intention.slug);
    const lead = [...primary.filter((p) => p.featured), ...primary];
    return {
      name: intention.name,
      tagline: intention.tagline,
      href: `/intentions/${intention.slug}`,
      icon: intention.icon,
      image: pick([intention.image, ...photos(lead, "detail")]),
    };
  });

  /* Feature banner ---------------------------------------------------- */
  const collection = getCollection(FEATURED_COLLECTION) ?? getCollections()[0];
  const collectionProducts = getProductsByCollection(collection.slug);
  const hasBanner = isPublished(collection.banner);
  // Without the wide photograph: three worn photographs, the darkest last (the text sits on it).
  const panelOrder = ["taiji-inlay-pendant", "bagua-signet-ring", "jade-taiji-bracelet"];
  const panelCandidates = [
    ...panelOrder.map((s) => collectionProducts.find((p) => p.slug === s)),
    ...collectionProducts,
  ].filter((p): p is Product => Boolean(p));
  const panels: EditorialImage[] = [];
  if (!hasBanner) {
    for (const product of panelCandidates) {
      if (panels.length === 3) break;
      if (panels.some((image) => image.src.includes(`/${product.slug}/`))) continue;
      const image = picker.pick([getProductImage(product, "scene")]);
      if (image) panels.push(image);
    }
  }
  const banner: Omit<FeatureBannerProps, "id"> = {
    eyebrow: `Collection ${collection.number}`,
    title: collection.name,
    line: collection.tagline,
    icon: collection.icon,
    cta: { label: "View the collection", href: `/collections/${collection.slug}` },
    banner: hasBanner ? collection.banner : undefined,
    panels,
  };

  /* Given with meaning ------------------------------------------------ */
  const underLimit = products.filter(
    (p) => JEWELRY.has(p.category) && p.price < GIFT_PRICE_LIMIT && !p.featured,
  );
  const gifts = [...giftSets, ...underLimit].sort(byPrice).map(toSummary);
  const giftSubtitle = `Gift sets, and pieces under ${formatPrice(GIFT_PRICE_LIMIT)}`;

  /* Brand block ------------------------------------------------------- */
  const stripImages = [editorial.craftHands, editorial.materials, editorial.ritual];
  const brand: Omit<BrandBlockProps, "id"> = {
    title: "Every piece begins with a symbol",
    kicker: `${products.length} pieces · ${getCollections().length} collections · ${getIntentions().length} intentions`,
    body: `${site.name} brings the symbols of Taoist, Himalayan and Buddhist tradition, and the good wishes of feng shui, into jewelry for every day. Each piece is made around one of them — the taiji, the lotus, the dzi bead, the jade peace clasp — and arrives with a card that tells its story. We say what a symbol has meant to the people who wore it, and leave what it means to you.`,
    cta: { label: "Read our story", href: "/about" },
    strip: stripImages.every(isPublished) ? stripImages : undefined,
  };

  /* Symbols ----------------------------------------------------------- */
  const symbols = SYMBOL_ROW.map((slug) => getSymbol(slug)).filter((s): s is SymbolEntry => Boolean(s));

  /* Journal ----------------------------------------------------------- */
  const journal: JournalCard[] = getArticles()
    .slice(0, 3)
    .map((article) => {
      const featured = article.products.map((slug) => getProduct(slug)).filter((p): p is Product => Boolean(p));
      return {
        slug: article.slug,
        title: article.title,
        topic: article.topic,
        excerpt: article.excerpt,
        minutes: article.readingMinutes,
        image: pick([article.cover, ...photos(featured, "scene"), ...photos(featured, "detail")]) ?? article.cover,
      };
    });

  return { hero, signature, categories, intentions, banner, gifts, giftSubtitle, brand, symbols, journal };
}
