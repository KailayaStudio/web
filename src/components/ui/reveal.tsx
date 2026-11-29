"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ElementType, JSX, ReactNode } from "react";
import { cx } from "@/lib/format";

export interface RevealProps {
  children: ReactNode;
  /** Element to render. Default `div`. */
  as?: keyof JSX.IntrinsicElements;
  /** Milliseconds to wait once in view — for a gentle stagger between siblings. */
  delay?: number;
  className?: string;
}

/**
 * Fades its content up into place the first time it scrolls into view, once.
 *
 * The motion itself lives in globals.css (`.js .reveal` / `.is-in`), so without
 * JavaScript — and for anyone who prefers reduced motion — the content is simply
 * there. Use on below-the-fold blocks only, never in the first screen.
 */
export function Reveal({ children, as = "div", delay, className }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (shown || !element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // In view — or already scrolled past (a reload half-way down the page): show it.
        // (An element that is not rendered at all reports bottom === 0 and keeps waiting.)
        if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [shown]);

  const Tag = as as ElementType;
  const style = delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined;

  return (
    <Tag ref={ref} className={cx("reveal", shown && "is-in", className)} style={style}>
      {children}
    </Tag>
  );
}
