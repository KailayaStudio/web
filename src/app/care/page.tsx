import { HairlineTable, Prose, RuleList } from "@/components/policy/blocks";
import { PolicyPage, PolicySection } from "@/components/policy/policy-page";
import { JumpTiles, ProductStrip, SectionFigure } from "@/components/policy/visuals";
import { JsonLd } from "@/components/seo/json-ld";
import { getAllProducts, getProduct, getProductImage, toSummary } from "@/lib/catalog";
import { buildMetadata, webPageJsonLd } from "@/lib/seo";
import type { Product } from "@/lib/types";

const PATH = "/care";
const TITLE = "Care guide";
const DESCRIPTION =
  "How to care for nephrite jade, 18k gold vermeil, sterling silver, natural stones, bodhi seed, braided cord, brass and bronze — and how to burn incense safely.";

export const metadata = buildMetadata({
  title: "Jewelry care guide: jade, gold vermeil, silver & stones",
  description: DESCRIPTION,
  path: PATH,
});

/* ------------------------------------------------------------------ *
 * The materials
 * ------------------------------------------------------------------ */

interface Material {
  id: string;
  /** The h2. */
  title: string;
  /** The tile label: short. */
  tile: string;
  /** Running text under the heading. */
  lead: string[];
  /** Care rules, or groups of rules under small headings. */
  rules: string[] | Array<{ heading: string; items: string[] }>;
  /** Which pieces the advice is about — read from the catalog, never listed by hand. */
  applies: (product: Product) => boolean;
  /** The piece photographed for the tile and the section, if it still fits `applies`. */
  photo: string;
  /** Title of the row of pieces. */
  stripTitle: string;
}

