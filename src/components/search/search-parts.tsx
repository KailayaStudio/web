import Link from "next/link";
import { cx } from "@/lib/format";
import { LINK_GROUPS, linksOfKind, type SearchLink } from "./search-logic";

/**
 * Presentational pieces shared by the search overlay and the /search page: the text links
 * that point into the catalogue's four threads (collection, intention, symbol, product type).
 *
 * No directive and no data imports — these render wherever they are imported, and take an
 * optional `onNavigate` so the overlay can close itself when a link is followed.
 */

type OnNavigate = () => void;

/**
 * A taxonomy page as one line of text in the sans. A collection carries its catalogue number
 * before the name; a symbol carries its own name, romanised and in italics, after it.
 */
export function SearchTextLink({
  link,
  onNavigate,
  size = "md",
}: {
  link: SearchLink;
  onNavigate?: OnNavigate;
  size?: "md" | "lg";
}) {
  return (
    <Link
      href={link.href}
      onNavigate={onNavigate}
      className="group inline-flex min-h-11 items-center gap-x-3 py-1"
    >
      {link.number ? (
        <span aria-hidden="true" className="eyebrow-sm figures w-5 shrink-0 text-gold-600">
          {link.number}
        </span>
      ) : null}
      <span
        className={cx(
          "leading-tight text-ink",
          size === "lg" ? "text-[1rem]" : "text-[0.9375rem]",
          // A hairline that draws in under the name while the whole row is hovered.
          "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat pb-0.5",
          "transition-[background-size] duration-500 ease-soft group-hover:bg-[length:100%_1px]",
        )}
      >
        {link.name}
      </span>
      {link.romanized ? (
        <i className="shrink-0 leading-tight whitespace-nowrap text-ink-soft">
          {link.romanized}
        </i>
      ) : null}
    </Link>
  );
}

/** A small tracked heading over a column of links. */
export function SearchColumn({
  heading,
  links,
  onNavigate,
  size,
  as: Heading = "h2",
  footer,
  className,
}: {
  heading: string;
  links: SearchLink[];
  onNavigate?: OnNavigate;
  size?: "md" | "lg";
  /** Heading level: `h2` directly under a page or dialog title, `h3` inside a titled section. */
  as?: "h2" | "h3";
  /** A closing link under the list, e.g. to the whole glossary. */
  footer?: { label: string; href: string };
  className?: string;
}) {
  if (links.length === 0) return null;
  return (
    <section className={className}>
      <Heading className="eyebrow-sm border-b border-line pb-3 text-ink-soft">{heading}</Heading>
      <ul className="mt-1.5">
        {links.map((link) => (
          <li key={link.href}>
            <SearchTextLink link={link} onNavigate={onNavigate} size={size} />
          </li>
        ))}
      </ul>
      {footer ? (
        <p className="mt-4">
          <Link href={footer.href} onNavigate={onNavigate} className="link-line text-ink-soft">
            {footer.label}
          </Link>
        </p>
      ) : null}
    </section>
  );
}

/**
 * What is offered before anything is typed, or when a search finds nothing.
 * `brief` is the overlay's pair of columns; `full` is the page's index of all four threads.
 */
export function SearchSuggestions({
  links,
  variant,
  onNavigate,
  as,
  className,
}: {
  links: SearchLink[];
  variant: "brief" | "full";
  onNavigate?: OnNavigate;
  as?: "h2" | "h3";
  className?: string;
}) {
  const intentions = linksOfKind(links, "intention");
  const symbols = linksOfKind(links, "symbol").filter((link) => link.featured);

  if (variant === "brief") {
    return (
      <div className={cx("grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-12", className)}>
        <SearchColumn
          heading="Shop by intention"
          links={intentions}
          onNavigate={onNavigate}
          size="lg"
          as={as}
          className="lg:col-span-4"
        />
        <SearchColumn
          heading="Symbols"
          links={symbols}
          onNavigate={onNavigate}
          size="lg"
          as={as}
          footer={{ label: "The symbol glossary", href: "/symbols" }}
          className="lg:col-span-4"
        />
      </div>
    );
  }

  return (
    <div className={cx("grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4", className)}>
      <SearchColumn
        heading="Shop by intention"
        links={intentions}
        onNavigate={onNavigate}
        as={as}
        footer={{ label: "All intentions", href: "/intentions" }}
      />
      <SearchColumn
        heading="Symbols"
        links={symbols}
        onNavigate={onNavigate}
        as={as}
        footer={{ label: "The symbol glossary", href: "/symbols" }}
      />
      <SearchColumn
        heading="Collections"
        links={linksOfKind(links, "collection")}
        onNavigate={onNavigate}
        as={as}
        footer={{ label: "The six collections", href: "/collections" }}
      />
      <SearchColumn
        heading="Shop by product"
        links={linksOfKind(links, "category")}
        onNavigate={onNavigate}
        as={as}
        footer={{ label: "All pieces", href: "/shop" }}
      />
    </div>
  );
}

/**
 * Taxonomy pages that match the query, grouped under small headings.
 * `limit` caps each group (the overlay is short; the page shows everything).
 */
export function SearchLinkGroups({
  links,
  onNavigate,
  limit = Infinity,
  layout,
  as,
  className,
}: {
  links: SearchLink[];
  onNavigate?: OnNavigate;
  limit?: number;
  as?: "h2" | "h3";
  /** `stack` — one group under another; `row` — groups side by side where there is room. */
  layout: "stack" | "row";
  className?: string;
}) {
  const groups = LINK_GROUPS.map((group) => ({
    ...group,
    links: linksOfKind(links, group.kind).slice(0, limit),
  })).filter((group) => group.links.length > 0);

  if (groups.length === 0) return null;

  return (
    <div
      className={cx(
        layout === "stack"
          ? "grid content-start gap-x-10 gap-y-8 self-start sm:grid-cols-2 lg:grid-cols-1"
          : "grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 xl:grid-cols-3",
        className,
      )}
    >
      {groups.map((group) => (
        <SearchColumn
          key={group.kind}
          heading={group.heading}
          links={group.links}
          onNavigate={onNavigate}
          as={as}
        />
      ))}
    </div>
  );
}
