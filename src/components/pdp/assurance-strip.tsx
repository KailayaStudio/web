import { pdpCopy } from "./copy";

/**
 * A band of short, true lines in the serif italic, separated by small gold dots —
 * the strip boutique stores run under the product. On phones it scrolls sideways
 * instead of wrapping into a stack.
 */
export function AssuranceStrip() {
  return (
    <section aria-label="With every piece" className="bg-sand">
      <ul className="no-scrollbar shell flex snap-x items-center gap-x-6 overflow-x-auto py-3.5 sm:justify-center md:gap-x-8 md:py-4">
        {pdpCopy.strip.map((line, index) => (
          <li key={line} className="flex shrink-0 snap-start items-center gap-x-6 md:gap-x-8">
            {index > 0 ? <span aria-hidden="true" className="size-1 rounded-full bg-gold-500" /> : null}
            <span className="font-display text-[1.0625rem] whitespace-nowrap text-ink-soft italic md:text-[1.1875rem]">
              {line}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
