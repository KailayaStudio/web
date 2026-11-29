import Link from "next/link";
import { Picture } from "@/components/ui/picture";
import { RichText } from "@/components/ui/rich-text";
import type { EditorialImage } from "@/lib/types";
import { HomeHeading } from "./home-heading";

export interface JournalCard {
  slug: string;
  title: string;
  topic: string;
  excerpt: string;
  minutes: number;
  image: EditorialImage;
}

/**
 * "From the journal": the three newest articles as cards — a 3:2 photograph, the topic, the
 * title in the serif and the standfirst. Three across from `md`; a swipe rail on phones.
 * Each title is its card's one link, stretched over the whole card.
 */
export function JournalRow({
  id,
  title,
  action,
  cards,
}: {
  id: string;
  title: string;
  action: { label: string; href: string };
  cards: JournalCard[];
}) {
  if (cards.length === 0) return null;
  return (
    <section aria-labelledby={id} className="section-y border-t border-line">
      <div className="shell">
        <HomeHeading id={id} title={title} action={action} className="mb-6 lg:mb-8" />
        <ul
          role="list"
          className="no-scrollbar -mx-(--shell-pad) flex snap-x snap-mandatory scroll-px-(--shell-pad) gap-x-3 overflow-x-auto overscroll-x-contain px-(--shell-pad) md:mx-0 md:grid md:grid-cols-3 md:gap-x-5 md:overflow-visible md:px-0 lg:gap-x-8"
        >
          {cards.map((card) => (
            <li key={card.slug} className="w-[82%] shrink-0 snap-start md:w-auto">
              <article className="group relative">
                <Picture
                  image={card.image}
                  alt=""
                  ratio="3/2"
                  sizes="(min-width: 768px) 32vw, 82vw"
                  imgClassName="transition-[scale] duration-[1200ms] ease-soft group-hover:scale-[1.03]"
                />
                <p className="eyebrow-sm mt-3.5 text-gold-700">
                  {card.topic}
                  <span className="text-ink-soft">
                    <span aria-hidden> · </span>
                    <span className="figures">{card.minutes}</span> min read
                  </span>
                </p>
                <h3 className="title-serif mt-1.5">
                  <Link
                    href={`/journal/${card.slug}`}
                    className="outline-hidden decoration-1 underline-offset-[0.18em] after:absolute after:inset-0 after:content-[''] group-hover:underline focus-visible:after:outline focus-visible:after:outline-1 focus-visible:after:outline-offset-4 focus-visible:after:outline-forest-900"
                  >
                    {card.title}
                  </Link>
                </h3>
                <p className="body-sm mt-2 line-clamp-3 text-ink-soft">
                  <RichText text={card.excerpt} />
                </p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
