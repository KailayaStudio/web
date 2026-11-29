import { Fragment } from "react";
import { cx } from "@/lib/format";

function Dot({ className }: { className?: string }) {
  return <span aria-hidden className={cx("size-1 shrink-0 rounded-full bg-gold-500", className)} />;
}

/**
 * A slim sand band of short, factual assurances in the serif italic, separated by small
 * gold dots. One line on desktop; on phones and tablets the phrases go two to a line, so no dot is left
 * dangling at the end of a line. Static on purpose: nothing on the page moves by itself.
 *
 * (An ARIA list rather than <ul>, because the dots and the pair wrappers sit between items.)
 */
export function AssuranceStrip({ items }: { items: readonly string[] }) {
  const pairs: string[][] = [];
  for (let i = 0; i < items.length; i += 2) pairs.push(items.slice(i, i + 2));

  return (
    <section aria-label="What every piece comes with" className="bg-sand">
      <div
        role="list"
        className="shell flex flex-col items-center gap-y-0.5 py-2.5 font-display text-[0.9375rem] leading-snug text-ink-soft italic min-[25rem]:text-base md:text-[1.0625rem] lg:flex-row lg:justify-center lg:gap-x-8 lg:py-4 lg:text-[1.1875rem]"
      >
        {pairs.map((pair, index) => (
          <Fragment key={pair.join("|")}>
            {index > 0 ? <Dot className="hidden lg:block" /> : null}
            <div className="flex items-center gap-x-3 md:gap-x-5 lg:gap-x-7">
              {pair.map((item, i) => (
                <Fragment key={item}>
                  {i > 0 ? <Dot /> : null}
                  <span role="listitem" className="whitespace-nowrap">
                    {item}
                  </span>
                </Fragment>
              ))}
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
