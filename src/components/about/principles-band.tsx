import { RichText } from "@/components/ui/rich-text";

export interface Principle {
  title: string;
  /** Two sentences; RichText syntax. */
  body: string;
}

/**
 * "How we work": four short principles in a row on the forest field — the assurance band of
 * a boutique store, with catalogue numbers in place of icons.
 */
export function PrinciplesBand({ eyebrow, title, items }: { eyebrow: string; title: string; items: Principle[] }) {
  return (
    <section aria-labelledby="about-principles" className="on-dark bg-forest-900 text-bone">
      <div className="shell section-y-sm">
        <div className="flex flex-col items-center text-center">
          <p className="eyebrow text-gold-300">{eyebrow}</p>
          <h2 id="about-principles" className="display-lg mt-3">
            {title}
          </h2>
        </div>

        {/* A swipeable rail on phones (no tall stack), two by two on tablets, one row on desktop. */}
        <ol
          role="list"
          className="no-scrollbar -mx-(--shell-pad) mt-7 flex snap-x snap-mandatory gap-x-5 overflow-x-auto scroll-px-(--shell-pad) px-(--shell-pad) sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-10 sm:gap-y-8 sm:overflow-visible sm:px-0 md:mt-10 lg:grid-cols-4"
        >
          {items.map((item, index) => (
            <li key={item.title} className="w-[78vw] shrink-0 snap-start border-t border-line-light pt-5 sm:w-auto">
              <p aria-hidden="true" className="font-display text-[1.25rem] leading-none text-gold-300 italic figures">
                {String(index + 1).padStart(2, "0")}
              </p>
              <div className="mt-3 sm:mt-4">
                <h3 className="display-sm">{item.title}</h3>
                <p className="mt-2 text-bone/75">
                  <RichText text={item.body} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
