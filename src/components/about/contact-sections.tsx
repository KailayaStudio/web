import Link from "next/link";
import { IconArrowRight } from "@/components/icons/ui";

export interface AnswerLink {
  label: string;
  detail: string;
  href: string;
}

/**
 * "Find answers first": the help pages as a row of small square-cornered cards, four across
 * on desktop and two on phones. Each whole card is the link.
 */
export function AnswerCards({ title, items }: { title: string; items: AnswerLink[] }) {
  return (
    <section aria-labelledby="contact-answers" className="shell pb-12 md:pb-16">
      <h2 id="contact-answers" className="eyebrow text-ink">
        {title}
      </h2>
      <ul role="list" className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {items.map((item) => (
          <li key={item.href} className="min-w-0">
            <Link
              href={item.href}
              className="group flex h-full min-h-28 flex-col justify-between gap-4 border border-line bg-paper p-4 transition-colors duration-300 ease-soft hover:border-ink sm:p-5"
            >
              <span>
                <span className="title-sans block">{item.label}</span>
                <span className="body-sm mt-1 block text-ink-soft">{item.detail}</span>
              </span>
              <IconArrowRight className="size-4 text-gold-600 transition-transform duration-300 ease-soft group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
