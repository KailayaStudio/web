"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { IconClose } from "@/components/icons/ui";

/**
 * A panel that rises from the bottom of a phone screen: a native modal <dialog>, so focus
 * is held inside it, Escape closes it and the rest of the page is inert while it is open.
 * Focus goes back to whatever opened it. A press on the dimmed page above it closes it too.
 *
 * Controlled: `open` says whether it should be showing; `onClose` hears every way it can
 * close (the close button, Escape, the backdrop) so the owner can keep its state in step.
 * The page this sits on stays mounted, hidden, after the visitor moves on — the effect
 * cleanup closes the sheet then, so it is never found open on the way back.
 */
export function BottomSheet({
  open,
  onClose,
  title,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;

    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const root = document.documentElement;
    const { overflow } = root.style;
    if (!dialog.open) dialog.showModal();
    root.style.overflow = "hidden";

    return () => {
      root.style.overflow = overflow;
      if (dialog.open) dialog.close();
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={
        "fixed inset-x-0 top-auto bottom-0 m-0 h-auto max-h-[88dvh] w-full max-w-none bg-paper p-0 text-ink " +
        "translate-y-0 transition-[translate,display,overlay] transition-discrete duration-500 ease-soft " +
        "not-open:translate-y-full starting:open:translate-y-full " +
        "backdrop:bg-ink/40"
      }
    >
      <div className="flex max-h-[88dvh] flex-col">
        <div className="flex shrink-0 items-center justify-between border-b border-line py-2 pr-2 pl-5">
          <h2 id={titleId} className="eyebrow">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title.toLowerCase()}`}
            className="grid size-11 place-items-center hover:text-forest-600 focus-visible:outline-offset-[-4px]"
          >
            <IconClose />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5">{children}</div>
        {footer ? (
          <div className="shrink-0 border-t border-line px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            {footer}
          </div>
        ) : null}
      </div>
    </dialog>
  );
}
