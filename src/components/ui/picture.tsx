import { cx } from "@/lib/format";
import { PictureImage } from "./picture-image";

export type PictureRatio = "4/5" | "3/2" | "1/1" | "2/3" | "16/9" | "auto";

export interface PictureProps {
  image: { src: string; alt: string; width: number; height: number };
  /** Shape of the box. `auto` takes the photograph's own proportions. Default `4/5`. */
  ratio?: PictureRatio;
  /** Required: how wide the box is laid out, e.g. `(min-width: 1024px) 50vw, 100vw`. */
  sizes: string;
  /** Only for the single largest above-the-fold image of a page. */
  preload?: boolean;
  /** Classes for the box. A `bg-*` class replaces the sand backdrop. */
  className?: string;
  /** Classes for the `<img>` (it is `object-cover` unless told otherwise). */
  imgClassName?: string;
  /** Overrides `image.alt`; pass `""` when the photograph is decorative in its context. */
  alt?: string;
  /** `eager` for images in the first screen that are not the page's one preloaded image. */
  loading?: "lazy" | "eager";
  quality?: 75 | 85;
  /** Lazy images fade in over the backdrop once loaded. Pass `false` to switch that off. */
  fade?: boolean;
}

const ratioClass: Record<Exclude<PictureRatio, "auto">, string> = {
  "4/5": "aspect-[4/5]",
  "3/2": "aspect-[3/2]",
  "1/1": "aspect-square",
  "2/3": "aspect-[2/3]",
  "16/9": "aspect-video",
};

const hasClass = (className: string | undefined, pattern: RegExp) => Boolean(className && pattern.test(className));

/**
 * Every photograph on the site goes through this: a box of fixed proportions on
 * the sand backdrop, with the image covering it. The box holds its shape before
 * the file arrives — and if the file never arrives, the sand panel is what shows.
 *
 * Server-safe, and equally usable inside client components.
 */
export function Picture({
  image,
  ratio = "4/5",
  sizes,
  preload = false,
  className,
  imgClassName,
  alt,
  loading,
  quality,
  fade,
}: PictureProps) {
  const eager = preload || loading === "eager";
  // Let a caller reposition the box (`absolute inset-0` for a full-bleed hero) or change its
  // backdrop without fighting our defaults over stylesheet order.
  const positioned = hasClass(className, /(?:^|\s)(?:absolute|fixed|sticky)(?:\s|$)/);
  const ownBackdrop = hasClass(className, /(?:^|\s)bg-/);
  const ownFit = hasClass(imgClassName, /(?:^|\s)object-(?:contain|fill|none|scale-down)(?:\s|$)/);

  return (
    <div
      className={cx(
        "overflow-hidden",
        !positioned && "relative",
        !ownBackdrop && "bg-sand",
        ratio !== "auto" && ratioClass[ratio],
        className,
      )}
      style={ratio === "auto" ? { aspectRatio: `${image.width} / ${image.height}` } : undefined}
    >
      <PictureImage
        key={image.src}
        src={image.src}
        alt={alt ?? image.alt}
        sizes={sizes}
        preload={preload}
        loading={loading}
        quality={quality}
        fade={fade ?? !eager}
        className={cx(!ownFit && "object-cover", imgClassName)}
      />
    </div>
  );
}
