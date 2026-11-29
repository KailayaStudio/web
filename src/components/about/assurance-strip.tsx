import { Fragment } from "react";

/**
 * A strip of short, honest assurances in the serif italic, parted by small gold dots —
 * the band boutique stores run under their hero. One line on desktop; a swipeable rail
 * on phones rather than a stack.
 */
export function AssuranceStrip({ items, label }: { items: string[]; label: string }) {
  return (
    <section aria-label={label} className="border-b border-line bg-sand">
      <ul
        role="list"
        className="no-scrollbar flex snap-x items-center gap-x-6 overflow-x-auto px-(--shell-pad) py-3.5 md:justify-center md:gap-x-8 md:py-4"
      >
        {items.map((item, index) => (
          <Fragment key={item}>
            {index > 0 ? <li aria-hidden="true" className="size-1 shrink-0 rounded-full bg-gold-500" /> : null}
            <li className="shrink-0 snap-start font-display text-[1.0625rem] leading-snug whitespace-nowrap text-ink-soft italic md:text-[1.1875rem]">
              {item}
            </li>
          </Fragment>
        ))}
      </ul>
    </section>
  );
}
