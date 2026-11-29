import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowRight } from "@/components/icons/ui";

// No canonical here on purpose: a missing page has no address of its own to declare.
export const metadata: Metadata = {
  title: "Page not found",
  description: "This page could not be found. Continue to the shop, the six collections or the journal.",
  robots: { index: false, follow: false },
};

const ways = [
  { label: "Shop", title: "All pieces", href: "/shop" },
  { label: "Collections", title: "The six collections", href: "/collections" },
  { label: "Journal", title: "The stories behind the symbols", href: "/journal" },
];

export default function NotFound() {
  return (
    <div className="shell section-y">
      <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="eyebrow figures text-gold-600">404</p>
          <h1 className="display-xl mt-6 max-w-[13ch]">This page has wandered off.</h1>
          <p className="prose-serif mt-8 max-w-[36ch] text-ink-soft">
            The address may be out of date, or the piece may have left the collection — the rest of the
            house is still here.
          </p>
        </div>

        <nav aria-label="Where to go from here" className="lg:col-span-4 lg:col-start-9">
          <ul className="border-t border-line-strong">
            {ways.map((way) => (
              <li key={way.href} className="border-b border-line">
                <Link href={way.href} className="group flex items-center justify-between gap-6 py-6">
                  <span>
                    <span className="eyebrow-sm block text-ink-soft">{way.label}</span>
                    <span className="display-sm mt-2 block">
                      <span className="link-draw group-hover:bg-[length:100%_1px]">{way.title}</span>
                    </span>
                  </span>
                  <IconArrowRight className="shrink-0 text-ink-soft transition-transform duration-500 ease-soft group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
