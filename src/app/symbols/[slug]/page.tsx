import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { JsonLd } from "@/components/seo/json-ld";
import {
  getRelatedSymbols,
  getSuggestedPieces,
  getSymbolArticles,
  getSymbolGallery,
  getSymbolNeighbours,
  getSymbolPieces,
  symbolNumber,
} from "@/components/symbol/symbol-data";
import { ShopTile } from "@/components/symbol/shop-tile";
import { FurtherReading, RelatedSymbols, SymbolPager } from "@/components/symbol/symbol-more";
import { PiecesTeaser, SuggestedPieces, SymbolPieces } from "@/components/symbol/symbol-pieces";
import { SymbolPlate } from "@/components/symbol/symbol-plate";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { RichParagraphs, RichText } from "@/components/ui/rich-text";
import { getSymbol, getSymbols } from "@/lib/catalog";
import { buildMetadata, definedTermJsonLd, itemListJsonLd, plainText } from "@/lib/seo";
import type { SymbolEntry } from "@/lib/types";

export const ensureStatic = "navigation";

export function generateStaticParams() {
  return getSymbols().map((symbol) => ({ slug: symbol.slug }));
}

const pathOf = (symbol: SymbolEntry) => `/symbols/${symbol.slug}`;

/** "Pixiu — a winged, horned creature of legend… Its meaning, where it comes from, and the pieces that carry it." */
function describe(symbol: SymbolEntry): string {
  const summary = plainText(symbol.summary);
  const lead = summary.charAt(0).toLowerCase() + summary.slice(1);
  return `${symbol.name} — ${lead} Its meaning, where it comes from, and the pieces that carry it.`;
}

export async function generateMetadata({ params }: PageProps<"/symbols/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const symbol = getSymbol(slug);
  if (!symbol) return {};
  const lead = getSymbolPieces(symbol)[0];
  return buildMetadata({
    title: `${symbol.name}: meaning and tradition`,
    description: describe(symbol),
    path: pathOf(symbol),
    image: lead?.image,
  });
}

export default function SymbolPage({ params }: PageProps<"/symbols/[slug]">) {
  return (
    <Suspense fallback={<div className="shell min-h-[80vh]" />}>
      <SymbolView params={params} />
    </Suspense>
  );
}

async function SymbolView({ params }: Pick<PageProps<"/symbols/[slug]">, "params">) {
  const { slug } = await params;
  const symbol = getSymbol(slug);
  if (!symbol) notFound();

  const all = getSymbols();
  const pieces = getSymbolPieces(symbol);
  const suggestions = getSuggestedPieces(symbol, 4);
  const articles = getSymbolArticles(symbol);
  const related = getRelatedSymbols(symbol);
  const neighbours = getSymbolNeighbours(symbol);
  const gallery = getSymbolGallery(symbol, 2);
  const path = pathOf(symbol);

  return (
    <article>
      <div className="shell pt-3 lg:pt-4">
        {/* One column on phones — crumbs, plate, title, pieces, entry. On desktop the plate
            holds the left column (sticky) beside the entry, and the pieces run full width beneath. */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-x-16 xl:gap-x-24">
          <Breadcrumbs
            className="lg:col-start-2 lg:row-start-1"
            items={[
              { name: "Home", href: "/" },
              { name: "Symbols", href: "/symbols" },
              { name: symbol.name, href: path },
            ]}
          />

          {/* The outer box spans the entry's rows, so the sticky plate inside it stops where
              the entry ends instead of riding over the pieces. Sticky only where the plate
              and its photographs fit the window. */}
          <div className="mt-1 max-lg:-mx-(--shell-pad) lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:mt-0">
            <div className="lg:[@media(min-height:50rem)]:sticky lg:[@media(min-height:50rem)]:top-[calc(var(--header-h)+1.5rem)]">
              <SymbolPlate
                symbol={symbol}
                number={symbolNumber(symbol)}
                total={all.length}
                compact={gallery.length === 2}
              />
              {gallery.length === 2 ? (
                <ul role="list" aria-label="Worn and up close" className="mt-3 hidden grid-cols-2 gap-3 lg:grid">
                  {gallery.map((tile, index) => (
                    <li key={`${tile.slug}-${index}`} className="aspect-square">
                      <ShopTile tile={tile} sizes="(min-width: 1440px) 280px, 20vw" eager />
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>

          <header className="mt-6 lg:col-start-2 lg:row-start-2 lg:mt-4">
            <p className="eyebrow text-gold-600">{symbol.tradition}</p>
            <h1 className="display-xl mt-2.5">{symbol.name}</h1>
            <p className="eyebrow-sm mt-3.5 text-ink-soft">{symbol.keywords.join(" · ")}</p>
            <p className="prose-serif mt-5 max-w-[38rem] text-ink">
              <RichText text={symbol.summary} />
            </p>
            <PiecesTeaser pieces={pieces} className="mt-7 hidden max-w-[38rem] lg:flex" />
          </header>

          <SymbolPieces
            symbol={symbol}
            pieces={pieces}
            suggestions={suggestions}
            className="mt-9 lg:col-span-2 lg:row-start-4 lg:mt-16"
          />

          <div className="mt-10 border-t border-line pt-8 lg:col-start-2 lg:row-start-3 lg:mt-8 lg:border-t-0 lg:pt-0">
            <h2 className="eyebrow mb-4 text-gold-600 lg:sr-only">Meaning and tradition</h2>
            <RichParagraphs paragraphs={symbol.body} className="prose-body max-w-[37.5rem] text-ink" />
          </div>
        </div>

        {/* Phones only: after the long read, a second shelf. On desktop these pieces fill the
            row beside the symbol's own (see <SymbolPieces>). */}
        <SuggestedPieces products={suggestions} className="mt-12 lg:hidden" />

        {articles.length > 0 || related.length > 0 ? (
          <div className="mt-14 grid gap-y-12 pb-14 lg:mt-20 lg:grid-cols-12 lg:gap-x-10 lg:pb-20">
            <FurtherReading articles={articles} className="lg:col-span-7" />
            <RelatedSymbols
              symbol={symbol}
              related={related}
              wide={articles.length === 0}
              className={articles.length > 0 ? "lg:col-span-5 xl:col-span-4 xl:col-start-9" : "lg:col-span-12"}
            />
          </div>
        ) : (
          <div className="pb-14 lg:pb-20" />
        )}
      </div>

      {neighbours ? <SymbolPager previous={neighbours.previous} next={neighbours.next} /> : null}

      <JsonLd
        data={[
          definedTermJsonLd(symbol),
          pieces.length > 0 && itemListJsonLd(`Pieces that carry the ${symbol.name}`, pieces, path),
        ]}
      />
    </article>
  );
}
