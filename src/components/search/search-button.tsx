import { getSearchLinks } from "./search-data";
import { SearchOverlay } from "./search-overlay";

/**
 * The header's search control. A Server Component: it gathers the slim taxonomy links
 * (collections, intentions, symbols, product types) through the catalog layer and hands them
 * to the client overlay. Product data reaches the overlay through `useProducts()`.
 */
export function SearchButton({ className }: { className?: string }) {
  return <SearchOverlay links={getSearchLinks()} className={className} />;
}
