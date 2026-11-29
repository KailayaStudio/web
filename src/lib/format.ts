import { site } from "@/lib/site";

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: site.currency,
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** 98 → "$98", 98.5 → "$98.50" */
export function formatPrice(amount: number): string {
  return priceFormatter.format(amount);
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

/** "2026-11-03" → "November 3, 2026" */
export function formatDate(iso: string): string {
  return dateFormatter.format(new Date(iso));
}

/** Joins class names, skipping falsy values. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** Stable id for a bag line: product slug plus its selected option values. */
export function cartLineId(slug: string, options: Record<string, string>): string {
  const suffix = Object.keys(options)
    .sort()
    .map((key) => `${key}=${options[key]}`)
    .join("|");
  return suffix ? `${slug}::${suffix}` : slug;
}
