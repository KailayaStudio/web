import type { ReactNode } from "react";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/breadcrumbs";
import { RichText } from "@/components/ui/rich-text";
import { pieceCount } from "./listing-logic";

/**
 * The compact head of a listing: breadcrumbs, the title, one line of description with the
 * count, and a row of ways onward beneath (category chips, or sibling links). Kept short on
 * purpose — the first row of products has to sit in the first screen.
 */
export function ListingHeader({
  crumbs,
  title,
  description,
  count,
  children,
}: {
  crumbs: BreadcrumbItem[];
  title: string;
  /** One line; may carry the house inline markup (links, italics). */
  description: string;
  count: number;
  children?: ReactNode;
}) {
  return (
    <div className="shell pt-3 pb-4 lg:pt-4">
      <Breadcrumbs items={crumbs} />
      <h1 className="display-xl mt-0.5">{title}</h1>
      <p className="mt-1.5 text-ink-soft">
        <RichText text={description} />
        <span className="figures whitespace-nowrap">
          <span aria-hidden="true" className="mx-2 text-ink-mute">
            ·
          </span>
          {pieceCount(count)}
        </span>
      </p>
      {children ? <div className="mt-4">{children}</div> : null}
    </div>
  );
}
