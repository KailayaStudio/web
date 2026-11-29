"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

/**
 * On a phone the type chips are a sideways rail; on a category page the current chip may sit
 * off-screen to the right. This scrolls the rail (only the rail, never the page) so that the
 * chip marked aria-current="page" is in view. Does nothing where the row is not scrollable.
 */
export function CurrentChipIntoView({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const rail = ref.current?.querySelector("ul");
    const current = rail?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!rail || !current || rail.scrollWidth <= rail.clientWidth) return;
    const chip = current.closest("li") ?? current;
    const gutter = parseFloat(getComputedStyle(rail).paddingLeft) || 0;
    const target = chip.offsetLeft - rail.offsetLeft - gutter;
    rail.scrollLeft = Math.max(0, Math.min(target, rail.scrollWidth - rail.clientWidth));
  }, []);

  return <div ref={ref}>{children}</div>;
}
