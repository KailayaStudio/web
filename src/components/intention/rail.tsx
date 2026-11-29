"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { IconArrowLeft, IconArrowRight } from "@/components/icons/ui";
import { cx } from "@/lib/format";

export interface RailProps {
  /** Accessible name of the list, e.g. "Pieces for each intention". */
  label: string;
  /** One finished element per slot (each becomes an `<li>`). */
  items: Array<{ key: string; node: ReactNode }>;
  /** Width of one slot, as Tailwind classes, e.g. `w-[44vw] sm:w-[30vw] lg:w-[calc((100%-3*1.25rem)/4)]`. */
  itemClassName: string;
  /** Gap between slots (Tailwind gap classes). */
  gapClassName?: string;
  /** Extra classes for the heading row's control group (the arrow buttons). */
  className?: string;
  /** Rendered to the left of the arrows, e.g. the section heading. */
  heading?: ReactNode;
}

/**
 * A horizontal row that scrolls by itself on touch (scroll-snap, no scrollbar) and with a
 * pair of arrow buttons on wider screens. The arrows step one screenful and dim at the
 * ends. Without JavaScript it is still an ordinary scrolling list.
 */
export function Rail({ label, items, itemClassName, gapClassName = "gap-3 lg:gap-5", className, heading }: RailProps) {
  const scroller = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const element = scroller.current;
    if (!element) return;
    const max = element.scrollWidth - element.clientWidth;
    setEdges({ start: element.scrollLeft <= 2, end: element.scrollLeft >= max - 2 });
  }, []);

  useEffect(() => {
    const element = scroller.current;
    if (!element) return;
    measure();
    element.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      element.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const step = (direction: 1 | -1) => {
    const element = scroller.current;
    if (!element) return;
    element.scrollBy({ left: direction * element.clientWidth * 0.9, behavior: "smooth" });
  };

  const scrollable = !(edges.start && edges.end);
  const button =
    "grid size-11 place-items-center border border-line-strong text-ink transition-colors duration-300 ease-soft hover:border-ink hover:bg-ink hover:text-bone disabled:pointer-events-none disabled:opacity-35";

  return (
    <div>
      <div className="flex items-end justify-between gap-6">
        <div className="min-w-0">{heading}</div>
        <div className={cx("hidden shrink-0 gap-2 md:flex", !scrollable && "md:invisible", className)}>
          <button type="button" className={button} onClick={() => step(-1)} disabled={edges.start} aria-label={`Previous — ${label}`}>
            <IconArrowLeft className="size-4" />
          </button>
          <button type="button" className={button} onClick={() => step(1)} disabled={edges.end} aria-label={`Next — ${label}`}>
            <IconArrowRight className="size-4" />
          </button>
        </div>
      </div>
      <ul
        ref={scroller}
        role="list"
        aria-label={label}
        className={cx(
          "no-scrollbar mt-5 -mx-(--shell-pad) flex snap-x snap-mandatory overflow-x-auto scroll-px-(--shell-pad) px-(--shell-pad) lg:mt-6",
          gapClassName,
        )}
      >
        {items.map((item) => (
          <li key={item.key} className={cx("min-w-0 shrink-0 snap-start", itemClassName)}>
            {item.node}
          </li>
        ))}
      </ul>
    </div>
  );
}
