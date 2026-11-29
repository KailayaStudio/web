"use client";

import { useEffect } from "react";

/** Scrolled further than this, the header turns compact… */
const COMPACT_AFTER = 48;
/** …and it opens up again only once the page is back near the top (no flicker at the edge). */
const EXPAND_BELOW = 16;

/**
 * Keeps `data-header="compact"` on <html> in step with the scroll position. Everything else is
 * CSS (globals.css): the header's height, the logo swap, and `--header-h`, which every sticky
 * offset on the site reads. Rendered once, by the header; renders nothing.
 */
export function HeaderScrollState() {
  useEffect(() => {
    const root = document.documentElement;
    let compact = root.dataset.header === "compact";
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const next = compact ? y > EXPAND_BELOW : y > COMPACT_AFTER;
      if (next === compact) return;
      compact = next;
      if (next) root.dataset.header = "compact";
      else delete root.dataset.header;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
