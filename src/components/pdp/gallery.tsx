import { Emblem } from "@/components/brand/logo";
import { SymbolIcon, type SymbolIconName } from "@/components/icons/symbols";
import { Picture } from "@/components/ui/picture";
import { cx } from "@/lib/format";
import type { Badge, Product, ProductImageKind } from "@/lib/types";
import { pdpCopy } from "./copy";
import { GalleryTrigger, GalleryViewer, type ViewerImage } from "./gallery-viewer";

const KIND_ORDER: Record<ProductImageKind, number> = { main: 0, scene: 1, detail: 2 };
const KIND_LABEL: Record<ProductImageKind, string> = { main: "The piece", scene: "Worn", detail: "Detail" };

const BADGE_LABEL: Record<Badge, string> = { new: "New", signature: "Signature", limited: "Limited edition" };

const SIZES_FULL = "(min-width: 1472px) 790px, (min-width: 1024px) 54vw, (min-width: 640px) 46vw, 100vw";
const SIZES_HALF = "(min-width: 1472px) 390px, (min-width: 1024px) 27vw, (min-width: 640px) 46vw, 100vw";

/**
 * The product photographs, Satya-style: on desktop the packshot at the full width
 * of the gallery, then the worn and macro shots side by side, then "How it
 * arrives" — the shared gift-box photograph beside a short note on the packaging.
 * On phones the same frames form a full-width swipe rail.
 *
 * Every frame stands on the sand backdrop with a faint hairline mark in the middle,
 * so a photograph that has not arrived yet leaves an intentional panel, not a hole.
 */
export function PdpGallery({ product, mark }: { product: Product; mark: SymbolIconName | undefined }) {
  const photographs = [...product.images].sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind]);
  const frames: ViewerImage[] = [
    ...photographs.map(({ src, alt, width, height, kind }) => ({ src, alt, width, height, label: KIND_LABEL[kind] })),
    { ...pdpCopy.packaging.image, label: pdpCopy.packaging.eyebrow },
  ];
  const packagingIndex = frames.length - 1;
  // After the full-width first frame the rest pair up. If the gift box would be left on its
  // own, the packaging note fills the cell beside it; otherwise the note sits on the photograph.
  const withNote = (frames.length - 1) % 2 === 1;
  const badge = product.badges[0];

  return (
    <GalleryViewer images={frames} title={product.name}>
      {frames.map((frame, index) => {
        const isFirst = index === 0;
        const isPackaging = index === packagingIndex;
        return (
          <li
            key={frame.src}
            // One slide per screen on phones; two and a peek on small tablets; the grid from lg.
            className={cx("w-full shrink-0 snap-start snap-always sm:w-[46%] lg:w-auto", isFirst && "lg:col-span-2")}
          >
            <div className="group/frame relative aspect-[4/5] overflow-hidden bg-sand">
              <div aria-hidden="true" className="absolute inset-0 grid place-items-center text-gold-600/35">
                {isPackaging ? (
                  <Emblem decorative className="h-12 w-auto" />
                ) : mark ? (
                  <SymbolIcon name={mark} className="size-20" />
                ) : null}
              </div>
              <Picture
                image={frame}
                sizes={isFirst ? SIZES_FULL : SIZES_HALF}
                preload={isFirst}
                className="absolute inset-0 bg-transparent"
              />
              <GalleryTrigger
                index={index}
                label={`View larger: ${frame.label.toLowerCase()}, photograph ${index + 1} of ${frames.length}`}
              />

              {isFirst && badge ? (
                <p className="eyebrow-sm pointer-events-none absolute top-3 left-3 z-10 bg-paper/90 px-2 py-1 text-ink">
                  {BADGE_LABEL[badge]}
                </p>
              ) : null}

              {isPackaging ? (
                <p
                  className={cx(
                    "pointer-events-none absolute bottom-3 left-3 z-10 max-w-[calc(100%-6rem)] bg-paper/90 px-2.5 py-1.5",
                    withNote && "lg:hidden",
                  )}
                >
                  <span className="eyebrow-sm block text-ink">{pdpCopy.packaging.eyebrow}</span>
                  <span className="body-sm block text-ink-soft">{pdpCopy.packaging.title}</span>
                </p>
              ) : null}
            </div>
          </li>
        );
      })}

      {withNote ? (
        <li className="hidden lg:block">
          <PackagingNote />
        </li>
      ) : null}
    </GalleryViewer>
  );
}

function PackagingNote() {
  return (
    <div className="on-dark flex aspect-[4/5] flex-col justify-end bg-forest-900 p-8 text-bone xl:p-10">
      <Emblem decorative className="mb-auto h-9 w-auto self-start text-gold-300" />
      <p className="eyebrow text-gold-300">{pdpCopy.packaging.eyebrow}</p>
      <p className="display-sm mt-3 max-w-[18ch]">{pdpCopy.packaging.title}</p>
      <p className="body-sm mt-3 max-w-[36ch] text-bone/75">{pdpCopy.packaging.body}</p>
    </div>
  );
}
