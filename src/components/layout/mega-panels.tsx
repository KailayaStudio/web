import Link from "next/link";
import { SymbolIcon } from "@/components/icons/symbols";
import { IconArrowRight } from "@/components/icons/ui";
import { Picture } from "@/components/ui/picture";
import { cx } from "@/lib/format";
import type { Collection } from "@/lib/types";
import type { MarkedNavLink, NavLink, ShopNav } from "./nav";
import type { MenuTile } from "./menu-tiles";

/**
 * The contents of the menus: the two desktop panels and the link lists inside the mobile
 * drawer. All server-rendered and passed into the client navigation as nodes, so the links
 * are in the HTML of every page and neither the catalog nor the symbol drawings ship as
 * client code.
 *
 * Boutique density: columns of links in the sans at reading size, and one or two small
 * photographs — no display type. No `useId` in here: the navigation renders these nodes
 * twice in the prerendered HTML (its Suspense fallback and the resolved tree), so any id
 * would be duplicated. Lists are named with `aria-label` instead.
 */

/** The small mark before a link: a catalogue number, or the symbol of an intention. */
function LinkMark({ link, size = "sm" }: { link: MarkedNavLink; size?: "sm" | "md" }) {
  if (link.number) {
    return (
      <span aria-hidden="true" className="eyebrow-sm figures w-5 shrink-0 text-gold-600">
        {link.number}
      </span>
    );
  }
  if (link.icon) {
    return (
      <SymbolIcon
        name={link.icon}
        className={cx("shrink-0 text-gold-600", size === "md" ? "size-6" : "size-[1.375rem]")}
      />
    );
  }
  return null;
}

function AllLink({ label, href, className }: NavLink & { className?: string }) {
  return (
    <Link href={href} className={cx("link-line", className)}>
      {label}
      <IconArrowRight className="size-3.5 self-center" />
    </Link>
  );
}

/** A photograph with its name under it, the way the store's category tiles are set. */
function Tile({ tile }: { tile: MenuTile }) {
  return (
    <Link href={tile.href} className="group block">
      <Picture
        image={tile.image}
        alt=""
        ratio="4/5"
        sizes="(min-width: 1472px) 216px, 15vw"
        imgClassName="transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.03]"
      />
      <span className="eyebrow-sm figures mt-3 block text-ink-soft">{tile.kicker}</span>
      <span className="title-sans mt-0.5 flex items-center gap-2">
        <span className="link-draw group-hover:bg-[length:100%_1px]">{tile.name}</span>
        <IconArrowRight className="size-3.5 shrink-0" />
      </span>
    </Link>
  );
}

function Tiles({ tiles, className }: { tiles: MenuTile[]; className?: string }) {
  if (tiles.length === 0) return null;
  return (
    <div className={cx("grid grid-cols-2 gap-x-4", className)}>
      {tiles.slice(0, 2).map((tile) => (
        <Tile key={tile.href} tile={tile} />
      ))}
    </div>
  );
}

/* ------------------------------ desktop: Shop ------------------------------ */

function MenuColumn({ title, links, all }: { title: string; links: MarkedNavLink[]; all: NavLink }) {
  return (
    <div>
      <p aria-hidden="true" className="eyebrow-sm text-ink-soft">
        {title}
      </p>
      <ul aria-label={title} className="mt-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group flex w-fit items-center gap-2.5 py-[0.3125rem] text-[0.9375rem] leading-snug"
            >
              <LinkMark link={link} />
              <span className="link-draw group-hover:bg-[length:100%_1px]">{link.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <AllLink {...all} className="mt-4" />
    </div>
  );
}

export function ShopPanel({ nav, tiles }: { nav: ShopNav; tiles: MenuTile[] }) {
  return (
    <div className="shell grid grid-cols-12 gap-x-8 pt-8 pb-9">
      <div className="col-span-2">
        <MenuColumn title="By product" links={nav.categories} all={{ label: "All pieces", href: "/shop" }} />
      </div>
      <div className="col-span-3">
        <MenuColumn
          title="By intention"
          links={nav.intentions}
          all={{ label: "All intentions", href: "/intentions" }}
        />
      </div>
      <div className="col-span-3">
        <MenuColumn
          title="By collection"
          links={nav.collections.map(({ label, href, number }) => ({ label, href, number }))}
          all={{ label: "All collections", href: "/collections" }}
        />
      </div>
      <Tiles tiles={tiles} className="col-span-4" />
    </div>
  );
}

/* --------------------------- desktop: Collections --------------------------- */

export function CollectionsPanel({ collections, tiles }: { collections: Collection[]; tiles: MenuTile[] }) {
  return (
    <div className="shell grid grid-cols-12 gap-x-8 pt-8 pb-9">
      <div className="col-span-8">
        <div className="flex items-baseline justify-between gap-8">
          <p aria-hidden="true" className="eyebrow-sm text-ink-soft">
            The six collections
          </p>
          <AllLink label="View all collections" href="/collections" />
        </div>

        <ul aria-label="The six collections" className="mt-4 grid grid-cols-3 gap-x-8 border-t border-line">
          {collections.map((collection) => (
            <li key={collection.slug} className="border-b border-line">
              <Link href={`/collections/${collection.slug}`} className="group flex items-start gap-3.5 py-4">
                <SymbolIcon name={collection.icon} className="size-9 shrink-0 text-gold-600" />
                <span className="min-w-0">
                  <span className="eyebrow-sm figures block text-gold-600">
                    <span className="sr-only">Collection </span>
                    {collection.number}
                  </span>
                  <span className="title-sans mt-0.5 block">
                    <span className="link-draw group-hover:bg-[length:100%_1px]">{collection.name}</span>
                  </span>
                  <span className="body-sm mt-0.5 block text-ink-soft">{collection.values.join(" · ")}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Tiles tiles={tiles} className="col-span-4" />
    </div>
  );
}

/* ------------------------------ mobile drawer ------------------------------ */

/** The links inside one accordion of the mobile drawer. */
export function DrawerLinks({ links, all }: { links: MarkedNavLink[]; all: NavLink }) {
  return (
    <>
      <ul className="pb-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="flex min-h-11 items-center gap-3 text-[0.9375rem] leading-snug">
              <LinkMark link={link} size="md" />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <AllLink {...all} className="mt-2 mb-5" />
    </>
  );
}
