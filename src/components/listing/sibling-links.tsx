import Link from "next/link";
import { cx } from "@/lib/format";

/**
 * The row of text links across the product types on a category page: All pieces, then each
 * type, the current one marked. A scroll rail on a phone.
 */
export function SiblingLinks({
  links,
  current,
}: {
  links: Array<{ name: string; href: string }>;
  /** The href of the page being shown. */
  current: string;
}) {
  return (
    <nav aria-label="Product types">
      <ul
        role="list"
        className="no-scrollbar -mx-(--shell-pad) flex gap-x-1 overflow-x-auto px-(--shell-pad) lg:mx-0 lg:flex-wrap lg:px-0"
      >
        {links.map((link) => {
          const isCurrent = link.href === current;
          return (
            <li key={link.href} className="shrink-0">
              <Link
                href={link.href}
                aria-current={isCurrent ? "page" : undefined}
                className={cx(
                  "eyebrow flex h-11 items-center border px-3.5 transition-colors duration-300 ease-soft",
                  isCurrent
                    ? "border-forest-900 bg-forest-900 text-bone"
                    : "border-line bg-paper text-ink hover:border-ink/40",
                )}
              >
                {link.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
