"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

/**
 * Wraps a sideways-scrolling row and, once it is on screen, scrolls the row (never the page)
 * so that the item marked `aria-current="page"` is in view — on a phone the current help page
 * may otherwise sit past the edge. The search is scoped to this wrapper, so pages kept
 * mounted in the background cannot interfere.
 */
export function RailScroller({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    const rail = root?.querySelector<HTMLElement>("ul");
    const current = root?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!rail || !current || rail.scrollWidth <= rail.clientWidth) return;
    const railBox = rail.getBoundingClientRect();
    const itemBox = current.getBoundingClientRect();
    if (itemBox.left >= railBox.left && itemBox.right <= railBox.right) return;
    rail.scrollLeft += itemBox.left - railBox.left - (railBox.width - itemBox.width) / 2;
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
