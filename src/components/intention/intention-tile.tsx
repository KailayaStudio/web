import Link from "next/link";

import { SymbolIcon } from "@/components/icons/symbols";
import { Picture } from "@/components/ui/picture";
import { getProductsByIntention } from "@/lib/catalog";
import { cx } from "@/lib/format";
import type { Intention } from "@/lib/types";
import { intentionIcon, intentionImage, pieceCountLabel } from "./intention-data";

export interface IntentionTileProps {
  intention: Intention;
  /** `lg`: the index grid — the tagline leads. `sm`: the rail of other intentions — the name only. */
  size?: "lg" | "sm";
  sizes: string;
  /** Load eagerly: tiles in the first screen. */
  eager?: boolean;
  /** Heading level of the intention's name inside the tile. */
  headingLevel?: "h2" | "h3";
  className?: string;
}

/** The scrim keeps light type legible on any photograph; only the lower part of the image is darkened. */
const SCRIM =
  "pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-forest-950/85 via-forest-950/35 to-transparent";

/**
 * One intention as a photograph with its words set on it: the mark, the wish ("For safe
 * passage and a guarded heart."), then the name and how many pieces carry it. The whole
 * tile is one link. Until a photograph exists the tile sits on forest instead of sand, so
 * the light type always has a dark ground.
 */
export function IntentionTile({
  intention,
  size = "lg",
  sizes,
  eager = false,
  headingLevel: Heading = "h2",
  className,
}: IntentionTileProps) {
  const { image, exists } = intentionImage(intention);
  const count = pieceCountLabel(getProductsByIntention(intention.slug).length);
  const large = size === "lg";

  return (
    <Link
      href={`/intentions/${intention.slug}`}
      className={cx(
        "group relative block overflow-hidden bg-forest-800 text-bone focus-visible:outline-hidden",
        className,
      )}
    >
      <Picture
        image={image}
        alt=""
        sizes={sizes}
        loading={eager ? "eager" : undefined}
        className={cx(
          !exists && "bg-forest-800",
          "transition-[scale] duration-[1200ms] ease-soft group-hover:scale-[1.03]",
        )}
      />
      <span aria-hidden="true" className={cx(SCRIM, large ? "h-3/4" : "h-2/3")} />
      {/* Focus ring drawn inside the photograph (tiles sit edge to edge): a light frame with a
          dark line within it, legible on any image. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 hidden border-2 border-bone outline-2 -outline-offset-4 outline-forest-900 group-focus-visible:block"
      />

      {large ? (
        // The wish leads visually; in reading order the name still comes first.
        <span className="absolute inset-x-0 bottom-0 flex flex-col p-3.5 pb-4 sm:p-5 lg:p-6">
          <SymbolIcon name={intentionIcon(intention)} className="order-1 mb-2.5 size-7 shrink-0 text-gold-200 sm:mb-3 sm:size-9" />
          <span className="order-3 mt-2.5 flex flex-col sm:mt-3 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-2">
            <Heading className="eyebrow max-sm:eyebrow-sm text-bone">{intention.name}</Heading>
            {/* The dot travels with the count, so a label that wraps never ends on it. */}
            <span className="eyebrow-sm sm:eyebrow figures mt-0.5 font-normal whitespace-nowrap text-bone/85 sm:mt-0">
              <span aria-hidden="true" className="mr-2 hidden text-gold-300 sm:inline">
                ·
              </span>
              {count}
            </span>
          </span>
          <span className="order-2 font-display text-[1.0625rem] leading-[1.22] italic sm:display-sm lg:display-md">
            {intention.tagline}
          </span>
        </span>
      ) : (
        <span className="absolute inset-x-0 bottom-0 flex flex-col p-3 sm:p-4">
          <SymbolIcon name={intentionIcon(intention)} className="mb-2 size-7 shrink-0 text-gold-200" />
          <Heading className="title-serif text-bone">{intention.name}</Heading>
          <span className="eyebrow-sm figures mt-1 text-bone/85">{count}</span>
        </span>
      )}
    </Link>
  );
}
