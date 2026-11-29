import Link from "next/link";
import { SymbolIcon, type SymbolIconName, symbolIcons } from "@/components/icons/symbols";
import { NativeTerm } from "@/components/ui/native-term";
import type { SymbolEntry } from "@/lib/types";
import { HomeHeading } from "./home-heading";

const isIconName = (name: string): name is SymbolIconName => name in symbolIcons;

/**
 * "A language of symbols": a compact row of the glossary's marks, each with its English
 * name and (where it has one) its romanised name, linking to the entry.
 */
export function SymbolRow({
  id,
  title,
  subtitle,
  action,
  symbols,
}: {
  id: string;
  title: string;
  subtitle?: string;
  action: { label: string; href: string };
  symbols: SymbolEntry[];
}) {
  return (
    <section aria-labelledby={id} className="section-y">
      <div className="shell">
        <HomeHeading id={id} title={title} subtitle={subtitle} action={action} className="mb-6 lg:mb-8" />
        <ul role="list" className="grid grid-cols-4 gap-x-2 gap-y-5 sm:gap-x-4 lg:grid-cols-8 lg:gap-x-0 lg:border-y lg:border-line">
          {symbols.map((symbol) => (
            <li key={symbol.slug} className="lg:border-l lg:border-line lg:first:border-l-0">
              <Link
                href={`/symbols/${symbol.slug}`}
                className="group flex h-full flex-col items-center px-1 py-2 text-center lg:py-6"
              >
                {isIconName(symbol.icon) ? (
                  <SymbolIcon
                    name={symbol.icon}
                    className="size-12 text-gold-600 transition-colors duration-300 ease-soft group-hover:text-forest-700 lg:size-14"
                  />
                ) : null}
                <span className="title-sans mt-2 text-[0.875rem] decoration-1 underline-offset-[0.2em] group-hover:underline lg:mt-3">
                  {symbol.name}
                </span>
                {symbol.nativeName ? (
                  <span className="body-sm mt-0.5 text-ink-soft max-sm:hidden">
                    <NativeTerm native={symbol.nativeName} />
                  </span>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