const MATERIALS: Material[] = [
  {
    id: "jade",
    title: "Nephrite jade",
    tile: "Jade",
    lead: [
      "Nephrite's fibers interlock like felt, which makes it remarkably tough: it resists breaking far better than its hardness, about 6 to 6.5 on the Mohs scale, would suggest. Harder stones such as quartz can still scratch it.",
    ],
    rules: [
      "Wipe it with a soft cloth, dry or slightly damp, and dry it afterward. If it needs more, use lukewarm water with a drop of mild soap, then rinse and dry it at once.",
      "No ultrasonic or steam cleaners and no household chemicals: they can harm the polish and any cord or setting.",
      "Keep it apart from quartz, tiger's eye and other harder stones, which scratch it.",
      "Avoid hard knocks against tile or stone, and sudden heat or cold. Either can chip or crack it.",
      "Jade needs no polish. In Chinese tradition, wearing jade is said to nourish it; what is certain is that, worn often, it takes a soft sheen from the skin.",
    ],
    applies: (p) => /jade/i.test(p.subtitle),
    photo: "jade-taiji-bracelet",
    stripTitle: "Pieces in jade",
  },
  {
    id: "vermeil",
    title: "18k gold vermeil",
    tile: "Gold vermeil",
    lead: [
      "Vermeil is a layer of 18k gold over sterling silver. It wears the way any gold layer does: slowly where it is looked after, quickly where soap, chlorine and friction meet it.",
    ],
    rules: [
      "Put it on after perfume, lotion and sunscreen. Take it off to wash, swim, bathe, exercise and sleep.",
      "Wipe it with a soft dry cloth after wearing. If it needs more, use a cloth dampened with lukewarm water and dry it at once.",
      "No silver dip, metal polish, treated polishing cloths or ultrasonic cleaners. They strip the gold.",
      "Store it in its box, away from damp, which can darken the silver beneath wherever the gold has thinned.",
      "Rings, bracelets and clasps meet the most friction and lighten first. When the time comes, a jeweller can re-plate a piece.",
    ],
    applies: (p) => /vermeil/i.test(p.subtitle),
    photo: "auspicious-cloud-necklace",
    stripTitle: "Pieces in gold vermeil",
  },
  {
    id: "silver",
    title: "Sterling silver, bright and oxidised",
    tile: "Silver",
    lead: [
      "Sterling silver is 92.5 percent silver. It darkens as it meets sulfur in the air, and wearing it often is the best way to slow that. Some of our silver is oxidised on purpose — the recesses darkened so the design reads — and that finish needs different care.",
    ],
    rules: [
      {
        heading: "Bright silver",
        items: [
          "Wipe it with a soft dry cloth after wearing. For tarnish, use a silver polishing cloth on the bright surfaces.",
          "Store it in a closed box or bag, away from damp, rubber bands and wool, which hasten tarnish.",
          "Take it off for swimming pools and hot tubs. Chlorine darkens and pits silver.",
        ],
      },
      {
        heading: "Oxidised silver",
        items: [
          "The dark finish is a surface layer. No silver dip, metal polish or polishing cloth: they strip it.",
          "Wipe it with a soft dry cloth only. Raised edges brighten with wear while the recesses stay dark; that contrast is intended.",
        ],
      },
    ],
    applies: (p) => /sterling silver|silver filigree/i.test(p.subtitle),
    photo: "endless-knot-ring",
    stripTitle: "Pieces in sterling silver",
  },
  {
    id: "stones",
    title: "Obsidian, quartz, amethyst and tiger's eye",
    tile: "Stones",
    lead: [
      "Natural stones differ in hardness and in how they break. A harder stone scratches a softer one, and gold too, so store each piece on its own.",
    ],
    rules: [
      "Wipe stones with a soft cloth, dry or barely damp, and dry them at once. Dust rough or carved stones with a soft brush.",
      "No ultrasonic or steam cleaners. They can open hidden fractures and loosen settings.",
      "Avoid sudden heat and cold, such as hot water on a cold stone.",
      "Take stone rings off for the gym, gardening and anything else that knocks the hand.",
    ],
    applies: (p) => /obsidian|quartz|amethyst|tiger|moonstone|turquoise|onyx|agate/i.test(p.subtitle),
    photo: "raw-amethyst-pendant",
    stripTitle: "Pieces in natural stone",
  },
  {
    id: "bodhi",
    title: "Bodhi seed",
    tile: "Bodhi seed",
    lead: [
      "Bodhi seed is a plant seed, not a stone: light, warm to the touch and porous. It deepens from ivory toward cream as it is handled. That is ordinary wear, and many value it.",
    ],
    rules: [
      "Keep it dry. Take it off to wash, bathe, swim and sleep: water can mark or crack seed, and it mats a silk tassel.",
      "Keep perfume, lotion and sunscreen off the beads; they stain.",
      "Wipe it with a soft dry cloth after wearing. Handling gives it its patina, and it needs no oil or polish.",
      "Store it loosely in its box, out of direct sun and away from heat, which can dry and split seed.",
      "Do not lift a mala by its tassel or pull on the strand. Have it re-knotted if a knot loosens.",
    ],
    applies: (p) => /bodhi/i.test(p.subtitle),
    photo: "bodhi-seed-bracelet",
    stripTitle: "Pieces in bodhi seed",
  },
  {
    id: "cord",
    title: "Braided cord and elastic",
    tile: "Cord & elastic",
    lead: [
      "Cord and elastic are textiles: they soften, stretch and fade with wear. Treated gently they last a long time; nothing makes them last forever.",
    ],
    rules: [
      {
        heading: "Braided cord",
        items: [
          "Take it off to swim, shower and exercise. Water and sweat fade the color and soften the braid, and a wet red cord can mark pale fabric.",
          "If it gets wet, press it in a towel and let it dry flat, away from heat and direct sun.",
          "To adjust a sliding knot, hold the knot and draw the tails. Do not pull on the bead or charm.",
        ],
      },
      {
        heading: "Beaded elastic",
        items: [
          "Roll the bracelet on and off over the hand. Do not stretch it wide or pull on a single bead.",
          "Store it flat, never hung or stretched over a stand.",
          "Elastic loosens with age. A jeweller can restring it.",
        ],
      },
    ],
    applies: (p) => /cord|thread/i.test(p.subtitle) || p.materials.some((m) => /elastic/i.test(m)),
    photo: "red-thread-bracelet",
    stripTitle: "Pieces on cord or elastic",
  },
  {
    id: "brass",
    title: "Brass and bronze objects",
    tile: "Brass & bronze",
    lead: [
      "Brass and bronze are alloys of copper. They darken with time and handling, a patina many prefer. Aged and antiqued finishes are surface layers, so they want a dry cloth, never polish.",
    ],
    rules: [
      "Wipe with a soft dry cloth after handling. Fingerprints darken bright metal over time.",
      "Keep it dry. Standing water spots the finish; if a piece gets wet, dry it at once.",
      "No metal polish, abrasive pads or dip. They strip aged finishes and brighten engraved lines.",
      "For resin left by incense, use a cloth dampened with warm water and a drop of mild soap, then dry the metal at once.",
      "Strike a singing bowl only with its wrapped mallet, never with metal. A hard knock or a fall can dent it and dull its tone.",
    ],
    applies: (p) => p.category === "home-living" && /brass|bronze/i.test(p.subtitle),
    photo: "himalayan-singing-bowl",
    stripTitle: "Objects in brass and bronze",
  },
  {
    id: "incense",
    title: "Burning incense safely",
    tile: "Incense",
    lead: ["Incense is fire. Treat a lit stick as you would a candle."],
    rules: [
      "Burn it in a heat-proof holder on a level, stable surface, away from curtains, paper, plants and drafts.",
      "Never leave burning incense unattended, and keep it out of reach of children and animals.",
      "Light the tip, let it catch, then blow out the flame so the stick smolders.",
      "Air the room while and after you burn. Smoke can irritate eyes and lungs: take care if anyone in the house has asthma, and keep it away from birds, whose lungs are especially sensitive.",
      "To put a stick out early, press the lit tip into sand or cold ash until it stops smoking.",
      "Let the ash and the holder cool completely before you tip the ash out. Metal holders stay hot for a while.",
    ],
    applies: (p) => /incense/i.test(`${p.name} ${p.subtitle}`),
    photo: "lotus-incense-burner",
    stripTitle: "For burning incense",
  },
];

