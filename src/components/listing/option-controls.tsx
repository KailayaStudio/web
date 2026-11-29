"use client";

import { IconCheck } from "@/components/icons/ui";
import { cx } from "@/lib/format";
import type { FacetGroup, FacetOption } from "./listing-logic";

/**
 * The two controls inside the filter panels and sheets: a square checkbox row for a filter
 * option and a radio row for a sort order. Both are real form inputs, drawn square, so the
 * keyboard, screen readers and forms behave as they would with the native control.
 */

const boxClass =
  "peer size-[1.125rem] shrink-0 appearance-none border border-ink/45 bg-paper transition-colors duration-200 ease-soft " +
  "checked:border-forest-900 checked:bg-forest-900 disabled:border-ink/20 disabled:bg-transparent";

export function CheckboxRow({
  option,
  checked,
  count,
  onToggle,
}: {
  option: FacetOption;
  checked: boolean;
  count: number;
  onToggle: () => void;
}) {
  // An option that would empty the grid stays visible (the shelf is small, and the shopper
  // should see what exists) but cannot be chosen until another filter changes.
  const disabled = !checked && count === 0;
  return (
    <label
      className={cx(
        "flex min-h-11 items-center gap-3 py-1 pr-1 text-[0.875rem] leading-snug",
        disabled ? "cursor-not-allowed text-ink-mute" : "cursor-pointer text-ink hover:text-forest-600",
      )}
    >
      <span className="relative grid shrink-0 place-items-center">
        <input type="checkbox" checked={checked} disabled={disabled} onChange={onToggle} className={boxClass} />
        <IconCheck className="pointer-events-none absolute size-3.5 text-bone opacity-0 peer-checked:opacity-100" />
      </span>
      {option.mark ? (
        <span aria-hidden="true" className="eyebrow-sm figures -mr-1 w-5 shrink-0 text-gold-700">
          {option.mark}
        </span>
      ) : null}
      <span className="min-w-0 flex-1">{option.label}</span>
      <span className={cx("body-sm figures shrink-0", disabled ? "text-ink-mute" : "text-ink-soft")}>
        <span className="sr-only">, </span>
        {count}
        <span className="sr-only"> {count === 1 ? "piece" : "pieces"}</span>
      </span>
    </label>
  );
}

export function RadioRow({
  name,
  label,
  checked,
  onSelect,
}: {
  name: string;
  label: string;
  checked: boolean;
  /** `byPointer` is true for a mouse or touch press, false for the keyboard. */
  onSelect: (byPointer: boolean) => void;
}) {
  return (
    <label
      // A press with a mouse or finger has `detail` > 0; the click the keyboard synthesises
      // (Space, or the arrow keys moving through the group) has 0, and must not close a panel
      // the shopper is still moving through.
      onClick={(event) => {
        if (event.detail > 0) onSelect(true);
      }}
      className="flex min-h-11 cursor-pointer items-center gap-3 py-1 text-[0.875rem] leading-snug hover:text-forest-600"
    >
      <span className="relative grid shrink-0 place-items-center">
        <input
          type="radio"
          name={name}
          checked={checked}
          onChange={() => onSelect(false)}
          className="peer size-[1.125rem] shrink-0 appearance-none rounded-full border border-ink/45 bg-paper checked:border-forest-900"
        />
        <span className="pointer-events-none absolute size-2 rounded-full bg-forest-900 opacity-0 peer-checked:opacity-100" />
      </span>
      <span className={cx(checked && "font-semibold")}>{label}</span>
    </label>
  );
}

/** Two columns once a group has more than five options, so a panel stays short. */
export function optionGridClass(group: FacetGroup): string {
  return group.options.length > 5 ? "grid grid-cols-2 gap-x-6" : "grid grid-cols-1";
}
