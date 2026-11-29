/**
 * Navigation constants for the site chrome (header, mobile drawer, footer).
 *
 * This module is imported by client components, so it must stay free of catalog
 * imports — the catalog-derived menus are built on the server in `shop-nav.ts`
 * and handed down as plain objects.
 */

export interface NavLink {
  label: string;
  href: string;
}

/** The three shop axes as plain text links — no marks, so the three columns read alike. */
export interface ShopNav {
  categories: NavLink[];
  intentions: NavLink[];
  collections: NavLink[];
}

/** The glossary for the Symbols menu: one group per tradition, each linking to its symbols. */
export interface SymbolsNavGroup extends NavLink {
  links: NavLink[];
}

export type SectionId = "shop" | "collections" | "symbols" | "journal" | "about";

/** Top-level sections that are plain links (Shop, Collections and Symbols open menus instead). */
export const sectionLinks: Array<NavLink & { id: SectionId }> = [
  { id: "journal", label: "Journal", href: "/journal" },
  { id: "about", label: "Our Story", href: "/about" },
];

export const discoverLinks: NavLink[] = [
  { label: "Shop by intention", href: "/intentions" },
  { label: "Symbols", href: "/symbols" },
  { label: "Journal", href: "/journal" },
  { label: "Our story", href: "/about" },
];

export const helpLinks: NavLink[] = [
  { label: "Shipping & returns", href: "/shipping-returns" },
  { label: "Care guide", href: "/care" },
  { label: "Size guide", href: "/size-guide" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

/**
 * Which top-level section a pathname belongs to, for the active underline.
 * Product and intention pages count as "shop" — that is where the menu files them.
 */
export function sectionForPath(pathname: string | null): SectionId | null {
  if (!pathname) return null;
  switch (pathname.split("/")[1]) {
    case "shop":
    case "products":
    case "intentions":
      return "shop";
    case "collections":
      return "collections";
    case "symbols":
      return "symbols";
    case "journal":
      return "journal";
    case "about":
      return "about";
    default:
      return null;
  }
}
