"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { IconChevronDown } from "@/components/icons/ui";
import { cx } from "@/lib/format";

/**
 * One control of the desktop toolbar: a button that opens a compact panel beneath the bar.
 * A disclosure, not a menu: the panel follows its button in the document, so Tab walks
 * straight into the options. Escape closes it and returns focus to the button; so does a
 * press anywhere else on the page, or focus moving out of it.
 *
 * Only one panel is open at a time — the toolbar owns which (`open` / `onOpenChange`), and
 * closes them all when the page is hidden.
 */
export function FilterDisclosure({
  label,
  badge,
  open,
  onOpenChange,
  align = "left",
  panelClassName,
  children,
}: {
  label: ReactNode;
  /** A number of active choices, shown after the label. */
  badge?: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  align?: "left" | "right";
  panelClassName?: string;
  children: ReactNode;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) onOpenChange(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      onOpenChange(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onOpenChange]);

  return (
    <div
      ref={wrapperRef}
      className="relative flex items-stretch"
      // Tabbing out of the panel closes it. Only keyboard moves count: a press on an option's
      // label sends focus to the nearest focusable ancestor (<main> is one), which is not the
      // shopper leaving — presses outside are handled by the pointerdown listener above.
      onBlur={() => {
        if (!open) return;
        window.setTimeout(() => {
          const active = document.activeElement;
          const wrapper = wrapperRef.current;
          if (!wrapper || !active || wrapper.contains(active)) return;
          if (active.matches(":focus-visible")) onOpenChange(false);
        }, 0);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => onOpenChange(!open)}
        className={cx(
          "eyebrow flex items-center gap-1.5 px-3.5 transition-colors duration-300 ease-soft hover:text-forest-600 focus-visible:outline-offset-[-4px]",
          open && "bg-paper text-forest-700",
        )}
      >
        {label}
        {badge ? (
          <span className="figures grid h-[1.125rem] min-w-[1.125rem] place-items-center bg-forest-900 px-1 text-[0.625rem] leading-none tracking-normal text-bone">
            {badge}
          </span>
        ) : null}
        <IconChevronDown
          className={cx("size-3.5 transition-transform duration-300 ease-soft", open && "rotate-180")}
        />
      </button>

      <div
        id={panelId}
        hidden={!open}
        // Pressing an option's label would otherwise hand focus to <main>; keep it where it was.
        onMouseDown={(event) => {
          if ((event.target as HTMLElement).closest("label")) event.preventDefault();
        }}
        className={cx(
          "absolute top-[calc(100%+1px)] z-40 border border-t-0 border-line bg-paper px-5 pt-3 pb-4",
          align === "right" ? "right-0" : "left-0",
          panelClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
