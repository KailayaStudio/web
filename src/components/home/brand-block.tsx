import Link from "next/link";
import { IconArrowRight } from "@/components/icons/ui";
import { Picture } from "@/components/ui/picture";
import type { EditorialImage } from "@/lib/types";

export interface BrandBlockProps {
  id: string;
  title: string;
  kicker: string;
  body: string;
  cta: { label: string; href: string };
  /** An optional strip of three photographs under the text (only when all three exist). */
  strip?: EditorialImage[];
}

/**
 * The house in a paragraph, on a sand panel: centred serif heading, a line of small
 * capitals, three sentences and a link to the full story.
 */
export function BrandBlock({ id, title, kicker, body, cta, strip }: BrandBlockProps) {
  return (
    <section aria-labelledby={id} className="bg-sand">
      <div className="shell-narrow section-y-sm flex flex-col items-center text-center">
        <h2 id={id} className="display-lg">
          {title}
        </h2>
        <p className="eyebrow figures mt-3 text-ink-soft">{kicker}</p>
        <p className="mt-4 max-w-[62ch] text-ink-soft md:text-base">{body}</p>
        <Link href={cta.href} className="link-line mt-5">
          {cta.label}
          <IconArrowRight className="size-3.5 self-center" />
        </Link>
      </div>
      {strip && strip.length === 3 ? (
        <ul role="list" className="grid grid-cols-3 gap-x-0.5">
          {strip.map((image) => (
            <li key={image.src}>
              <Picture image={image} ratio="4/5" sizes="34vw" className="lg:aspect-[5/4]!" />
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
