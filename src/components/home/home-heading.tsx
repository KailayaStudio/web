import Link from "next/link";
import type { ReactNode } from "react";
import { IconArrowRight } from "@/components/icons/ui";
import { cx } from "@/lib/format";

export interface HomeHeadingProps {
  id: string;
  title: ReactNode;
  /** One short line under the title. */
  subtitle?: ReactNode;
  action?: { label: string; href: string };
  className?: string;
}

/**
 * A storefront section heading: the serif title centred, an optional one-line subtitle,
 * and a quiet "View all" link. From `md` the link sits at the right-hand end of the title
 * row, so the heading costs one line of height; on phones it drops under the title.
 */
export function HomeHeading({ id, title, subtitle, action, className }: HomeHeadingProps) {
  return (
    <div className={cx("relative flex flex-col items-center text-center", className)}>
      <h2 id={id} className="display-lg max-w-[22ch]">
        {title}
      </h2>
      {subtitle ? <p className="mt-1.5 text-ink-soft [.on-dark_&]:text-bone/75">{subtitle}</p> : null}
      {action ? (
        <Link
          href={action.href}
          // The pseudo-element lifts the hit area to 44px without moving the drawn underline.
          className="link-line mt-3 md:absolute md:right-0 md:bottom-1.5 md:mt-0"
        >
          {action.label}
          <IconArrowRight className="size-3.5 self-center" />
        </Link>
      ) : null}
    </div>
  );
}
