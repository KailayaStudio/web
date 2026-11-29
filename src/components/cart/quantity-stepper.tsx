"use client";

import { IconMinus, IconPlus } from "@/components/icons/ui";
import { cx } from "@/lib/format";
import { MAX_QUANTITY, MIN_QUANTITY } from "./store";

export interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  /** Accessible name of the group, e.g. "Quantity" or "Quantity, Jade Taiji Bracelet". */
  label: string;
  /** `sm` holds 44px targets (bag lines); `md` is 52px, the height of a button (product page). */
  size?: "sm" | "md";
  className?: string;
}

const stepClass =
  "grid w-11 shrink-0 place-items-center text-ink transition-colors duration-300 ease-soft " +
  "hover:bg-sand focus-visible:outline-offset-[-4px] " +
  "aria-disabled:cursor-not-allowed aria-disabled:text-stone aria-disabled:hover:bg-transparent";

/**
 * Minus / value / plus in a hairline frame.
 *
 * At a limit the button is `aria-disabled` rather than `disabled`: a truly
 * disabled button drops keyboard focus the moment the limit is reached.
 */
export function QuantityStepper({
  value,
  onChange,
  min = MIN_QUANTITY,
  max = MAX_QUANTITY,
  label,
  size = "md",
  className,
}: QuantityStepperProps) {
  const atMin = value <= min;
  const atMax = value >= max;

  return (
    <div
      role="group"
      aria-label={label}
      className={cx(
        "inline-flex items-stretch border border-line-strong",
        // `sm` is 44px inside its hairline frame, so each button is a full 44 × 44 target.
        size === "md" ? "h-13" : "h-[calc(2.75rem+2px)]",
        className,
      )}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        aria-disabled={atMin}
        onClick={() => {
          if (!atMin) onChange(Math.max(min, value - 1));
        }}
        className={stepClass}
      >
        <IconMinus className="size-4" />
      </button>
      <span
        aria-live="polite"
        aria-atomic="true"
        className="figures grid min-w-8 place-items-center text-[0.875rem] leading-none"
      >
        <span className="sr-only">Quantity </span>
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        aria-disabled={atMax}
        onClick={() => {
          if (!atMax) onChange(Math.min(max, value + 1));
        }}
        className={stepClass}
      >
        <IconPlus className="size-4" />
      </button>
    </div>
  );
}
