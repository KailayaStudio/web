import { useId } from "react";
import { SymbolIcon } from "@/components/icons/symbols";
import { Picture } from "@/components/ui/picture";
import { RichText } from "@/components/ui/rich-text";
import type { Collection, EditorialImage } from "@/lib/types";
import { iconName } from "./collection-art";
import { ValueList } from "./value-list";

/** Banner height: shorter on phones so the pieces start in the first screen. */
export const BANNER_HEIGHT = "h-[clamp(18rem,42vh,21rem)] md:h-[clamp(21rem,48vh,32rem)]";

/*
 * Borrowed macros sit side by side: one on phones, two on tablets, three on desktops, the
 * lead piece's in the middle once there are three. Spelled out in full for Tailwind.
 */
const PANEL_GRID: Record<number, string> = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3" };
const PANEL_CLASS = ["lg:order-2", "hidden md:block lg:order-1", "hidden lg:block lg:order-3"];

/*
 * Where each collection's own wide photograph is anchored inside the short banner box. The
 * default keeps the middle band; a banner whose subject sits high in its frame gets its own.
 * Spelled out in full for Tailwind.
 */
const BANNER_FOCUS: Partial<Record<Collection["slug"], string>> = {
  "sacred-bonds": "object-[50%_40%]",
};
const DEFAULT_FOCUS = "object-[50%_58%]";

/**
 * The collection's banner, full bleed, with its catalogue number, mark, name, values and
 * tagline set on the photograph over a scrim. The page's one preloaded image. On forest,
 * so the lettering still reads if the photograph has not arrived.
 *
 * With the collection's own wide photograph it is one image; while that is still being shot,
 * the pieces' own dark macros stand in as a row of panels (see collection-art.ts).
 */
export function CollectionBanner({ collection, images }: { collection: Collection; images: EditorialImage[] }) {
  const icon = iconName(collection.icon);
  const titleId = useId();
  const panels = images.slice(0, 3);

  return (
    <section aria-labelledby={titleId} className="on-dark relative isolate overflow-hidden bg-forest-900 text-bone">
      {panels.length > 1 ? (
        <div className={`absolute inset-0 -z-10 grid gap-0.5 bg-forest-950 ${PANEL_GRID[panels.length] ?? ""}`}>
          {panels.map((image, index) => (
            <Picture
              key={image.src}
              image={image}
              ratio="auto"
              sizes={panels.length === 3 ? "(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
              preload={index === 0}
              loading={index === 0 ? undefined : "eager"}
              className={`size-full bg-forest-900 ${PANEL_CLASS[index]}`}
              imgClassName="object-[50%_55%]"
            />
          ))}
        </div>
      ) : (
        <Picture
          image={panels[0]}
          ratio="auto"
          sizes="100vw"
          preload
          className="absolute inset-0 -z-10 size-full bg-forest-900"
          imgClassName={BANNER_FOCUS[collection.slug] ?? DEFAULT_FOCUS}
        />
      )}
      {/* Scrims: a wash from the lower left, where the lettering sits. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-forest-950/85 via-forest-950/35 to-forest-950/10"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-forest-950/55 via-forest-950/10 to-transparent" />

      <div className={`shell flex flex-col justify-end pb-7 md:pb-11 ${BANNER_HEIGHT}`}>
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            {icon ? <SymbolIcon name={icon} className="size-9 shrink-0 text-gold-300 md:size-11" /> : null}
            <p className="eyebrow text-gold-200">Collection {collection.number}</p>
          </div>
          <h1 id={titleId} className="display-xl mt-3">
            {collection.name}
          </h1>
          <p className="prose-serif mt-2 text-bone/90 italic md:mt-3">
            <RichText text={collection.tagline} />
          </p>
          <ValueList values={collection.values} className="eyebrow mt-4 text-bone/80 md:mt-5" />
        </div>
      </div>
    </section>
  );
}
