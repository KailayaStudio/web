import type { MetadataRoute } from "next";

import { absoluteUrl, site } from "@/lib/site";

/**
 * /robots.txt — everything is open except the places with nothing to find:
 * the API, the bag (personal, empty to a crawler) and search results (an unbounded set of
 * query URLs).
 *
 * `/cart` and `/search` are prefixes, so `/search?q=…` is covered too.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/cart", "/search"],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
    host: site.url,
  };
}