/** The general rules, first: they hold for everything in the house. */
const GENERAL_RULES: Array<{ title: string; body: string }> = [
  {
    title: "Last on, first off",
    body: "Put jewelry on after perfume, lotion, sunscreen and hairspray. Take it off before you wash, swim, exercise, clean or sleep.",
  },
  {
    title: "Keep it dry",
    body: "Water, sweat, chlorine and salt water are hard on gold layers, cord, seed and elastic alike. If a piece gets wet, pat it dry at once.",
  },
  {
    title: "Wipe after wearing",
    body: "A soft, dry, lint-free cloth lifts skin oils and the residue of creams before they build up.",
  },
  {
    title: "Store pieces apart",
    body: "Each piece in its own box or pouch, clasps fastened, so harder stones cannot scratch softer metals and chains cannot tangle.",
  },
  {
    title: "No harsh cleaning",
    body: "No ultrasonic or steam cleaners, silver dip, abrasive polish or household chemicals, unless the notes for a material below say otherwise.",
  },
  {
    title: "Mind the knocks",
    body: "Natural stone is hard but can be brittle. Tile floors, stone counters and gym equipment chip beads and cabochons.",
  },
  {
    title: "Check the fastenings",
    body: "Look over clasps, knots and elastic now and then, and have a piece restrung or repaired before it fails, not after.",
  },
  {
    title: "Keep small pieces safe",
    body: "Beads, charms and small parts are a choking hazard. Keep them away from small children and animals.",
  },
];

/** The softer stones in the collection, and what each one asks for. */
const STONE_TABLE: Array<[string, string, string]> = [
  ["Obsidian", "5–5.5", "A volcanic glass: brittle, and chips or cracks if knocked."],
  ["Clear quartz", "7", "Hard, but a point chips at its tip and edges. A clear crystal can concentrate sunlight like a lens: keep it off sunny sills beside paper or fabric."],
  ["Amethyst", "7", "Fades in long, strong sunlight and with heat. Not for windowsills or car dashboards."],
  ["Tiger's eye", "6.5–7", "Stands up to daily wear, but is harder than gold: keep it from rubbing against softer pieces."],
  ["Moonstone", "6–6.5", "Can split along its natural cleavage if struck."],
  ["Turquoise", "5–6", "Porous: perfume, lotion and skin oils can darken it or shift its color."],
  ["Mother-of-pearl", "2.5–4.5", "Soft, and etched by perfume, vinegar and other acids. Put it on last."],
];

