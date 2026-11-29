import { SymbolIcon, type SymbolIconName } from "@/components/icons/symbols";
import { Picture } from "@/components/ui/picture";
import { cx } from "@/lib/format";

type Image = { src: string; alt: string; width: number; height: number };

export interface ArticleCoverProps {
  /** From `getStoryImage()`: the cover, or the piece standing in for it until it is photographed. */
  image: Image;
  sizes: string;
  /** The story's symbol, drawn faintly on the sand — shown only if the photograph never arrives. */
  icon?: SymbolIconName;
  preload?: boolean;
  loading?: "lazy" | "eager";
  /** 85 for the page's hero. (It also gives the hero a URL of its own, apart from any card showing the same file.) */
  quality?: 75 | 85;
  /** Pass `""` where the photograph is decorative (a card whose title is the link). */
  alt?: string;
  /** Slow zoom on hover of the nearest `group`. */
  zoom?: boolean;
  /** Size of the drawn mark relative to the box. */
  iconClassName?: string;
  className?: string;
}

/**
 * A journal cover: a 3:2 photograph on the sand backdrop, with the story's symbol drawn in
 * gold beneath it. The photograph covers the drawing; if its file is missing, <Picture>
 * hides the broken image and the drawing on the sand is what shows.
 */
export function ArticleCover({
  image,
  sizes,
  icon,
  preload,
  loading,
  quality,
  alt,
  zoom = false,
  iconClassName = "w-[14%]",
  className,
}: ArticleCoverProps) {
  return (
    <div className={cx("relative overflow-hidden bg-sand", className)}>
      {icon ? (
        <SymbolIcon
          name={icon}
          className={cx(
            "absolute top-1/2 left-1/2 h-auto -translate-x-1/2 -translate-y-1/2 text-gold-600/70",
            iconClassName,
          )}
        />
      ) : null}
      <Picture
        image={image}
        ratio="3/2"
        sizes={sizes}
        preload={preload}
        loading={loading}
        quality={quality}
        alt={alt}
        className={cx(
          "bg-transparent",
          zoom && "transition-[scale] duration-[1400ms] ease-soft group-hover:scale-[1.03]",
        )}
      />
    </div>
  );
}
