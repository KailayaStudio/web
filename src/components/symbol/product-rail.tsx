"use client";

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { IconArrowLeft, IconArrowRight } from "@/components/icons/ui";
import { cx } from "@/lib/format";

/**
 * A horizontal row of product cards: four to a screen on desktop with arrow buttons when
 * there are more, two and a peek on phones (swiped, scroll-snapped). The cards arrive as
 * server-rendered `<li>` children; each should carry `RAIL_ITEM_CLASS` for its width.
 */
export const RAIL_ITEM_CLASS = "w-[44%] shrink-0 snap-start sm:w-[30%] lg:w-[calc((100%-3.75rem)/4)]";

export function ProductRail({
  heading,
  label,
  children,
  className,
}: {
  /** The section heading block, set at the left of the arrow buttons. */
  heading: ReactNode;
  /** Accessible name of the list, e.g. "Pieces that carry the lotus". */
  label: string;
  children: ReactNode;
  className?: string;
}) {
  const id = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const [state, setState] = useState({ overflow: false, atStart: true, atEnd: false });

  const measure = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const max = list.scrollWidth - list.clientWidth;
    const next = { overflow: max > 2, atStart: list.scrollLeft <= 2, atEnd: list.scrollLeft >= max - 2 };
    setState((prev) =>
      prev.overflow === next.overflow && prev.atStart === next.atStart && prev.atEnd === next.atEnd ? prev : next,
    );
  }, []);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    measure();
    list.addEventListener("scroll", measure, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => {
      list.removeEventListener("scroll", measure);
      observer.disconnect();
    };
  }, [measure]);

  const step = (direction: 1 | -1) => {
    const list = listRef.current;
    if (!list) return;
    const first = list.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    const distance = first ? first.offsetWidth + gap : list.clientWidth;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({ left: direction * distance, behavior: reduce ? "auto" : "smooth" });
  };

  const buttonClass =
    "grid size-11 place-items-center border border-line-strong text-ink transition-colors duration-300 ease-soft " +
    "hover:border-ink hover:bg-ink hover:text-bone disabled:pointer-events-none disabled:opacity-35";

  return (
    <div className={className}>
      <div className="flex items-end justify-between gap-6">
        <div className="min-w-0">{heading}</div>
        <div className={cx("shrink-0 gap-2 max-lg:hidden", state.overflow ? "flex" : "hidden")}>
          <button
            type="button"
            className={buttonClass}
            aria-label="Previous pieces"
            aria-controls={id}
            disabled={state.atStart}
            onClick={() => step(-1)}
          >
            <IconArrowLeft className="size-4" />
          </button>
          <button
            type="button"
            className={buttonClass}
            aria-label="Next pieces"
            aria-controls={id}
            disabled={state.atEnd}
            onClick={() => step(1)}
          >
            <IconArrowRight className="size-4" />
          </button>
        </div>
      </div>

      <ul
        id={id}
        ref={listRef}
        role="list"
        aria-label={label}
        className="no-scrollbar -mx-(--shell-pad) mt-5 flex snap-x snap-mandatory scroll-px-(--shell-pad) gap-3 overflow-x-auto px-(--shell-pad) lg:mx-0 lg:mt-6 lg:scroll-px-0 lg:gap-5 lg:px-0"
      >
        {children}
      </ul>
    </div>
  );
}
