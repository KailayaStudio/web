"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { IconArrowLeft, IconArrowRight } from "@/components/icons/ui";
import { cx } from "@/lib/format";

export interface RailProps {
  /** The `<li>` items, rendered on the server. */
  children: ReactNode;
  /** What the rail holds, for the arrow labels: "pieces", "intentions". */
  noun: string;
  /** Classes for the `<ul>`: item gap, and from which breakpoint (if any) it stops scrolling. */
  listClassName?: string;
  /**
   * Distance from the top of the rail to the middle of an item's photograph, where the arrows
   * sit. Any CSS length; `cqw` units resolve against the rail's own width.
   */
  arrowTop?: string;
  /** Hide the arrows from this breakpoint up (for rails that become a grid). */
  arrowsClassName?: string;
  className?: string;
}

// The same square, hairline-ruled arrow buttons as the site's other rails (intention and
// symbol pages), on a solid paper ground because these sit over the photographs.
const arrowClass =
  "absolute z-10 grid size-11 -translate-y-1/2 place-items-center border border-line-strong bg-paper text-ink " +
  "transition-[opacity,background-color,border-color,color] duration-300 ease-soft hover:border-ink hover:bg-ink hover:text-bone " +
  "aria-disabled:cursor-default aria-disabled:opacity-35 aria-disabled:hover:border-line-strong aria-disabled:hover:bg-paper aria-disabled:hover:text-ink";

/**
 * A horizontal row that scrolls and snaps, with previous / next buttons from `md` up.
 *
 * The list itself is server-rendered (it arrives as `children`), so every item is in the
 * static HTML; this leaf only reads the scroll position to switch the arrows off at either
 * end. The list bleeds into the page gutters, so photographs run to the edge of the screen
 * while the first one still lines up with the page's left margin. On touch screens the row
 * is swiped and the buttons are not shown.
 *
 * Place it inside a `shell`.
 */
export function Rail({ children, noun, listClassName, arrowTop = "50%", arrowsClassName, className }: RailProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const max = list.scrollWidth - list.clientWidth;
    const start = list.scrollLeft <= 2;
    const end = max <= 2 || list.scrollLeft >= max - 2;
    setEdges((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
  }, []);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    // The observer reports once as soon as it starts observing, which takes the first reading.
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    list.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", measure);
    };
  }, [measure]);

  /** Move by as many whole items as are fully in view, so the next set lines up at the margin. */
  const step = (direction: 1 | -1) => {
    const list = listRef.current;
    if (!list) return;
    const items = list.children;
    const first = items[0] as HTMLElement | undefined;
    if (!first) return;
    const second = items[1] as HTMLElement | undefined;
    const stride = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
    const style = getComputedStyle(list);
    const inner = list.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const gap = stride - first.offsetWidth;
    const perView = Math.max(1, Math.floor((inner + gap + 1) / stride));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({ left: direction * perView * stride, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className={cx("@container relative", className)} style={{ "--rail-arrow-top": arrowTop } as CSSProperties}>
      <ul
        ref={listRef}
        id={listId}
        role="list"
        className={cx(
          "no-scrollbar -mx-(--shell-pad) flex snap-x snap-mandatory scroll-px-(--shell-pad) overflow-x-auto overscroll-x-contain px-(--shell-pad)",
          listClassName,
        )}
      >
        {children}
      </ul>

      <div className={cx("hidden pointer-fine:block", arrowsClassName)}>
        <button
          type="button"
          aria-controls={listId}
          aria-label={`Previous ${noun}`}
          aria-disabled={edges.start || undefined}
          onClick={() => step(-1)}
          className={cx(arrowClass, "top-(--rail-arrow-top) left-0 -translate-x-1/2")}
        >
          <IconArrowLeft className="size-4" />
        </button>
        <button
          type="button"
          aria-controls={listId}
          aria-label={`Next ${noun}`}
          aria-disabled={edges.end || undefined}
          onClick={() => step(1)}
          className={cx(arrowClass, "top-(--rail-arrow-top) right-0 translate-x-1/2")}
        >
          <IconArrowRight className="size-4" />
        </button>
      </div>
    </div>
  );
}
