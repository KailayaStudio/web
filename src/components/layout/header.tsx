import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { CartButton } from "@/components/cart/cart-button";
import { SearchButton } from "@/components/search/search-button";
import { getCollections } from "@/lib/catalog";
import { site } from "@/lib/site";
import { DesktopNav } from "./desktop-nav";
import { CollectionsPanel, DrawerLinks, ShopPanel } from "./mega-panels";
import { getMenuTiles } from "./menu-tiles";
import { MobileNav, type MobileNavGroup } from "./mobile-nav";
import { getShopNav } from "./shop-nav";

/**
 * The full stacked logo: emblem above the wordmark, centred like a boutique store's masthead.
 * The emblem's mountain and lotus linework closes up below about 48px of height, so the logo is
 * 54px tall on phones (emblem ≈42px) and 72px from `lg` (emblem ≈56px); `--header-h` in
 * globals.css (4.5rem / 6.25rem) leaves room for it. Every sticky offset reads that variable.
 */
function HomeLink() {
  return (
    <Link href="/" aria-label={`${site.name} — home`} className="flex items-center text-ink">
      <Logo variant="stacked" decorative className="h-[3.375rem] w-auto lg:h-[4.5rem]" />
    </Link>
  );
}

/**
 * The sticky header: solid bone, one hairline, no blur and no shadow.
 *
 * Three zones on a `1fr auto 1fr` grid so the logo stays on the true centre line whatever
 * sits either side of it. From `xl` the left zone is the full navigation; below that it is
 * the menu button and its drawer. (Five tracked labels and a centred logo need about 1250px;
 * at 1024 they would crowd the wordmark, so tablets in landscape get the drawer too.)
 *
 * The stacked logo is narrow (≈72px wide on phones), so it sits dead centre even on a 360px phone.
 */
export function Header() {
  const nav = getShopNav();
  const collections = getCollections();
  const tiles = getMenuTiles();

  const drawerGroups: MobileNavGroup[] = [
    {
      id: "product",
      title: "Shop by product",
      content: <DrawerLinks links={nav.categories} all={{ label: "All pieces", href: "/shop" }} />,
    },
    {
      id: "intention",
      title: "Shop by intention",
      content: <DrawerLinks links={nav.intentions} all={{ label: "All intentions", href: "/intentions" }} />,
    },
    {
      id: "collection",
      title: "Shop by collection",
      content: (
        <DrawerLinks
          links={nav.collections.map(({ label, href, number }) => ({ label, href, number }))}
          all={{ label: "All collections", href: "/collections" }}
        />
      ),
    },
  ];

  return (
    // Exactly `--header-h` tall, hairline included, so pages can offset sticky elements by the variable.
    <header className="sticky top-0 z-40 h-(--header-h) border-b border-line bg-bone">
      <div className="shell grid h-full grid-cols-[1fr_auto_1fr] items-center gap-x-2 sm:gap-x-4">
        <div className="flex h-full items-center">
          <MobileNav groups={drawerGroups} logo={<HomeLink />} className="xl:hidden" />
          <DesktopNav
            className="hidden xl:block"
            shopPanel={<ShopPanel nav={nav} tiles={tiles.shop} />}
            collectionsPanel={<CollectionsPanel collections={collections} tiles={tiles.collections} />}
          />
        </div>

        <HomeLink />

        <div className="-mr-3 flex items-center justify-end gap-x-1">
          <SearchButton />
          <CartButton />
        </div>
      </div>
    </header>
  );
}
