import Link from "next/link";
import type { ReactNode } from "react";
import { IconArrowRight } from "@/components/icons/ui";
import { cx } from "@/lib/format";

export interface SectionHeadingProps {
  /** Small tracked label above the title, e.g. "Collection 01" or "The journal". */
  eyebrow?: string;
  title: ReactNode;
  /** One or two sentences under the title. */
  lede?: ReactNode;
  align?: "left" | "center";
  /** Heading level. Default `h2`. */
  as?: "h1" | "h2" | "h3";
  /** `md` = display-md, `lg` = display-lg (default), `xl` = display-xl. */
  size?: "md" | "lg" | "xl";
  /**
   * `default`: the link sits on the last baseline at the right (under the title on phones).
   * `compact`: the storefront rail heading — title and link share one row (the link wraps
   * under the title only when the row is too narrow), the lede below; always left-aligned.
   */
  variant?: "default" | "compact";
  /** A quiet link set to the right of the heading (below it on small screens). */
  action?: { label: string; href: string };
  /** `id` of the heading element, for `aria-labelledby` on the section. */
  id?: string;
  className?: string;
}

const sizeClass = {
  md: "display-md max-w-[28ch]",
  lg: "display-lg max-w-[24ch]",
  xl: "display-xl max-w-[18ch]",
} as const;

/**
 * Opens a section: eyebrow, serif title, optional lede, optional link.
 * Left-aligned by default, with the link sitting on the last baseline at the
 * right-hand edge. Colours adapt inside an `on-dark` section.
 */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  as: Heading = "h2",
  size = "lg",
  variant = "default",
  action,
  id,
  className,
}: SectionHeadingProps) {
  const centered = align === "center" && variant === "default";

  const link = action ? (
    <Link href={action.href} className="link-line shrink-0">
      {action.label}
      <IconArrowRight className="size-3.5 self-center" />
    </Link>
  ) : null;

  const kicker = eyebrow ? (
    <p
      className={cx(
        "eyebrow text-gold-600 [.on-dark_&]:text-gold-300",
        variant === "compact" ? "mb-1.5" : "mb-4 md:mb-5",
      )}
    >
      {eyebrow}
    </p>
  ) : null;

  if (variant === "compact") {
    return (
      <div className={className}>
        {kicker}
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <Heading id={id} className={cx("min-w-0", sizeClass[size])}>
            {title}
          </Heading>
          {link}
        </div>
        {lede ? <p className="mt-1.5 max-w-[60ch] text-ink-soft [.on-dark_&]:text-bone/75">{lede}</p> : null}
      </div>
    );
  }

  return (
    <div
      className={cx(
        "flex flex-col gap-y-4",
        centered
          ? "items-center text-center"
          : "items-start md:flex-row md:items-baseline-last md:justify-between md:gap-x-12",
        className,
      )}
    >
      <div className={cx("min-w-0", centered && "flex flex-col items-center")}>
        {kicker}
        <Heading id={id} className={sizeClass[size]}>
          {title}
        </Heading>
        {lede ? (
          <p className="mt-2 max-w-[46ch] text-ink-soft [.on-dark_&]:text-bone/75">{lede}</p>
        ) : null}
      </div>
      {link}
    </div>
  );
}
