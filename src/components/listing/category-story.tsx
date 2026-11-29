import { useId } from "react";
import { RichParagraphs } from "@/components/ui/rich-text";
import type { Category } from "@/lib/types";

/**
 * The category's own story under its grid: written for search as much as for readers, so
 * it is real text in the page, kept compact — two columns side by side on a desktop.
 */
export function CategoryStory({ category }: { category: Category }) {
  const headingId = useId();
  if (category.story.length === 0) return null;
  return (
    <section aria-labelledby={headingId} className="shell pb-12 lg:pb-16">
      <div className="border-t border-line pt-9 lg:grid lg:grid-cols-12 lg:gap-x-10 lg:pt-11">
        <h2 id={headingId} className="display-md lg:col-span-3">
          {category.storyHeading}
        </h2>
        <RichParagraphs
          paragraphs={category.story}
          // On a phone the body size keeps the two paragraphs to about a screen.
          className="prose-body mt-3 space-y-3.5 text-ink-soft max-lg:text-[0.9375rem] max-lg:leading-[1.7] lg:col-span-9 lg:mt-0 lg:grid lg:grid-cols-2 lg:gap-x-10 lg:space-y-0"
        />
      </div>
    </section>
  );
}
