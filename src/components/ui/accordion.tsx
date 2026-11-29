import type { ReactNode } from "react";
import { cx } from "@/lib/format";

export interface AccordionItem {
  /** Becomes the `id` of the row, so `/faq#returns` can point at it. */
  id: string;
  title: string;
  content: ReactNode;
  defaultOpen?: boolean;
}

/**
 * Ruled rows that open and close — native <details>, so it works before (and
 * without) JavaScript, is searchable with find-in-page, and needs no ARIA of
 * its own. A hairline above every row and one below the last.
 *
 * Compact, like a store's help desk: the titles are sentence-case questions in the sans
 * (15–16px, semibold), so the section headings above them lead. (The product page's
 * buy-column rows, tracked capitals with a chevron, are <PdpAccordion>.)
 *
 * Where the browser can animate to an intrinsic height the panel eases open;
 * elsewhere it simply opens, and the content fades in.
 */
export function Accordion({ items, className }: { items: AccordionItem[]; className?: string }) {
  if (items.length === 0) return null;

  return (
    <div className={cx("border-b border-line [.on-dark_&]:border-line-light", className)}>
      {items.map((item) => (
        <details
          key={item.id}
          id={item.id}
          open={item.defaultOpen}
          className="group/row scroll-mt-[calc(var(--header-h)+1.5rem)] border-t border-line [interpolate-size:allow-keywords] [.on-dark_&]:border-line-light [&::details-content]:h-0 [&::details-content]:overflow-clip [&::details-content]:transition-[height,content-visibility] [&::details-content]:duration-500 [&::details-content]:ease-soft [&::details-content]:[transition-behavior:allow-discrete] open:[&::details-content]:h-auto"
        >
          <summary className="flex min-h-13 list-none items-center justify-between gap-6 py-3.5 select-none hover:text-ink-soft sm:min-h-14 [.on-dark_&]:hover:text-bone/80">
            <span className="text-[0.9375rem] leading-[1.4] font-semibold sm:text-[1rem]">{item.title}</span>
            {/* A thin plus; the upright stroke lies down when the row opens, leaving a minus. */}
            <span aria-hidden="true" className="relative mr-1 size-3 shrink-0">
              <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
              <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current transition-transform duration-500 ease-soft group-open/row:rotate-90" />
            </span>
          </summary>
          <div className="max-w-[62ch] pr-8 pb-6 text-ink-soft group-open/row:animate-fade-in [.on-dark_&]:text-bone/75 [&>*+*]:mt-3">
            {item.content}
          </div>
        </details>
      ))}
    </div>
  );
}
