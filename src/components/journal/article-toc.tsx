"use client";

import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/format";

export interface TocItem {
  id: string;
  label: string;
}

/**
 * "In this article": a slim, sticky list of the section headings beside the text. The
 * section being read is marked (a gold rule and full-strength ink, `aria-current`).
 *
 * Headings are looked up inside this article only — a previous page kept alive in the
 * background (React Activity) may hold elements with the same ids.
 */
export function ArticleToc({ items, className }: { items: TocItem[]; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const root = ref.current?.closest("[data-article]");
    if (!root) return;
    const targets = items
      .map((item) => root.querySelector<HTMLElement>(`[id="${item.id}"]`))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      // The current section is the last heading that has passed a line 30% down the screen.
      const line = window.innerHeight * 0.3;
      let current: string | null = null;
      for (const target of targets) {
        if (target.getBoundingClientRect().top <= line) current = target.id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  return (
    <nav ref={ref} aria-label="In this article" className={className}>
      <p className="eyebrow-sm text-ink-soft">In this article</p>
      <ol className="mt-3 border-l border-line">
        {items.map((item) => {
          const current = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={current ? "location" : undefined}
                className={cx(
                  "body-sm -ml-px flex min-h-11 items-center border-l py-1.5 pl-4 transition-colors duration-300 ease-soft",
                  current ? "border-gold-600 text-ink" : "border-transparent text-ink-soft hover:text-ink",
                )}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