/* ------------------------------------------------------------------ *
 * Page
 * ------------------------------------------------------------------ */

function resolveMaterials() {
  const all = getAllProducts();
  return MATERIALS.map((material) => {
    // Sets are listed under their own pieces; a set's photograph shows several materials at once.
    const pieces = all.filter((p) => p.category !== "gift-sets" && material.applies(p));
    const preferred = getProduct(material.photo);
    const photographed =
      preferred && material.applies(preferred) ? preferred : pieces.find((p) => getProductImage(p, "detail"));
    return {
      ...material,
      pieces: pieces.slice(0, 7).map(toSummary),
      tileImage: photographed ? (getProductImage(photographed, "detail") ?? photographed.images[0]) : undefined,
      figure: photographed
        ? {
            image: getProductImage(photographed, "scene") ?? photographed.images[0],
            name: photographed.name,
            href: `/products/${photographed.slug}`,
          }
        : undefined,
    };
  });
}

export default function CarePage() {
  const materials = resolveMaterials();
  const sections = [{ id: "general", label: "General rules" }, ...materials.map((m) => ({ id: m.id, label: m.tile }))];

  return (
    <PolicyPage
      kind="help"
      path={PATH}
      title={TITLE}
      standfirst="Material by material: how to keep jade, vermeil, silver, stone, seed and cord as they should be."
      sections={sections}
      lead={
        <JumpTiles
          label="Care by material"
          tiles={materials.map((m) => ({ href: `#${m.id}`, label: m.tile, image: m.tileImage }))}
        />
      }
    >
      <JsonLd data={webPageJsonLd("WebPage", { name: TITLE, description: DESCRIPTION, path: PATH })} />

      <PolicySection id="general" title="General rules">
        <p className="mt-3 max-w-[68ch] text-ink-soft">
          They hold for every piece in the house. The notes for each material follow.
        </p>
        <ol className="mt-6 grid gap-x-10 border-t border-line-strong sm:grid-cols-2">
          {GENERAL_RULES.map((rule, index) => (
            <li key={rule.title} className="flex gap-4 border-b border-line py-4">
              <span aria-hidden="true" className="figures w-6 shrink-0 pt-px text-[0.8125rem] font-semibold text-gold-700">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-[0.9375rem] leading-[1.6] text-ink-soft">
                <span className="font-semibold text-ink">{rule.title}.</span> {rule.body}
              </p>
            </li>
          ))}
        </ol>
      </PolicySection>

      {materials.map((material) => (
        <PolicySection key={material.id} id={material.id} title={material.title}>
          <div className="mt-4 grid gap-x-12 gap-y-6 sm:grid-cols-[minmax(0,1fr)_9rem] lg:grid-cols-[minmax(0,1fr)_15rem]">
            <div className="min-w-0 sm:col-start-1 sm:row-start-1">
              <Prose paragraphs={material.lead} />
            </div>

            <SectionFigure
              image={material.figure?.image}
              caption={material.figure?.name}
              href={material.figure?.href}
              sizes="(min-width: 1024px) 15rem, 9rem"
              className="hidden sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:block"
            />

            <div className="min-w-0 sm:col-start-1 sm:row-start-2">
              {material.id === "stones" ? (
                <HairlineTable
                  caption="Hardness and what to watch for"
                  className="mb-6"
                  columns={[{ label: "Stone" }, { label: "Mohs", numeric: true }, { label: "Watch for" }]}
                  rows={STONE_TABLE.map(([stone, hardness, note]) => [stone, hardness, note])}
                />
              ) : null}

              {typeof material.rules[0] === "string" ? (
                <RuleList items={material.rules as string[]} />
              ) : (
                <div className="grid gap-x-10 gap-y-6 xl:grid-cols-2">
                  {(material.rules as Array<{ heading: string; items: string[] }>).map((group) => (
                    <div key={group.heading}>
                      <h3 className="eyebrow-sm mb-3 text-ink">{group.heading}</h3>
                      <RuleList items={group.items} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <ProductStrip
              title={material.stripTitle}
              products={material.pieces}
              className="min-w-0 sm:col-span-2 sm:row-start-3"
            />
          </div>
        </PolicySection>
      ))}
    </PolicyPage>
  );
}
