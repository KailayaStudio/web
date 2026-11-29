import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/breadcrumbs";
import type { EditorialImage } from "@/lib/types";
import { FramedPicture } from "./framed-picture";

export interface StoryHeroProps {
  image: EditorialImage;
  eyebrow: string;
  title: string;
  standfirst: string;
  breadcrumbs: BreadcrumbItem[];
}

/**
 * The opening of the story page: one full-bleed photograph with the page title set on it,
 * bottom left, over a soft scrim. While the photograph is missing the band is forest with
 * the mountain mark, so the title always sits on a dark field.
 */
export function StoryHero({ image, eyebrow, title, standfirst, breadcrumbs }: StoryHeroProps) {
  return (
    <section aria-labelledby="about-title" className="on-dark relative isolate overflow-hidden bg-forest-900 text-bone">
      <FramedPicture
        image={image}
        sizes="100vw"
        preload
        tone="forest"
        icon="mountain"
        iconClassName="top-1/2 right-[7%] size-[18rem] -translate-y-1/2 text-gold-300/25 max-md:hidden lg:size-[24rem]"
        imgClassName="object-[50%_22%]"
      />
      {/* Scrim — the one gradient the house allows: it keeps the title legible on any photograph. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-forest-950/80 via-forest-950/30 to-forest-950/10 md:bg-linear-to-tr md:from-forest-950/75 md:via-forest-950/25 md:to-transparent"
      />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-forest-950/40 to-transparent" />

      <div className="shell relative flex min-h-[27rem] flex-col justify-between gap-10 pt-3 pb-8 md:min-h-[30rem] md:pb-12 lg:min-h-[33rem] lg:pb-14">
        <Breadcrumbs items={breadcrumbs} />
        <div className="max-w-[38rem]">
          <p className="eyebrow text-gold-200">{eyebrow}</p>
          <h1 id="about-title" className="display-2xl mt-3 md:mt-4">
            {title}
          </h1>
          <p className="body-lg mt-4 max-w-[48ch] text-bone/85 md:mt-5">{standfirst}</p>
        </div>
      </div>
    </section>
  );
}
