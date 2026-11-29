import Link from "next/link";
import { IconChevronRight } from "@/components/icons/ui";
import { SymbolIcon, type SymbolIconName } from "@/components/icons/symbols";
import { NativeTerm } from "@/components/ui/native-term";
import { RichParagraphs } from "@/components/ui/rich-text";
import type { Product, SymbolEntry } from "@/lib/types";
import { MEANING_ANCHOR } from "./buy-column";

/**
 * The cultural story, kept to one screen: a forest band split in two — the symbol's
 * mark, its name and the glossary entries on the left; the story on the right.
 */
export function MeaningBand({ product, symbols }: { product: Product; symbols: SymbolEntry[] }) {
  const { meaning } = product;
  if (meaning.body.length === 0) return null;
  const mark: SymbolIconName | undefined = symbols[0]?.icon;

  return (
    <section
      id={MEANING_ANCHOR}
      aria-labelledby="meaning-title"
      className="on-dark scroll-mt-[var(--header-h)] bg-forest-900 text-bone"
    >
      {/* Phones read heading, story, then the glossary links; from lg the links sit under the heading. */}
      <div className="shell section-y grid gap-y-7 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-10">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-5 lg:gap-7">
            {mark ? <SymbolIcon name={mark} className="size-18 shrink-0 text-gold-300 lg:size-28" /> : null}
            <div className="min-w-0">
              <p className="eyebrow text-gold-300">The meaning</p>
              <h2 id="meaning-title" className="display-lg mt-2 max-w-[16ch]">
                {meaning.title}
              </h2>
              {product.nativeName ? (
                <p className="mt-2 text-bone/75">
                  <NativeTerm native={product.nativeName} gloss />
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <RichParagraphs
          paragraphs={meaning.body}
          className="prose-body max-w-[66ch] text-bone/80 max-lg:text-base max-lg:leading-[1.7] lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:pt-1"
        />

        {symbols.length > 0 ? (
          <div className="lg:col-span-5 lg:row-start-2">
            <ul className="border-t border-line-light">
              {symbols.map((symbol) => {
                return (
                  <li key={symbol.slug} className="border-b border-line-light">
                    <Link
                      href={`/symbols/${symbol.slug}`}
                      className="group flex min-h-16 items-center gap-4 py-3 transition-colors duration-300 ease-soft hover:text-gold-200"
                    >
                      <SymbolIcon name={symbol.icon} className="size-9 shrink-0 text-gold-300" />
                      <span className="min-w-0 flex-1">
                        <span className="title-sans block">
                          {symbol.name}
                          {symbol.nativeName ? (
                            <span className="ml-2 font-normal text-bone/60">
                              <NativeTerm native={symbol.nativeName} />
                            </span>
                          ) : null}
                        </span>
                        <span className="body-sm mt-0.5 block text-bone/65 max-sm:line-clamp-1">{symbol.summary}</span>
                      </span>
                      <IconChevronRight className="size-4 shrink-0 text-gold-300 transition-transform duration-300 ease-soft group-hover:translate-x-1" />
                      <span className="sr-only">: the glossary entry</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
