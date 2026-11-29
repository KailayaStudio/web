"use client";

import Link from "next/link";
import { useId, useRef, type ReactNode } from "react";
import { IconArrowRight } from "@/components/icons/ui";
import { formatPrice } from "@/lib/format";
import { BagLine, useRemoveLine } from "./bag-line";
import { useCart } from "./cart-provider";
import { CheckoutAction } from "./checkout-action";

/**
 * BRAND COPY — edit here. The one statement about how an order arrives that the bag page
 * makes. It repeats the line the brand already uses in the announcement bar (src/lib/site.ts);
 * shipping prices, delivery times and return terms are deliberately not stated here.
 */
const ARRIVAL_NOTE = "Every piece arrives with its story and a blessing card.";

/**
 * The full bag page (/cart): a ledger of lines with a summary beside it.
 *
 * `emptyAside` is a slot for server-rendered content shown beside the empty-bag
 * message (the bag page passes the index of collections).
 */
export function CartView({ emptyAside }: { emptyAside?: ReactNode }) {
  const { lines, count, subtotal, hydrated } = useCart();
  const summaryId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const removeLine = useRemoveLine(containerRef);

  return (
    <div ref={containerRef} tabIndex={-1} className="shell pt-8 pb-16 outline-none sm:pt-10 lg:pt-12 lg:pb-24">
      <header className="flex items-baseline justify-between gap-6">
        <h1 className="display-xl">Your bag</h1>
        {hydrated && count > 0 ? (
          <p className="eyebrow figures shrink-0 text-ink-soft">
            {count} {count === 1 ? "item" : "items"}
          </p>
        ) : null}
      </header>

      {!hydrated ? (
        // Before the browser's bag has been read there is nothing true to say — neither "empty"
        // nor a list — so the frame holds its place and stays quiet.
        <div aria-hidden="true" className="mt-6 min-h-[55vh] border-t border-line lg:mt-8" />
      ) : lines.length === 0 ? (
        <div className="mt-6 grid min-h-[50vh] content-start gap-x-6 gap-y-12 border-t border-line pt-8 lg:mt-8 lg:grid-cols-12 lg:pt-10">
          <div className="lg:col-span-5">
            <p className="body-lg">Your bag is empty.</p>
            <p className="mt-3 max-w-[44ch] text-ink-soft">
              Begin with the full collection, or browse the pieces by the tradition they come from.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-7">
              <Link href="/shop" data-bag-empty-action="" className="btn btn-outline">
                Explore the collection
              </Link>
              <Link href="/collections" className="link-line">
                View the collections
                <IconArrowRight className="size-3.5 self-center" />
              </Link>
            </div>
          </div>

          {emptyAside ? <div className="lg:col-span-6 lg:col-start-7">{emptyAside}</div> : null}
        </div>
      ) : (
        <div className="mt-6 grid gap-x-6 gap-y-12 border-t border-line lg:mt-8 lg:grid-cols-12">
          <section aria-label="Pieces in your bag" className="lg:col-span-8 xl:col-span-7">
            <div
              aria-hidden="true"
              className="eyebrow-sm hidden grid-cols-[minmax(0,1fr)_8.25rem_5.5rem] gap-x-6 border-b border-line py-4 text-ink-soft md:grid"
            >
              <span>Piece</span>
              <span>Quantity</span>
              <span className="text-right">Total</span>
            </div>
            <ul role="list">
              {lines.map((line) => (
                <BagLine key={line.id} line={line} variant="page" onRemove={removeLine} />
              ))}
            </ul>
          </section>

          <aside
            aria-labelledby={summaryId}
            className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:col-span-4 lg:self-start lg:pt-8 xl:col-start-9"
          >
            <div className="border border-line bg-paper p-6 sm:p-8">
              <h2 id={summaryId} className="eyebrow text-ink-soft">
                Summary
              </h2>
              <div className="mt-6 flex items-baseline justify-between gap-6">
                <p>Subtotal</p>
                <p className="figures text-[1.0625rem] font-semibold">{formatPrice(subtotal)}</p>
              </div>
              <p className="body-sm mt-2 text-ink-soft">Shipping and taxes are calculated at checkout.</p>
              <CheckoutAction className="mt-7" />
            </div>

            <div className="mt-7 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-5">
              <Link href="/shop" className="link-line">
                Continue shopping
                <IconArrowRight className="size-3.5 self-center" />
              </Link>
              <Link href="/shipping-returns" className="link-text body-sm relative text-ink-soft after:absolute after:-inset-3 after:content-['']">
                Shipping and returns
              </Link>
            </div>
            <p className="body-sm mt-7 max-w-[38ch] text-ink-soft">{ARRIVAL_NOTE}</p>
          </aside>
        </div>
      )}
    </div>
  );
}
