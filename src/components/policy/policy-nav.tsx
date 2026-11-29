import Link from "next/link";
import { helpLinks, legalLinks, type NavLink } from "@/components/layout/nav";
import { cx } from "@/lib/format";
import { site } from "@/lib/site";
import { RailScroller } from "./rail-scroller";

export interface InPageLink {
  /** The id of the section on this page. */
  id: string;
  label: string;
}

const groups: Array<{ title: string; links: NavLink[] }> = [
  { title: "Help", links: helpLinks },
  { title: "Legal", links: legalLinks },
];

/**
 * The side navigation of the help and legal pages (desktop): every page in the group, the
 * current one marked with a forest rule, and the current page's sections beneath it.
 * Rendered on the server with the current path passed in — no pathname hook, so it is
 * complete in the static HTML.
 */
export function PolicySideNav({ current, sections = [] }: { current: string; sections?: InPageLink[] }) {
  return (
    <nav aria-label="Help and legal pages" className="text-[0.875rem]">
      {groups.map((group, index) => (
        <div key={group.title} className={cx(index > 0 && "mt-7")}>
          <p className="eyebrow-sm mb-2 text-ink-soft">{group.title}</p>
          <ul className="border-l border-line">
            {group.links.map((link) => {
              const active = link.href === current;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cx(
                      "-ml-px flex min-h-9 items-center border-l-2 pl-4 transition-colors duration-300 ease-soft pointer-coarse:min-h-11",
                      active
                        ? "border-forest-900 font-semibold text-ink"
                        : "border-transparent text-ink-soft hover:border-line-strong hover:text-ink",
                    )}
                  >
                    {link.label}
                  </Link>
                  {active && sections.length > 0 ? (
                    <ul aria-label="On this page" className="mb-2 pl-4">
                      {sections.map((section) => (
                        <li key={section.id}>
                          <a
                            href={`#${section.id}`}
                            className="flex min-h-8 items-center gap-2.5 pl-3 text-[0.8125rem] text-ink-soft transition-colors duration-300 ease-soft hover:text-ink pointer-coarse:min-h-11"
                          >
                            <span aria-hidden="true" className="h-px w-2.5 shrink-0 bg-line-strong" />
                            {section.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>
      ))}

      {site.contact.email ? (
        <div className="mt-8 border-t border-line pt-5">
          <p className="eyebrow-sm text-ink-soft">Write to us</p>
          <a
            href={`mailto:${site.contact.email}`}
            className="link-text mt-1.5 inline-flex min-h-9 items-center font-semibold text-ink pointer-coarse:min-h-11"
          >
            {site.contact.email}
          </a>
        </div>
      ) : null}
    </nav>
  );
}

/**
 * Below `lg`: the same pages as a row of square chips that scrolls sideways, the current
 * page filled in forest and scrolled into view.
 */
export function PolicyChipNav({ current, className }: { current: string; className?: string }) {
  const links = [...helpLinks, ...legalLinks];
  return (
    <nav aria-label="Help and legal pages" className={className}>
      <RailScroller>
        <ul className="no-scrollbar -mx-(--shell-pad) -my-1 flex snap-x scroll-px-(--shell-pad) gap-2 overflow-x-auto px-(--shell-pad) py-1">
          {links.map((link) => {
            const active = link.href === current;
            return (
              <li key={link.href} className="shrink-0 snap-start">
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "inline-flex min-h-11 items-center border px-4 text-[0.8125rem] font-semibold whitespace-nowrap transition-colors duration-300 ease-soft",
                    active
                      ? "border-forest-900 bg-forest-900 text-bone"
                      : "border-line-strong bg-bone text-ink hover:border-ink",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </RailScroller>
    </nav>
  );
}

/**
 * The current page's sections as a sideways row of text links (below `lg`, where there is
 * no side navigation to carry them).
 */
export function InPageChips({ sections, className }: { sections: InPageLink[]; className?: string }) {
  if (sections.length === 0) return null;
  return (
    <nav aria-label="On this page" className={className}>
      <ul className="no-scrollbar -mx-(--shell-pad) flex snap-x scroll-px-(--shell-pad) overflow-x-auto border-b border-line px-(--shell-pad)">
        {sections.map((section) => (
          <li key={section.id} className="shrink-0 snap-start first:[&>a]:pl-0">
            <a
              href={`#${section.id}`}
              className="eyebrow-sm inline-flex min-h-11 items-center px-3 whitespace-nowrap text-ink-soft hover:text-ink"
            >
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
