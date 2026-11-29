import type { ReactNode } from "react";
import { RichParagraphs, RichText } from "@/components/ui/rich-text";
import { cx } from "@/lib/format";

/**
 * The small set of reading blocks the help and legal pages are built from. All of them take
 * content strings through <RichText>, so copy can carry `[links](/path)` and `*italics*`.
 */

/** Running text in the reading column: the sans at reading size, held to a measure. */
export function Prose({ paragraphs, className }: { paragraphs: string[]; className?: string }) {
  return (
    <RichParagraphs
      paragraphs={paragraphs}
      className={cx("prose-body max-w-[68ch] space-y-4 text-ink-soft", className)}
    />
  );
}

/** A bulleted list with small square gold markers — the house's catalogue detail. */
export function RuleList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cx("max-w-[68ch] space-y-2.5 text-[1rem] leading-[1.65] text-ink-soft", className)}>
      {items.map((item, index) => (
        <li key={index} className="relative pl-5">
          <span aria-hidden="true" className="absolute top-[0.66em] left-0 size-[5px] bg-gold-500" />
          <RichText text={item} />
        </li>
      ))}
    </ul>
  );
}

/** Numbered steps: the number in a hairline square, the instruction beside it. */
export function Steps({ items, className }: { items: string[]; className?: string }) {
  return (
    <ol className={cx("space-y-3", className)}>
      {items.map((item, index) => (
        <li key={index} className="flex gap-3.5 text-[1rem] leading-[1.6] text-ink-soft">
          <span
            aria-hidden="true"
            className="figures flex size-7 shrink-0 items-center justify-center border border-line-strong text-[0.8125rem] font-semibold text-ink"
          >
            {index + 1}
          </span>
          <span className="min-w-0 pt-0.5">
            <span className="sr-only">Step {index + 1}: </span>
            <RichText text={item} />
          </span>
        </li>
      ))}
    </ol>
  );
}

export interface TableColumn {
  label: string;
  /** Right-align numbers. */
  numeric?: boolean;
}

/**
 * A hairline table: tracked small-caps header, ruled rows, tabular figures. The first cell
 * of each row is its header. Sized to stay inside a 390px screen without scrolling; the
 * wrapper scrolls sideways only as a last resort.
 */
export function HairlineTable({
  caption,
  columns,
  rows,
  className,
}: {
  /** Read by assistive technology; shown as a small label above the table. */
  caption: string;
  columns: TableColumn[];
  rows: ReactNode[][];
  className?: string;
}) {
  return (
    <div className={cx("max-w-full overflow-x-auto", className)}>
      <table className="figures w-full border-collapse text-left text-[0.9375rem]">
        <caption className="eyebrow-sm pb-2.5 text-left text-gold-700">{caption}</caption>
        <thead>
          <tr className="border-y border-line-strong">
            {columns.map((column) => (
              <th
                key={column.label}
                scope="col"
                className={cx(
                  "eyebrow-sm py-2.5 pr-3 align-bottom font-semibold text-ink-soft last:pr-0",
                  column.numeric && "text-right",
                )}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-b border-line">
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th key={cellIndex} scope="row" className="py-2.5 pr-3 align-top font-semibold text-ink">
                    {cell}
                  </th>
                ) : (
                  <td
                    key={cellIndex}
                    className={cx(
                      "py-2.5 pr-3 align-top text-ink-soft last:pr-0",
                      columns[cellIndex]?.numeric && "text-right whitespace-nowrap",
                    )}
                  >
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export interface Term {
  id?: string;
  label: string;
  /** RichText string. */
  value: string;
  /** Marks a term that has not been decided yet. */
  pending?: boolean;
}

/**
 * A ruled definition list: the question on the left, the answer beside it (stacked on
 * phones). A term that is still a placeholder is set in the softer ink; a decided one in ink.
 */
export function TermList({
  terms,
  stacked = false,
  className,
}: {
  terms: Term[];
  /** Question above answer at every width, in a smaller size — for a narrow rail. */
  stacked?: boolean;
  className?: string;
}) {
  return (
    <dl
      className={cx(
        "border-t border-line-strong",
        stacked && "text-[0.875rem] leading-[1.55] md:grid md:grid-cols-2 md:gap-x-8 xl:block",
        className,
      )}
    >
      {terms.map((term) => (
        <div
          key={term.label}
          id={term.id}
          className={cx(
            "grid gap-x-8 gap-y-1 border-b border-line",
            stacked ? "py-2.5" : "py-3 sm:grid-cols-[13rem_minmax(0,1fr)] sm:py-3.5",
          )}
        >
          <dt className="font-semibold text-ink">{term.label}</dt>
          <dd className={cx("max-w-[68ch]", term.pending || stacked ? "text-ink-soft" : "text-ink")}>
            <RichText text={term.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** A sand card for the right-hand rail: a small heading and its contents. */
export function RailCard({
  id,
  title,
  children,
  className,
}: {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cx("bg-sand px-5 py-5 sm:px-6", className)}>
      <h2 id={`${id}-title`} className="display-sm">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

/** A quiet sand box for a single important note at the top of a page or section. */
export function Notice({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={cx("border-l-2 border-gold-500 bg-sand px-5 py-4 sm:px-6 sm:py-5", className)}>
      <p className="eyebrow-sm text-gold-700">{title}</p>
      <div className="mt-1.5 text-[1rem] leading-[1.6] text-ink [&_p+p]:mt-2">{children}</div>
    </div>
  );
}
