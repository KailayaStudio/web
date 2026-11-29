import { symbolIcons, type SymbolIconName } from "@/components/icons/symbols";

/** Catalog `icon` fields are plain strings; only names the icon set actually has are drawn. */
export function asIconName(name: string | undefined): SymbolIconName | undefined {
  return name !== undefined && Object.hasOwn(symbolIcons, name) ? (name as SymbolIconName) : undefined;
}
