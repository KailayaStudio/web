"use client";

import Image from "next/image";
import { useState } from "react";
import { cx } from "@/lib/format";

type Status = "pending" | "loaded" | "missing";

export interface PictureImageProps {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  loading?: "lazy" | "eager";
  quality?: 75 | 85;
  /** Fade the photograph in over its backdrop once it has loaded. */
  fade?: boolean;
  className?: string;
}

/**
 * The `<img>` inside <Picture>. A client leaf only because it has to listen for
 * `load` and `error`:
 *
 * - `data-status` (`pending`, then `loaded` or `missing`) is exposed on the element so
 *   a parent can style on it (the product card only cross-fades to a second
 *   photograph that has really arrived).
 * - A file that is missing is hidden, leaving the backdrop of the box — never a
 *   broken-image glyph. Until hydration, the `::after` cover does the same job in
 *   browsers that render pseudo-elements on failed images.
 * - The fade-in is a one-off animation, not a transition, so it never competes
 *   with transitions a caller puts on the image (a hover zoom, say); once it has
 *   run it is removed, and does not replay when a hidden page is shown again.
 *   Without JavaScript nothing is ever hidden: the rule needs the `js` class.
 */
export function PictureImage({ src, alt, sizes, preload, loading, quality, fade, className }: PictureImageProps) {
  const [status, setStatus] = useState<Status>("pending");
  const [settled, setSettled] = useState(false);

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      quality={quality}
      preload={preload}
      loading={preload ? undefined : loading}
      draggable={false}
      data-status={status}
      onLoad={() => setStatus("loaded")}
      onError={() => setStatus("missing")}
      onAnimationEnd={fade ? () => setSettled(true) : undefined}
      className={cx(
        "bg-inherit after:absolute after:inset-0 after:bg-inherit after:content-['']",
        status === "missing" && "invisible",
        fade && status === "pending" && "[.js_&]:opacity-0",
        fade && status === "loaded" && !settled && "animate-[fade-in_0.7s_var(--ease-soft)_backwards]",
        className,
      )}
    />
  );
}
