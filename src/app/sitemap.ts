import type { MetadataRoute } from "next";

import {
  getAllProducts,
  getArticles,
  getCategories,
  getCollections,
  getIntentions,
  getProductImage,
  getSymbols,
} from "@/lib/catalog";
import { absoluteUrl } from "@/lib/site";

/**
 * /sitemap.xml — every page that should be found in search, and nothing else.
 *
 * Left out on purpose: /cart and /search (noindex, and disallowed in robots.ts), /dev and /api.
 *
 * `lastModified` is given only where the content carries a real date (journal articles).
 * There is no `new Date()` here: a clock would stamp every URL as changed on every request,
 * which search engines learn to ignore, and it would make this route dynamic. A missing
 * date is better than a false one.
 */

type Entry = MetadataRoute.Sitemap[number];
type Frequency = NonNullable<Entry["changeFrequency"]>;

function entry(path: string, priority: number, changeFrequency: Frequency, extra: Partial<Entry> = {}): Entry {
  return { url: absoluteUrl(path), changeFrequency, priority, ...extra };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getArticles(); // newest first
  const newestArticle = articles[0]?.publishedAt;

  return [
    // The house and its three ways in.
    entry("/", 1, "weekly"),
    entry("/shop", 0.9, "weekly"),
    entry("/collections", 0.9, "monthly"),
    entry("/intentions", 0.8, "monthly"),

    // Shop by product.
    ...getCategories().map((category) => entry(`/shop/${category.slug}`, 0.8, "weekly")),

    // Shop by collection.
    ...getCollections().map((collection) =>
      entry(`/collections/${collection.slug}`, 0.9, "monthly", {
        images: [absoluteUrl(collection.banner.src), absoluteUrl(collection.cover.src)],
      }),
    ),

    // Shop by intention.
    ...getIntentions().map((intention) =>
      entry(`/intentions/${intention.slug}`, 0.7, "monthly", {
        images: [absoluteUrl(intention.image.src)],
      }),
    ),

    // The pieces, each with its packshot for image search.
    ...getAllProducts().map((product) => {
      const main = getProductImage(product, "main") ?? product.images[0];
      return entry(`/products/${product.slug}`, 0.8, "weekly", main ? { images: [absoluteUrl(main.src)] } : {});
    }),

    // The symbol glossary.
    entry("/symbols", 0.7, "monthly"),
    ...getSymbols().map((symbol) => entry(`/symbols/${symbol.slug}`, 0.6, "monthly")),

    // The journal. The index changes when the newest article is published.
    entry("/journal", 0.7, "weekly", newestArticle ? { lastModified: newestArticle } : {}),
    ...articles.map((article) =>
      entry(`/journal/${article.slug}`, 0.6, "monthly", {
        lastModified: article.publishedAt,
        images: [absoluteUrl(article.cover.src)],
      }),
    ),

    // The house, help and policies.
    entry("/about", 0.6, "monthly"),
    entry("/contact", 0.4, "yearly"),
    entry("/faq", 0.5, "monthly"),
    entry("/size-guide", 0.5, "monthly"),
    entry("/care", 0.5, "monthly"),
    entry("/shipping-returns", 0.5, "monthly"),
    entry("/privacy", 0.2, "yearly"),
    entry("/terms", 0.2, "yearly"),
  ];
}
