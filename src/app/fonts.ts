/**
 * Typography — self-hosted, no network at build time.
 *
 * The font files live in `src/fonts/` and are committed (both families are
 * SIL Open Font License; the licences sit beside them). They are generated —
 * subset, with extra design axes pinned — by `pnpm fonts:latin`; see
 * `scripts/subset-latin.mjs`. The site is English-only: two Latin families,
 * nothing else.
 *
 * Usage: put `fontVariables` on `<html>`, then reference the two custom
 * properties from CSS — `var(--font-display)` and `var(--font-sans)`. Each one
 * already carries its full fallback stack.
 *
 * `next/font` needs every option below written as a literal; do not replace
 * them with variables or spreads.
 */

import localFont from "next/font/local";

/**
 * Display serif — Noto Serif Display, the house cut: width pinned at 87.5%,
 * weights 300–500, upright and italic. Headings use 300–400; never heavier
 * than 500.
 *
 * Covers every pinyin, Sanskrit (IAST) and Tibetan romanisation letter the
 * copy uses, so romanised terms are always set in its italic.
 */
export const fontDisplay = localFont({
  src: [
    {
      path: "../fonts/NotoSerifDisplay-Variable.woff2",
      weight: "300 500",
      style: "normal",
    },
    {
      path: "../fonts/NotoSerifDisplay-Italic-Variable.woff2",
      weight: "300 500",
      style: "italic",
    },
  ],
  variable: "--font-display",
  display: "swap",
  // Next derives a metric-matched Times New Roman face from the upright file
  // and places it ahead of this list, so the swap barely moves the layout.
  adjustFontFallback: "Times New Roman",
  fallback: ["Iowan Old Style", "Palatino Linotype", "Palatino", "Georgia", "Times New Roman", "serif"],
});

/**
 * UI and body sans — Nunito Sans (opsz 12, width 100), weights 300–800,
 * upright only. Body 400, UI and product names 500–600, never lighter than 400
 * at text sizes.
 *
 * It lacks a few third-tone pinyin letters (ǐ ǒ ǖ ǘ ǚ ǜ) and the arrows
 * (← → ↗): romanised terms are always italic, and the stylesheet sets every
 * `<i>` / `<em>` in the display serif, which has them. Use the SVG arrow icons
 * rather than arrow characters.
 */
export const fontSans = localFont({
  src: "../fonts/NunitoSans-Variable.woff2",
  weight: "300 800",
  style: "normal",
  variable: "--font-sans",
  display: "swap",
  // Metric-matched Arial, placed ahead of the list below.
  adjustFontFallback: "Arial",
  fallback: ["Avenir Next", "Avenir", "system-ui", "-apple-system", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
});

/** The two variable classes, ready for `<html className={fontVariables}>`. */
export const fontVariables = [fontDisplay.variable, fontSans.variable].join(" ");
