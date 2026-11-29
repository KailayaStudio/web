import Link from "next/link";
import { IconArrowRight, IconChevronDown } from "@/components/icons/ui";
import { Picture } from "@/components/ui/picture";
import { Price } from "@/components/product/price";
import { cx } from "@/lib/format";
import type { ProductImage, ProductSummary } from "@/lib/types";

/* ------------------------------------------------------------------ *
 * Photo tiles that jump to a section of the page
 * ------------------------------------------------------------------ */

export interface JumpTile {
  /** In-page anchor, e.g. "#jade". */
  href: string;
  label: string;
  /** Optional small line under the label. */
  note?: string;
  image?: ProductImage;
}

/**
 * A row of photographs, each labelled on the image and linking to a section below — the
 * category-tile row of a boutique store, put to work as the page's own contents. On phones
 * it becomes a sideways rail. It sits in the first screen, so its photographs load eagerly. Without a photograph a tile is a forest panel, so the row
 * still reads as intended before every file has arrived.
 */
export function JumpTiles({
  tiles,
  label,
  className,
}: {
  tiles: JumpTile[];
  /** Accessible name of the navigation. */
  label: string;
  className?: string;
}) {
  return (
    <nav aria-label={label} className={className}>
      <ul
        className="no-scrollbar -mx-(--shell-pad) -my-1 flex snap-x scroll-px-(--shell-pad) gap-2 overflow-x-auto px-(--shell-pad) py-1 lg:mx-0 lg:grid lg:gap-3 lg:overflow-visible lg:px-0"
        style={{ gridTemplateColumns: `repeat(${tiles.length}, minmax(0, 1fr))` }}
      >
        {tiles.map((tile) => (
          <li key={tile.href} className="w-[36%] shrink-0 snap-start sm:w-[22%] lg:w-auto">
            <a href={tile.href} className="group relative block overflow-hidden bg-forest-800">
              {tile.image ? (
                <Picture
                  image={tile.image}
                  alt=""
                  ratio="4/5"
                  sizes="(min-width: 1024px) 12vw, (min-width: 640px) 22vw, 36vw"
                  loading="eager"
                  className="bg-forest-800 transition-[scale] duration-[1200ms] ease-soft group-hover:scale-[1.03]"
                />
              ) : (
                <div className="aspect-[4/5]" />
              )}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-forest-950/85 via-forest-950/35 to-transparent"
              />
              <span className="absolute inset-x-0 bottom-0 flex flex-col p-2.5 text-bone sm:p-3">
                <span className="text-[0.8125rem] leading-tight font-bold tracking-[0.06em] uppercase">
                  {tile.label}
                </span>
                {tile.note ? (
                  <span className="mt-0.5 text-[0.75rem] leading-snug text-bone/80">{tile.note}</span>
                ) : null}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ------------------------------------------------------------------ *
 * Split cards that jump to a section: photograph | label, line, link
 * ------------------------------------------------------------------ */

/**
 * A row of compact cards, each a small photograph beside a label, one line and a link to a
 * section below. Denser than photo tiles, for pages with only a few sections.
 */
export function JumpCards({
  cards,
  label,
  cta,
  className,
}: {
  cards: JumpTile[];
  label: string;
  /** The small link line on every card, e.g. "Find your size". */
  cta: string;
  className?: string;
}) {
  return (
    <nav aria-label={label} className={className}>
      <ul className="grid grid-cols-3 gap-2 sm:gap-3">
        {cards.map((card) => (
          <li key={card.href} className="min-w-0">
            <a
              href={card.href}
              className="group flex h-full flex-col border border-line bg-paper transition-colors duration-300 ease-soft hover:border-line-strong sm:flex-row sm:items-stretch sm:gap-4"
            >
              <span className="block shrink-0 overflow-hidden sm:w-20 lg:w-24">
                {card.image ? (
                  <Picture
                    image={card.image}
                    alt=""
                    ratio="4/5"
                    sizes="(min-width: 640px) 96px, 33vw"
                    loading="eager"
                    imgClassName="transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.04]"
                  />
                ) : (
                  <span className="block aspect-[4/5] bg-sand" />
                )}
              </span>
              <span className="flex min-w-0 flex-col justify-center px-2.5 py-2.5 sm:px-0 sm:py-3 sm:pr-3">
                <span className="title-sans text-[0.875rem] sm:text-[0.9375rem]">{card.label}</span>
                {card.note ? <span className="body-sm mt-0.5 hidden text-ink-soft lg:block">{card.note}</span> : null}
                <span className="eyebrow-sm mt-1 inline-flex items-center gap-1.5 text-gold-700 sm:mt-2.5">
                  <span className="hidden sm:inline">{cta}</span>
                  <span className="sm:hidden">View</span>
                  <IconChevronDown className="size-3.5 transition-transform duration-300 ease-soft group-hover:translate-y-0.5" />
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ------------------------------------------------------------------ *
 * Landscape photo cards that lead to another guide
 * ------------------------------------------------------------------ */

export interface GuideCard {
  href: string;
  label: string;
  note: string;
  image?: ProductImage;
}

/**
 * Stacked landscape photographs, each labelled on the image, leading to another help page —
 * for the right-hand rail, which starts in the first screen (so they load eagerly).
 */
export function GuideCards({ title, cards, className }: { title: string; cards: GuideCard[]; className?: string }) {
  return (
    <nav aria-label={title} className={className}>
      <p className="eyebrow-sm mb-3 text-ink-soft">{title}</p>
      <ul className="space-y-3">
        {cards.map((card) => (
          <li key={card.href}>
            <Link href={card.href} className="group relative block overflow-hidden bg-forest-800">
              {card.image ? (
                <Picture
                  image={card.image}
                  alt=""
                  ratio="3/2"
                  sizes="19rem"
                  loading="eager"
                  className="bg-forest-800"
                  imgClassName="transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.03]"
                />
              ) : (
                <span className="block aspect-[3/2]" />
              )}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-forest-950/85 via-forest-950/35 to-transparent"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-bone">
                <span>
                  <span className="block text-[0.875rem] leading-tight font-bold tracking-[0.06em] uppercase">
                    {card.label}
                  </span>
                  <span className="mt-1 block text-[0.8125rem] leading-snug text-bone/80">{card.note}</span>
                </span>
                <IconArrowRight className="size-4 shrink-0 transition-transform duration-500 ease-soft group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ------------------------------------------------------------------ *
 * A compact row of pieces
 * ------------------------------------------------------------------ */

/**
 * Small product cards in a row: photograph, name, price. For "pieces in this material" and
 * "pieces sized this way" — the shopper sees which of their things the advice is about.
 * Scrolls sideways when it runs out of room.
 */
export function ProductStrip({
  title,
  products,
  className,
}: {
  title: string;
  products: ProductSummary[];
  className?: string;
}) {
  if (products.length === 0) return null;
  return (
    <div className={className}>
      <p className="eyebrow-sm text-ink-soft">{title}</p>
      <ul className="no-scrollbar -mx-(--shell-pad) mt-2 flex snap-x scroll-px-(--shell-pad) gap-3 overflow-x-auto px-(--shell-pad) py-1 lg:-mx-1 lg:scroll-px-1 lg:px-1">
        {products.map((product) => (
          <li key={product.slug} className="w-[6.75rem] shrink-0 snap-start sm:w-[7.5rem]">
            <Link href={`/products/${product.slug}`} className="group block">
              <Picture
                image={product.image}
                ratio="4/5"
                sizes="120px"
                imgClassName="transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.04]"
              />
              <span className="mt-2 block text-[0.8125rem] leading-snug font-semibold text-ink decoration-1 underline-offset-[0.2em] group-hover:underline">
                {product.name}
              </span>
              <Price amount={product.price} className="mt-0.5 block text-[0.8125rem] text-ink-soft" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * A captioned photograph beside a section
 * ------------------------------------------------------------------ */

export function SectionFigure({
  image,
  caption,
  href,
  sizes = "(min-width: 1024px) 14rem, 6rem",
  className,
}: {
  image: ProductImage | undefined;
  caption?: string;
  /** Where the caption links: the piece in the photograph. */
  href?: string;
  sizes?: string;
  className?: string;
}) {
  if (!image) return null;
  return (
    <figure className={cx("min-w-0", className)}>
      <Picture image={image} ratio="4/5" sizes={sizes} />
      {caption ? (
        <figcaption className="eyebrow-sm mt-2 hidden text-ink-soft lg:block">
          {href ? (
            <Link href={href} className="link-draw hover:text-ink">
              {caption}
            </Link>
          ) : (
            caption
          )}
        </figcaption>
      ) : null}
    </figure>
  );
}
