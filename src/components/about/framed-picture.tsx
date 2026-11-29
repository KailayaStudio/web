import { SymbolIcon, type SymbolIconName } from "@/components/icons/symbols";
import { Picture, type PictureProps } from "@/components/ui/picture";
import { cx } from "@/lib/format";

export interface FramedPictureProps extends Omit<PictureProps, "className" | "ratio"> {
  /** A symbol mark drawn on the backdrop. The photograph covers it once it has loaded;
      while a file is missing it is what the frame shows, so the frame still reads as a plate. */
  icon?: SymbolIconName;
  /** Backdrop colour of the frame. `clay` reads as a plate on a sand panel. */
  tone?: "sand" | "clay" | "forest";
  /** Position, size and colour of the mark (replaces the centred default entirely). */
  iconClassName?: string;
  className?: string;
}

const backdrop = { sand: "bg-sand", clay: "bg-clay/45", forest: "bg-forest-900" } as const;

/**
 * A photograph that fills its (positioned) parent edge to edge — a split's image half, a
 * tile, a hero. The parent sets the shape; this fills it with `absolute inset-0`.
 *
 * Editorial photographs are still being made, so every frame has a deliberate fallback: the
 * sand (or forest) backdrop with the hairline symbol mark of what the frame is about.
 */
export function FramedPicture({ icon, tone = "sand", iconClassName, className, ...picture }: FramedPictureProps) {
  return (
    <div className={cx("absolute inset-0 overflow-hidden", backdrop[tone], className)}>
      {icon ? (
        <SymbolIcon
          name={icon}
          className={cx(
            "absolute",
            iconClassName ??
              cx(
                "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
                tone === "forest" ? "size-40 text-gold-300/30" : "size-20 text-gold-600/50",
              ),
          )}
        />
      ) : null}
      {/* `aspect-auto!`: the frame's parent owns the shape, so the box must stretch to it. */}
      <Picture {...picture} ratio="auto" className="absolute inset-0 aspect-auto! bg-transparent" />
    </div>
  );
}
