import { JsonLd } from "@/components/seo/json-ld";
import { ShopTile } from "@/components/symbol/shop-tile";
import { SymbolCell } from "@/components/symbol/symbol-cell";
import {
  capitalize,
  countWord,
  distinctPieceCount,
  getShopTiles,
  getTraditionGroups,
  type TraditionGroup,
} from "@/components/symbol/symbol-data";
import { TraditionTabs } from "@/components/symbol/tradition-tabs";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getSymbols } from "@/lib/catalog";
import { cx } from "@/lib/format";
import { buildMetadata, collectionPageJsonLd, definedTermSetJsonLd, itemListJsonLd } from "@/lib/seo";

const PATH = "/symbols";
const TITLE = "A language of symbols";

const symbols = getSymbols();
const groups = getTraditionGroups();

/** The first entry of each tradition, named in the meta description. */
const sampleNames = groups.map((group) => group.symbols[0].name.toLowerCase());

const lede = `${capitalize(countWord(symbols.length))} symbols from ${countWord(groups.length)} traditions: where each comes from, what it has meant, and the pieces that carry it.`;

const description = `What ${countWord(symbols.length)} Eastern symbols mean — the ${sampleNames
  .slice(0, -1)
  .join(", ")} and ${sampleNames.at(-1)} among them — and the jewelry that carries each.`;

export const metadata = buildMetadata({
  title: "Symbols and their meanings",
  description,
  path: PATH,
});

/** Cells a group leaves empty at the end of its last row: four across on wide screens, two on phones. */
const emptyCells = (group: TraditionGroup, columns: number) => (columns - (group.symbols.length % columns)) % columns;

const TILE_SIZES = "(min-width: 1024px) 25vw, 50vw";

export default function SymbolsPage() {
  const tiles = getShopTiles(groups, (group) => emptyCells(group, 4));
  const totalPieces = distinctPieceCount(symbols);

  return (
    <>
      <header className="shell pt-3 pb-6 lg:pt-4 lg:pb-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Symbols", href: PATH },
          ]}
        />
        <h1 className="display-xl mt-3 lg:mt-4">{TITLE}</h1>
        <p className="mt-3 max-w-[62ch] text-ink-soft lg:body-lg">{lede}</p>
      </header>

      <TraditionTabs
        groups={groups}
        summary={`${symbols.length} symbols · ${totalPieces} pieces that carry them`}
      />

      <div className="shell pb-14 lg:pb-20">
        {groups.map((group, groupIndex) => {
          const groupTiles = tiles.get(group.anchor) ?? [];
          const shownOnPhones = emptyCells(group, 2);
          const pieces = distinctPieceCount(group.symbols);
          return (
            <section
              key={group.anchor}
              id={group.anchor}
              aria-labelledby={`${group.anchor}-title`}
              className="scroll-mt-6 pt-8 lg:pt-11"
            >
              <div className="mb-3 flex items-baseline justify-between gap-4 lg:mb-4">
                <h2 id={`${group.anchor}-title`} className="display-sm lg:display-md">
                  {group.name}
                </h2>
                <p className="eyebrow-sm figures text-ink-soft">
                  {group.symbols.length} {group.symbols.length === 1 ? "symbol" : "symbols"}
                  {pieces > 0 ? ` · ${pieces} ${pieces === 1 ? "piece" : "pieces"}` : null}
                </p>
              </div>

              <ul role="list" className="grid grid-cols-2 border-t border-l border-line lg:grid-cols-4">
                {group.symbols.map((symbol) => (
                  <li key={symbol.slug} className="min-w-0 border-r border-b border-line">
                    <SymbolCell symbol={symbol} />
                  </li>
                ))}
                {groupTiles.map((tile, index) => (
                  <li
                    key={tile.slug}
                    className={cx("min-w-0 border-r border-b border-line", index >= shownOnPhones && "max-lg:hidden")}
                  >
                    <ShopTile tile={tile} sizes={TILE_SIZES} eager={groupIndex < 2} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <JsonLd
        data={[
          collectionPageJsonLd({ name: TITLE, description, path: PATH }),
          definedTermSetJsonLd(symbols),
          itemListJsonLd(
            TITLE,
            symbols.map((symbol) => ({ name: symbol.name, href: `/symbols/${symbol.slug}` })),
            PATH,
          ),
        ]}
      />
    </>
  );
}
