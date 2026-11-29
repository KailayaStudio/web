import Link from "next/link";
import { useId } from "react";
import { SymbolIcon, symbolIconNames, type SymbolIconName } from "@/components/icons/symbols";
import { getCollections } from "@/lib/catalog";
import { cx } from "@/lib/format";

function toIconName(icon: string): SymbolIconName | null {
  return (symbolIconNames as string[]).includes(icon) ? (icon as SymbolIconName) : null;
}

/**
 * The six collections as a numbered index, each with its mark — the way back
 * into the catalogue from an empty bag.
 *
 * A server component: the bag page renders it and hands it to the client view
 * as a slot, so neither the catalog nor the icon set travels to the browser
 * for it.
 */
export function BagCollections({ className }: { className?: string }) {
  const titleId = useId();
  const collections = getCollections();

  return (
    <nav aria-labelledby={titleId} className={className}>
      <h2 id={titleId} className="eyebrow text-ink-soft">
        The collections
      </h2>
      <ul role="list" className="mt-5 border-t border-line">
        {collections.map((collection) => {
          const icon = toIconName(collection.icon);
          return (
            <li key={collection.slug} className="border-b border-line">
              <Link
                href={`/collections/${collection.slug}`}
                className={cx(
                  "group grid items-center gap-x-3 py-4 sm:gap-x-5 sm:py-5",
                  "grid-cols-[2rem_minmax(0,1fr)_auto] sm:grid-cols-[3rem_minmax(0,1fr)_auto]",
                )}
              >
                <span className="eyebrow-sm figures text-ink-soft">{collection.number}</span>
                <span className="min-w-0">
                  <span className="title-serif link-draw group-hover:[background-size:100%_1px]">
                    {collection.name}
                  </span>
                  <span className="body-sm mt-0.5 block text-ink-soft">{collection.tagline}</span>
                </span>
                {icon !== null ? <SymbolIcon name={icon} className="size-8 shrink-0 text-gold-600 sm:size-9" /> : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
