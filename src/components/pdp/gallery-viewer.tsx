"use client";

import Image from "next/image";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { IconArrowLeft, IconArrowRight, IconClose } from "@/components/icons/ui";
import { cx } from "@/lib/format";
import { IconZoom } from "./icons";

export interface ViewerImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Short caption: "Packshot", "Worn", "Detail", "How it arrives". */
  label: string;
}

type OpenViewer = (index: number, trigger: HTMLElement) => void;

/** How far the rail moves from one slide to the next: a slide's width plus the gap. */
function slideStep(rail: HTMLElement): number {
  const first = rail.firstElementChild;
  if (!(first instanceof HTMLElement)) return 0;
  return first.offsetWidth + (Number.parseFloat(getComputedStyle(rail).columnGap) || 0);
}

const OpenContext = createContext<OpenViewer>(() => {});

/**
 * The product gallery's behaviour, around frames rendered on the server.
 *
 * - Below `lg` the list is a full-width scroll-snap rail with a "1 / 4" counter.
 *   From `lg` the same list is the stacked two-column grid; nothing is duplicated.
 * - Every frame carries a <GalleryTrigger> that opens a modal viewer: native
 *   <dialog> (focus is held inside, Escape closes), arrow buttons and arrow keys,
 *   and focus goes back to the frame that opened it.
 */
