import { useId } from "react";
import { SymbolIcon } from "@/components/icons/symbols";
import { RichParagraphs, RichText } from "@/components/ui/rich-text";
import type { Collection } from "@/lib/types";
import { iconName } from "./collection-art";
import { ValueList } from "./value-list";

/** The story section's anchor: one per collection, so pages kept mounted in the background never share it. */
export function storyAnchor(collection: Collection): string {
  return `story-of-${collection.slug}`;
}

/**
 * The collection's story on a sand band, set compact in two columns: the mark, the title
 * and the motifs it draws on to the left; the story itself, in the reading sans, to the right.
 */
export function CollectionStory({ collection }: { collection: Collection }) {
  const icon = iconName(collection.icon);
  const titleId = useId();

  return (
    <section id={storyAnchor(collection)} aria-labelledby={titleId} className="scroll-mt-(--header-h) bg-sand">
      <div className="shell section-y grid gap-x-12 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <div className="flex items-center gap-4 lg:block">
              {icon ? <SymbolIcon name={icon} className="size-14 shrink-0 text-gold-600 lg:size-20" /> : null}
              <div className="lg:mt-6">
                <p className="eyebrow text-gold-700">Collection {collection.number}</p>
                <h2 id={titleId} className="display-lg mt-1.5 lg:mt-2">
                  The story of {collection.name}
                </h2>
              </div>
            </div>

            <h3 className="eyebrow-sm mt-7 text-ink-soft lg:mt-9">The motifs</h3>
            <ul role="list" className="mt-2.5 border-t border-line-strong">
              {collection.motifs.map((motif) => (
                <li key={motif} className="flex items-center gap-3 border-b border-line py-2.5 text-[0.9375rem]">
                  <span aria-hidden="true" className="h-px w-3 shrink-0 bg-gold-500" />
                  <RichText text={motif} />
                </li>
              ))}
            </ul>

            <h3 className="eyebrow-sm mt-7 text-ink-soft">Its values</h3>
            <ValueList values={collection.values} className="mt-2 text-[0.9375rem]" />
          </div>
        </div>

        <div className="lg:col-span-8">
          <RichParagraphs paragraphs={collection.story} className="prose-body max-w-[68ch] text-ink" />
        </div>
      </div>
    </section>
  );
}
