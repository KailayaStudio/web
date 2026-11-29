"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cx } from "@/lib/format";

/**
 * The buy column beside the gallery, sticky from `lg`.
 *
 * A column shorter than the screen sticks just under the header. A taller one (an
 * accordion row open, a long description) would have its lower half trapped out of
 * sight, so it instead scrolls with the page until its foot reaches the bottom of the
 * screen, and sticks there. Its height is measured into `--pdp-column-h`; the `top`
 * is then plain CSS — `min(under the header, screen height − column height)` — so
 * before hydration it simply sticks under the header.
 */
export function StickyColumn({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      const height = entry.borderBoxSize?.[0]?.blockSize ?? element.offsetHeight;
      element.style.setProperty("--pdp-column-h", `${Math.ceil(height)}px`);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cx(
        "lg:sticky lg:top-[min(calc(var(--header-h)+1.5rem),calc(100dvh-var(--pdp-column-h,0px)-2.5rem))]",
        className,
      )}
    >
      {children}
    </div>
  );
}