export function GalleryViewer({
  images,
  title,
  children,
}: {
  images: ViewerImage[];
  /** The product name, for the viewer's accessible name. */
  title: string;
  children: ReactNode;
}) {
  const railRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [slide, setSlide] = useState(0);
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const [missing, setMissing] = useState<Record<string, true>>({});

  const count = images.length;

  /* ----- the rail's counter ----- */
  const onRailScroll = useCallback(() => {
    const rail = railRef.current;
    const step = rail ? slideStep(rail) : 0;
    if (!rail || step === 0) return;
    // Phones show one slide at a time, small tablets two and a bit: count from the first one in
    // view, and call the last one reached once the rail cannot scroll any further.
    const atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
    const next = atEnd ? count - 1 : Math.round(rail.scrollLeft / step);
    setSlide((previous) => (previous === next ? previous : Math.min(Math.max(next, 0), count - 1)));
  }, [count]);

  /* ----- the viewer ----- */
  const openViewer = useCallback<OpenViewer>((index, trigger) => {
    returnFocus.current = trigger;
    setCurrent(index);
    setOpen(true);
  }, []);

  const step = useCallback(
    (delta: number) => setCurrent((index) => (index + delta + count) % count),
    [count],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    if (!dialog.open) dialog.showModal();

    // Keep the page underneath still while the viewer is up.
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
      // The page can be hidden (kept alive in the background) while the viewer is up.
      if (dialog.open) dialog.close();
    };
  }, [open]);

  /** Every way of closing (button, Escape) ends here, through the dialog's own `close` event. */
  function handleClose() {
    setOpen(false);
    // Leave the rail on the photograph the visitor was last looking at.
    const rail = railRef.current;
    if (rail && rail.scrollWidth > rail.clientWidth) {
      rail.scrollTo({ left: current * slideStep(rail), behavior: "instant" });
    }
    // Focus goes back to the frame of that photograph (the one now in view), or else to the
    // frame that opened the viewer.
    const frames = rail ? Array.from(rail.querySelectorAll<HTMLElement>("button[data-gallery-trigger]")) : [];
    const target = frames[current];
    (target && target.offsetParent !== null ? target : returnFocus.current)?.focus({ preventScroll: true });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  }

  const image = images[current];

  return (
    <OpenContext.Provider value={openViewer}>
      <div className="relative">
        <ul
          ref={railRef}
          onScroll={onRailScroll}
          aria-label={`Photographs of ${title}`}
          className={cx(
            "no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain sm:gap-2",
            "lg:grid lg:grid-cols-2 lg:gap-2 lg:overflow-visible",
          )}
        >
          {children}
        </ul>
        {count > 1 ? (
          <p
            aria-hidden="true"
            className="eyebrow-sm figures pointer-events-none absolute right-3 bottom-3 bg-paper/90 px-2 py-1 text-ink lg:hidden"
          >
            {slide + 1} / {count}
          </p>
        ) : null}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={`Photographs of ${title}`}
        onClose={handleClose}
        onKeyDown={handleKeyDown}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-bone p-0 text-ink backdrop:bg-ink/50 open:flex open:flex-col"
      >
        {open && image ? (
          <>
            <div className="shell flex h-16 shrink-0 items-center justify-between gap-4">
              <p className="eyebrow-sm text-ink-soft" aria-live="polite">
                <span className="figures text-ink">
                  {current + 1} / {count}
                </span>
                <span className="mx-2 opacity-50" aria-hidden="true">
                  ·
                </span>
                {image.label}
              </p>
              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                className="-mr-3 grid size-11 place-items-center text-ink transition-colors duration-300 ease-soft hover:bg-sand"
                aria-label="Close"
              >
                <IconClose className="size-5" />
              </button>
            </div>

            {/* A 4:5 box as large as fits between the two bars (the photographs are 4:5). */}
            <div className="flex min-h-0 flex-1 items-center justify-center">
              <div className="relative aspect-[4/5] w-[min(100%,calc((100dvh-8rem)*0.8))] bg-sand">
                {missing[image.src] ? (
                  <p className="title-serif absolute inset-0 grid place-items-center px-6 text-center text-ink-soft">
                    {image.label}
                  </p>
                ) : (
                  <Image
                    key={image.src}
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 70vw, 100vw"
                    quality={85}
                    className="animate-fade-in object-contain"
                    onError={() => setMissing((state) => ({ ...state, [image.src]: true }))}
                  />
                )}
              </div>
            </div>

            <div className="shell flex h-16 shrink-0 items-center justify-center gap-2">
              {count > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="grid size-11 place-items-center border border-line-strong text-ink transition-colors duration-300 ease-soft hover:border-ink hover:bg-ink hover:text-bone"
                    aria-label="Previous photograph"
                  >
                    <IconArrowLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="grid size-11 place-items-center border border-line-strong text-ink transition-colors duration-300 ease-soft hover:border-ink hover:bg-ink hover:text-bone"
                    aria-label="Next photograph"
                  >
                    <IconArrowRight className="size-4" />
                  </button>
                </>
              ) : null}
            </div>
          </>
        ) : null}
      </dialog>
    </OpenContext.Provider>
  );
}

/**
 * The invisible button laid over a frame: the whole photograph opens the viewer.
 * A small magnifier appears in the corner on hover and on keyboard focus.
 */
export function GalleryTrigger({ index, label }: { index: number; label: string }) {
  const open = useContext(OpenContext);
  return (
    <button
      type="button"
      onClick={(event) => open(index, event.currentTarget)}
      aria-label={label}
      aria-haspopup="dialog"
      data-gallery-trigger=""
      // A frame whose photograph has not arrived has nothing to enlarge.
      // The focus ring sits outside the photograph, on the page, from lg (where frames have a
      // gutter between them); on the edge-to-edge phone rail it is drawn just inside.
      className="group/zoom absolute inset-0 z-10 cursor-zoom-in max-lg:focus-visible:outline-offset-[-4px] group-has-[img[data-status=missing]]/frame:hidden"
    >
      <span
        aria-hidden="true"
        className="absolute right-3 bottom-3 hidden size-10 place-items-center bg-paper/90 text-ink opacity-0 transition-opacity duration-300 ease-soft group-hover/zoom:opacity-100 group-focus-visible/zoom:opacity-100 lg:grid"
      >
        <IconZoom className="size-4.5" />
      </span>
    </button>
  );
}
