import type { MetadataRoute } from "next";

import { trimDescription } from "@/lib/seo";
import { site } from "@/lib/site";

/**
 * /manifest.webmanifest — how the site presents itself when saved to a home screen.
 * Next adds the <link rel="manifest"> tag by itself.
 *
 * Colors are the brand tokens from globals.css (a manifest cannot read CSS variables):
 * `bone` behind the splash screen, `forest-900` for the browser chrome.
 *
 * Icons: only files that really exist in src/app, at the URLs Next serves them from
 * (`icon.svg` → /icon.svg, `apple-icon.png` → /apple-icon.png, `favicon.ico` → /favicon.ico).
 * None is declared `maskable`: no icon has been drawn for the Android safe zone yet. When
 * 192 px and 512 px PNGs exist, add them here.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: trimDescription(site.description),
    lang: site.locale.replace("_", "-"),
    dir: "ltr",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f5f1e8",
    theme_color: "#0e2a1f",
    categories: ["shopping", "lifestyle"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/favicon.ico",
        sizes: "16x16 32x32 48x48",
        type: "image/x-icon",
      },
    ],
  };
}
