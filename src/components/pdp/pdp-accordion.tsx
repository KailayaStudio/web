import type { ReactNode } from "react";
import { IconChevronDown } from "@/components/icons/ui";
import { RichText } from "@/components/ui/rich-text";
import { cx } from "@/lib/format";

export interface PdpAccordionItem {
  id: string;
  title: string;
  content: ReactNode;
  defaultOpen?: boolean;
}

/**
 * The buy column's information rows, set the way boutique product pages set them:
 * small tracked sans titles, a chevron, hairline rules — compact enough that seven
 * rows sit under the button without pushing it off the screen.
 *
 * (The shared <Accordion> is the editorial version, with serif titles at reading
 * size, for the FAQ and policy pages.) Native <details>: works without JavaScript,
 * is found by find-in-page, and needs no ARIA of its own.
 */
export function PdpAccordion({ items, className }: { items: PdpAccordionItem[]; className?: string }) {
  if (items.length === 0) return null;

  return (
    <div className={cx("border-b border-line", className)}>
      {items.map((item) => (
        <details
          key={item.id}
          id={item.id}
          open={item.defaultOpen}
          className="group/row scroll-mt-[calc(var(--header-h)+1rem)] border-t border-line [interpolate-size:allow-keywords] [&::details-content]:h-0 [&::details-content]:overflow-clip [&::details-content]:transition-[height,content-visibility] [&::details-content]:duration-400 [&::details-content]:ease-soft [&::details-content]:[transition-behavior:allow-discrete] open:[&::details-content]:h-auto"
        >
          <summary className="flex min-h-12 list-none items-center justify-between gap-4 py-3 select-none hover:text-ink-soft">
            <span className="text-[0.8125rem] leading-tight font-bold tracking-[0.08em] uppercase">{item.title}</span>
            <IconChevronDown
              className="size-4 shrink-0 transition-transform duration-400 ease-soft group-open/row:-rotate-180"
            />
          </summary>
          <div className="pb-5 text-ink-soft [&>*+*]:mt-3">{item.content}</div>
        </details>
      ))}
    </div>
  );
}

/** A plain bullet list for accordion rows and the particulars table. */
export function BulletList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cx("space-y-1", className)}>
      {items.map((item) => (
        <li key={item} className="relative pl-4 before:absolute before:top-[0.7em] before:left-0 before:size-1 before:rounded-full before:bg-gold-500 before:content-['']">
          <RichText text={item} />
        </li>
      ))}
    </ul>
  );
}
