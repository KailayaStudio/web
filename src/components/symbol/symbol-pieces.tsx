import Link from "next/link";
import type { ReactNode } from "react";
import { IconArrowRight, IconChevronDown } from "@/components/icons/ui";
import { ProductCard } from "@/components/product/product-card";
import { cx, formatPrice } from "@/lib/format";
import type { ProductSummary, SymbolEntry } from "@/lib/types";
import { ProductRail, RAIL_ITEM_CLASS } from "./product-rail";
import { capitalize, countWord } from "./symbol-data";

export const PIECES_ANCHOR = "pieces";

const GRID_SIZES = "(min-width: 1024px) 25vw, 50vw";
const RAIL_SIZES = "(min-width: 1024px) 25vw, (min-width: 640px) 30vw, 45vw";

const carryLine = (count: number) =>
  `${capitalize(countWord(count))} ${count === 1 ? "piece carries" : "pieces carry"} this symbol.`;

/* Literal class names, so Tailwind sees them. */
const LG_SPAN: Record<number, string> = { 1: "lg:col-span-1", 2: "lg:col-span-2", 3: "lg:col-span-3" };

function Heading({ count, id, showLink = true }: { count: number; id: string; showLink?: boolean }) {
  return (
    <>
      <p className="eyebrow text-gold-600">In the shop</p>
      <h2 id={id} className="display-md mt-1.5">
        Pieces that carry it
      </h2>
      <p className="body-sm figures mt-1.5 text-ink-soft">{carryLine(count)}</p>
      {showLink ? (
        <Link href="/shop" className="link-line mt-3 lg:hidden">
          Shop all pieces
          <IconArrowRight className="size-3.5 self-center" />
        </Link>
      ) : null}
    </>
  );
}

/**
 * "Pieces that carry it": every piece in the shop that carries the symbol.
 *
 * - Four or more: a rail, four to a screen with arrows on desktop, two and a peek on phones.
 * - One to three: a grid. On desktop the rest of the row is filled with suggested pieces
 *   under their own heading ("You may also like"), so the row always reads as a full
 *   shelf; on phones an odd count sets the heading as the first cell, beside a card.
 */
export function SymbolPieces({
  symbol,
  pieces,
  suggestions,
  className,
}: {
  symbol: SymbolEntry;
  pieces: ProductSummary[];
  suggestions: ProductSummary[];
  className?: string;
}) {
  const count = pieces.length;
  if (count === 0) return null;
  const headingId = `${PIECES_ANCHOR}-title`;
  const sectionClass = cx("scroll-mt-6", className);

  if (count >= 4) {
    return (
      <section id={PIECES_ANCHOR} aria-labelledby={headingId} className={sectionClass}>
        <ProductRail heading={<Heading count={count} id={headingId} />} label={`Pieces that carry the symbol ${symbol.name}`}>
          {pieces.map((product, index) => (
            <li key={product.slug} className={RAIL_ITEM_CLASS}>
              <ProductCard product={product} sizes={RAIL_SIZES} priority={index < 2} />
            </li>
          ))}
        </ProductRail>
      </section>
    );
  }

  const fill = suggestions.slice(0, 4 - count);
  const odd = count % 2 === 1;

  return (
    <section id={PIECES_ANCHOR} aria-labelledby={headingId} className={sectionClass}>
      <div className="grid grid-cols-2 gap-x-3 gap-y-7 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-6">
        <div
          className={cx(
            odd ? "col-span-1 self-start pt-1 pr-1" : "col-span-2",
            LG_SPAN[count],
            "lg:row-start-1 lg:self-end lg:border-t lg:border-ink lg:pt-4 lg:pr-0",
          )}
        >
          <Heading count={count} id={headingId} />
        </div>
        <ul role="list" className="contents">
          {pieces.map((product, index) => (
            <li key={product.slug} className="min-w-0 lg:row-start-2">
              <ProductCard product={product} sizes={GRID_SIZES} priority={index < 2} />
            </li>
          ))}
        </ul>

        {fill.length > 0 ? (
          <>
            <div className={cx("max-lg:hidden", LG_SPAN[fill.length], "lg:row-start-1 lg:self-end lg:border-t lg:border-line lg:pt-4")}>
              <p className="eyebrow text-ink-soft">Also in the shop</p>
              <h2 className="display-md mt-1.5">You may also like</h2>
              <p className="body-sm mt-1.5 text-ink-soft">Pieces that sit well beside {count === 1 ? "it" : "them"}.</p>
            </div>
            <ul role="list" className="contents">
              {fill.map((product) => (
                <li key={product.slug} className="min-w-0 max-lg:hidden lg:row-start-2">
                  <ProductCard product={product} sizes={GRID_SIZES} />
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
    </section>
  );
}

/** "You may also like" as a rail — the phone layout's second shelf, after the entry. */
export function SuggestedPieces({ products, className }: { products: ProductSummary[]; className?: string }) {
  if (products.length === 0) return null;
  return (
    <section aria-labelledby="suggested-title" className={className}>
      <ProductRail
        label="You may also like"
        heading={
          <>
            <p className="eyebrow text-ink-soft">Also in the shop</p>
            <h2 id="suggested-title" className="display-md mt-1.5">
              You may also like
            </h2>
          </>
        }
      >
        {products.map((product) => (
          <li key={product.slug} className={RAIL_ITEM_CLASS}>
            <ProductCard product={product} sizes={RAIL_SIZES} />
          </li>
        ))}
      </ProductRail>
    </section>
  );
}

/**
 * A slim line under the entry's standfirst on desktop, where the pieces sit a long scroll
 * below: the count and the starting price, linking down to them.
 */
export function PiecesTeaser({ pieces, className }: { pieces: ProductSummary[]; className?: string }): ReactNode {
  if (pieces.length === 0) return null;
  const from = Math.min(...pieces.map((product) => product.price));

  return (
    <a
      href={`#${PIECES_ANCHOR}`}
      className={cx("group items-center gap-4 border-y border-line py-3.5", className)}
    >
      <span className="body-sm figures min-w-0">
        <span className="font-semibold text-ink">{carryLine(pieces.length)}</span>{" "}
        <span className="text-ink-soft">
          {pieces.length === 1 ? formatPrice(from) : `From ${formatPrice(from)}.`}
        </span>
      </span>
      <span className="link-line ml-auto shrink-0">
        Shop the pieces
        <IconChevronDown className="size-3.5 self-center transition-transform duration-300 ease-soft group-hover:translate-y-0.5" />
      </span>
    </a>
  );
}
