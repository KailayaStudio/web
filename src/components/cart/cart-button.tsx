"use client";

import { IconBag } from "@/components/icons/ui";
import { cx } from "@/lib/format";
import { useBagDrawerId, useCart } from "./cart-provider";

/**
 * Header trigger for the bag drawer: the bag icon with the number of pieces set
 * beside it as a small figure. The figure's place is reserved from the first
 * paint and stays blank until the browser's bag has been read, so nothing in
 * the header moves or mismatches during hydration.
 */
export function CartButton({ className }: { className?: string }) {
  const { count, hydrated, isOpen, open } = useCart();
  const drawerId = useBagDrawerId();

  return (
    <button
      type="button"
      onClick={open}
      aria-label={hydrated ? `Bag, ${count} ${count === 1 ? "item" : "items"}` : "Bag"}
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      aria-controls={drawerId}
      className={cx("inline-flex h-11 items-center gap-1.5 px-3", className)}
    >
      <IconBag />
      <span
        aria-hidden="true"
        className={cx(
          "figures min-w-[1ch] text-left text-[0.75rem] leading-none tracking-[0.04em]",
          "transition-opacity duration-500 ease-soft",
          hydrated ? "opacity-100" : "opacity-0",
        )}
      >
        {hydrated ? count : null}
      </span>
    </button>
  );
}
