import Link from "next/link";
import { SymbolIcon } from "@/components/icons/symbols";
import { IconArrowRight } from "@/components/icons/ui";
import { site } from "@/lib/site";

/**
 * Short, true assurances in the serif italic, set between small dots — the strip every
 * boutique store keeps above its footer. Each line is a fact the catalogue already states.
 */
const ASSURANCES = ["Natural jade & stone", "18k gold vermeil", "Every symbol explained", "Gift-ready packaging"];

/** The close of every help and legal page: "Still have a question?" and the assurance strip. */
export function HelpClosing() {
  const email = site.contact.email;

  return (
    <section aria-labelledby="still-question" className="bg-sand">
      <div className="shell grid items-center gap-x-10 gap-y-6 py-9 md:grid-cols-[minmax(0,1fr)_auto] lg:py-11">
        <div className="flex items-center gap-5">
          <SymbolIcon name="endlessKnot" className="size-12 shrink-0 text-gold-600 sm:size-14" />
          <div>
            <h2 id="still-question" className="display-md">
              Still have a question?
            </h2>
            <p className="mt-1.5 text-ink-soft">
              Write to us about sizing, care, a symbol&apos;s story or choosing a gift.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link href="/contact" className="btn btn-primary">
            Contact us
            <IconArrowRight className="size-4" />
          </Link>
          {email ? (
            <a href={`mailto:${email}`} className="btn btn-outline normal-case tracking-normal">
              {email}
            </a>
          ) : null}
        </div>
      </div>

      <div className="border-t border-line">
        <ul className="shell grid grid-cols-2 gap-x-3 gap-y-1 py-4 text-center font-display text-[0.9375rem] text-ink-soft italic xs:text-[1rem] sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:text-[1.1875rem]">
          {ASSURANCES.map((line, index) => (
            <li key={line} className="flex items-center justify-center gap-x-4">
              {index > 0 ? (
                <span aria-hidden="true" className="hidden size-1 shrink-0 rounded-full bg-gold-500 sm:block" />
              ) : null}
              {line}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
