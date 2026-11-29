import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { cx } from "@/lib/format";
import { breadcrumbJsonLd } from "@/lib/seo";

export interface BreadcrumbItem {
  name: string;
  /**
   * A site path. The last item (the current page) is never rendered as a link, but give
   * its path too: the structured data carries it.
   */
  href?: string;
}

/**
 * The trail above a page title: Home / Shop / Bracelets / Jade Taiji Bracelet.
 * Small tracked capitals with thin slashes; the last item is the current page and
 * is not a link. Also emits the matching BreadcrumbList structured data.
 *
 * Colors follow the section: ink on paper, bone inside an `on-dark` block.
 */
export function Breadcrumbs({ items, className }: { items: BreadcrumbItem[]; className?: string }) {
  if (items.length === 0) return null;
  const last = items.length - 1;

  return (
    <nav aria-label="Breadcrumb" className={cx("eyebrow-sm text-ink-soft [.on-dark_&]:text-bone/70", className)}>
      <ol className="flex flex-wrap items-center">
        {items.map((item, index) => (
          <li key={`${index}-${item.name}`} className="flex min-h-9 min-w-0 items-center">
            {item.href && index !== last ? (
              <Link
                href={item.href}
                className="relative transition-colors duration-300 ease-soft after:absolute after:inset-x-0 after:-inset-y-[0.9375rem] after:content-[''] hover:text-ink [.on-dark_&]:hover:text-bone"
              >
                {item.name}
              </Link>
            ) : (
              <span
                aria-current={index === last ? "page" : undefined}
                className="text-ink [.on-dark_&]:text-bone"
              >
                {item.name}
              </span>
            )}
            {/* The slash trails its item, so a trail that wraps never starts a line with one. */}
            {index !== last ? (
              <span aria-hidden="true" className="mx-2.5 font-light opacity-50 sm:mx-3">
                /
              </span>
            ) : null}
          </li>
        ))}
      </ol>
      <JsonLd data={breadcrumbJsonLd(items)} />
    </nav>
  );
}
