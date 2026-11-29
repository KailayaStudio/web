import Link from "next/link";

import { SymbolIcon } from "@/components/icons/symbols";
import { IconArrowRight, IconChevronRight } from "@/components/icons/ui";
import { NativeTerm } from "@/components/ui/native-term";
import { Picture } from "@/components/ui/picture";
import { RichParagraphs } from "@/components/ui/rich-text";
import type { Intention, Product } from "@/lib/types";
import { leadDetail, symbolIconFor, topSymbols } from "./intention-data";

/**
 * "Why these pieces": a close-up of the edit's lead piece, the intention's story set
 * compactly, and the four symbols its pieces carry most often — each a link into the
 * glossary. On phones the close-up is left out and the list follows the story.
 */
export function IntentionStory({ intention, pieces }: { intention: Intention; pieces: Product[] }) {
  const symbols = topSymbols(pieces, 4);
  const lead = leadDetail(pieces);

  return (
    <section aria-labelledby="why-these-pieces" className="section-y border-t border-line">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-x-10">
        {lead ? (
          <figure className="hidden lg:col-span-3 lg:block">
            <Link href={`/products/${lead.piece.slug}`} className="group block" tabIndex={-1} aria-hidden="true">
              <Picture
                image={lead.image}
                sizes="(min-width: 1440px) 320px, 23vw"
                imgClassName="transition-[scale] duration-[1200ms] ease-soft group-hover:scale-[1.03]"
              />
            </Link>
            <figcaption className="eyebrow-sm mt-2.5 text-ink-soft">
              <Link href={`/products/${lead.piece.slug}`} className="block text-ink hover:underline">
                {lead.piece.name}
              </Link>
              <span className="mt-0.5 block">{lead.piece.subtitle}</span>
            </figcaption>
          </figure>
        ) : null}

        <div className={lead ? "lg:col-span-5" : "lg:col-span-7"}>
          <p className="eyebrow text-gold-700">The tradition</p>
          <h2 id="why-these-pieces" className="display-lg mt-2">
            Why these pieces
          </h2>
          <RichParagraphs paragraphs={intention.story} className="prose-body mt-4 max-w-[64ch] text-ink-soft lg:mt-5" />
        </div>

        {symbols.length > 0 ? (
          <div className={lead ? "lg:col-span-4" : "lg:col-span-5"}>
            <div className="bg-sand p-5 sm:p-6">
              <h3 className="eyebrow text-ink">Symbols in this edit</h3>
              <ul role="list" className="mt-3 divide-y divide-line border-y border-line">
                {symbols.map(({ symbol, count }) => (
                  <li key={symbol.slug}>
                    <Link
                      href={`/symbols/${symbol.slug}`}
                      className="group flex min-h-18 items-center gap-4 py-3 focus-visible:outline-offset-[-1px]"
                    >
                      <SymbolIcon name={symbolIconFor(symbol)} className="size-10 shrink-0 text-gold-600" />
                      <span className="min-w-0 flex-1">
                        <span className="title-serif block decoration-1 underline-offset-[0.2em] group-hover:underline">
                          {symbol.name}
                        </span>
                        <span className="body-sm mt-0.5 block text-ink-soft">
                          {symbol.nativeName ? (
                            <>
                              <NativeTerm native={symbol.nativeName} gloss />
                              <span aria-hidden="true"> · </span>
                            </>
                          ) : null}
                          <span className="figures whitespace-nowrap">
                            {count} {count === 1 ? "piece" : "pieces"}
                          </span>
                        </span>
                      </span>
                      <IconChevronRight className="size-4 shrink-0 text-ink-soft transition-transform duration-300 ease-soft group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/symbols" className="link-line mt-5">
                Every symbol, explained
                <IconArrowRight className="size-3.5 self-center" />
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
