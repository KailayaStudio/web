import Link from "next/link";
import type { ReactNode } from "react";
import type { SymbolIconName } from "@/components/icons/symbols";
import { IconArrowRight } from "@/components/icons/ui";
import { cx } from "@/lib/format";
import { FramedPicture } from "./framed-picture";
import type { Frame } from "./frames";

export interface StorySplitProps {
  id: string;
  /** The photograph (see `pickFrame`); a product photograph carries a caption linking to it. */
  frame: Frame;
  /** The mark shown on the backdrop while the photograph is missing. */
  icon?: SymbolIconName;
  /** Which half the photograph takes from `lg` up. On phones it always comes first. */
  imageSide?: "left" | "right";
  /** Colour of the text half. */
  tone?: "bone" | "sand";
  /** Shape of the photograph on phones and tablets, where it sits above the text. */
  mobileRatio?: "4/3" | "3/2";
  /** Classes for the text column (its width). */
  bodyClassName?: string;
  children: ReactNode;
}

const mobileRatioClass = { "4/3": "aspect-[4/3]", "3/2": "aspect-[3/2]" } as const;

/**
 * The 50/50 module of the story page: a full-bleed photograph on one half, a compact block
 * of text on the other, vertically centred. Children are the text block; give its heading
 * the `id` so the section is labelled by it.
 */
export function StorySplit({
  id,
  frame,
  icon,
  imageSide = "left",
  tone = "bone",
  mobileRatio = "4/3",
  bodyClassName,
  children,
}: StorySplitProps) {
  return (
    <section aria-labelledby={id} className="grid grid-cols-1 lg:grid-cols-2">
      <div
        className={cx(
          "relative lg:aspect-auto lg:min-h-[34rem]",
          mobileRatioClass[mobileRatio],
          imageSide === "right" && "lg:order-2",
        )}
      >
        <FramedPicture image={frame.image} icon={icon} sizes="(min-width: 1024px) 50vw, 100vw" />
        {frame.caption ? (
          <Link
            href={frame.caption.href}
            className="eyebrow-sm absolute bottom-3 left-3 inline-flex min-h-11 items-center gap-2 bg-paper/90 px-3.5 text-ink transition-colors duration-300 ease-soft hover:bg-paper sm:bottom-4 sm:left-4"
          >
            <span className="font-normal text-ink-soft">Shown</span>
            {frame.caption.label}
            <IconArrowRight className="size-3" />
          </Link>
        ) : null}
      </div>
      <div
        className={cx(
          "flex items-center px-(--shell-pad) py-10 sm:py-12 lg:px-14 lg:py-14 xl:px-20",
          tone === "sand" ? "bg-sand" : "bg-bone",
        )}
      >
        <div className={cx("w-full max-w-[32rem]", bodyClassName)}>{children}</div>
      </div>
    </section>
  );
}

/** The eyebrow + serif heading pair that opens each split's text. */
export function SplitHeading({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  return (
    <>
      <p className="eyebrow text-gold-600">{eyebrow}</p>
      <h2 id={id} className="display-lg mt-3">
        {title}
      </h2>
    </>
  );
}

/** The text link of these modules (`link-line` carries its own 44px tap area). */
export const LINK_LINE = "link-line";
