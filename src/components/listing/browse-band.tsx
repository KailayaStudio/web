import Link from "next/link";
import { SymbolIcon } from "@/components/icons/symbols";
import { IconArrowRight } from "@/components/icons/ui";
import { toSymbolIconName } from "@/components/layout/shop-nav";
import { getCollections, getIntentions } from "@/lib/catalog";

/**
 * A slim sand band below a listing that hands the shopper to the other two ways of
 * browsing: by collection and by intention. Each half lists its entries with their marks.
 */
export function BrowseBand() {
  const halves = [
    {
      id: "collections",
      title: "Shop by collection",
      line: "Each collection draws on one tradition and its symbols.",
      all: { label: "All collections", href: "/collections" },
      links: getCollections().map((collection) => ({
        name: collection.name,
        href: `/collections/${collection.slug}`,
        icon: toSymbolIconName(collection.icon),
      })),
    },
    {
      id: "intentions",
      title: "Shop by intention",
      line: "Begin with what you would like a piece to stand for.",
      all: { label: "All intentions", href: "/intentions" },
      links: getIntentions().map((intention) => ({
        name: intention.name,
        href: `/intentions/${intention.slug}`,
        icon: toSymbolIconName(intention.icon),
      })),
    },
  ];

  return (
    <section aria-label="More ways to browse" className="bg-sand">
      <div className="shell grid gap-y-8 py-9 md:grid-cols-2 md:gap-y-0 lg:py-11">
        {halves.map((half, index) => (
          <div key={half.id} className={index === 0 ? "md:pr-10 xl:pr-16" : "border-line md:border-l md:pl-10 xl:pl-16"}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h2 className="display-md">{half.title}</h2>
              <Link href={half.all.href} className="link-line">
                {half.all.label}
                <IconArrowRight className="size-3.5 self-center" />
              </Link>
            </div>
            <p className="body-sm mt-1 text-ink-soft">{half.line}</p>
            <ul role="list" className="mt-4 grid grid-cols-2 gap-x-4 sm:grid-cols-3 md:grid-cols-2 xl:grid-cols-3">
              {half.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="group flex min-h-11 items-center gap-2.5 py-1 text-[0.875rem]">
                    {link.icon ? (
                      <SymbolIcon name={link.icon} className="size-7 shrink-0 text-gold-600" />
                    ) : null}
                    <span className="group-hover:underline group-hover:underline-offset-[0.2em]">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
