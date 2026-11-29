import Link from "next/link";
import { Logo, Wordmark } from "@/components/brand/logo";
import { CartButton } from "@/components/cart/cart-button";
import { SearchButton } from "@/components/search/search-button";
import { getCollections } from "@/lib/catalog";
import { site } from "@/lib/site";
import { DesktopNav } from "./desktop-nav";
import { HeaderScrollState } from "./header-scroll";
import { CollectionsPanel, DrawerLinks, ShopPanel, SymbolsPanel } from "./mega-panels";
import { getMenuTiles } from "./menu-tiles";
import { MobileNav, type MobileNavGroup } from "./mobile-nav";
import { getShopNav, getSymbolsNav } from "./shop-nav";

const WORDMARK_SIZE = "h-[0.9375rem] w-auto min-[24rem]:h-[1.0625rem] xl:h-[1.1875rem]";

/**
 * The header's home link has two logos in the same spot. At the top of the page: the full
 * stacked logo, large (68px tall on phones, 96px from `lg` — the emblem's mountain and lotus
 * linework needs at least ~48px to stay crisp). Once the page is scrolled: the wordmark alone,
 * in the compact header. The swap is CSS (`.header-logo-*` in globals.css), driven by
 * HeaderScrollState; both are decorative and the link carries the name.
 */
function HomeLink() {
  return (
    <Link href="/" aria-label={`${site.name} — home`} className="relative flex h-11 items-center justify-center text-ink">
      <Wordmark decorative className={`header-logo-compact ${WORDMARK_SIZE}`} />
      {/* The full logo floats over the link's centre and takes no room in the row, so it can be
          taller than the compact header without pushing the navigation off-centre. Lifted a
          few pixels: the star's fine rays read lighter than the wordmark, so a mathematically
          centred lockup looks low. */}
      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[calc(50%+3px)] lg:-translate-y-[calc(50%+5px)]">
        <Logo variant="stacked" decorative className="header-logo-full block h-[4.25rem] w-auto lg:h-[6rem]" />
      </span>
    </Link>
  );
}

/** The wordmark on its own, for the menu drawer's compact top bar. */
function CompactHomeLink() {
  return (
    <Link href="/" aria-label={`${site.name} — home`} className="flex h-11 items-center text-ink">
      <Wordmark decorative className={WORDMARK_SIZE} />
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
  const symbolsNav = getSymbolsNav();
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
          links={nav.collections}
          all={{ label: "All collections", href: "/collections" }}
        />
      ),
    },
    {
      id: "symbols",
      title: "Symbols",
      content: (
        <DrawerLinks
          links={symbolsNav.flatMap((group) => group.links)}
          all={{ label: "The full glossary", href: "/symbols" }}
        />
      ),
    },
  ];

  return (
    // Exactly `--header-h` tall, hairline included, so pages can offset sticky elements by the
    // variable; `.site-header` animates it between the tall and the compact state.
    <header className="site-header sticky top-0 z-40 border-b border-line bg-bone">
      <HeaderScrollState />
      <div className="shell grid h-full grid-cols-[1fr_auto_1fr] items-center gap-x-2 sm:gap-x-4">
        <div className="flex h-full items-center">
          <MobileNav groups={drawerGroups} logo={<CompactHomeLink />} className="xl:hidden" />
          <DesktopNav
            className="hidden xl:block"
            shopPanel={<ShopPanel nav={nav} tiles={tiles.shop} />}
            collectionsPanel={<CollectionsPanel collections={collections} tiles={tiles.collections} />}
            symbolsPanel={<SymbolsPanel groups={symbolsNav} tiles={tiles.symbols} />}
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
