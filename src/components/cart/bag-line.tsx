"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, type RefObject } from "react";
import { Picture } from "@/components/ui/picture";
import { cx, formatPrice } from "@/lib/format";
import { useCart, type CartLineView } from "./cart-provider";
import { describeSelection } from "./option-label";
import { QuantityStepper } from "./quantity-stepper";

const removeClass =
  "body-sm inline-flex min-h-11 items-center text-ink-soft underline decoration-line-strong decoration-1 " +
  "underline-offset-4 transition-colors duration-300 ease-soft hover:text-ink hover:decoration-current";

interface BagLineProps {
  line: CartLineView;
  /** `drawer`: compact, for the side panel. `page`: a generous ledger row for /cart. */
  variant: "drawer" | "page";
  onRemove: (line: CartLineView) => void;
  /** Called when a link to the product is followed (the drawer closes itself here). */
  onNavigate?: () => void;
}

/** One piece in the bag: photograph, name, chosen options, quantity, line total, remove. */
export function BagLine({ line, variant, onRemove, onNavigate }: BagLineProps) {
  const { setQuantity } = useCart();
  const { product } = line;
  const href = `/products/${product.slug}`;
  const selection = describeSelection(line.options);

  const thumbnail = (
    // The name beside it is the real link; this one stays out of the tab order and the reading order.
    <Link href={href} tabIndex={-1} aria-hidden="true" onClick={onNavigate} className="block">
      <Picture image={product.image} alt="" sizes={variant === "page" ? "(min-width: 768px) 104px, 96px" : "80px"} />
    </Link>
  );

  const stepper = (
    <QuantityStepper
      size="sm"
      label={`Quantity, ${product.name}`}
      value={line.quantity}
      onChange={(quantity) => setQuantity(line.id, quantity)}
    />
  );

  const removeButton = (
    <button type="button" data-bag-remove="" onClick={() => onRemove(line)} className={removeClass}>
      Remove<span className="sr-only"> {product.name} from your bag</span>
    </button>
  );

  if (variant === "drawer") {
    return (
      <li className="grid grid-cols-[5rem_minmax(0,1fr)] gap-x-4 border-t border-line py-4 first:border-t-0">
        {thumbnail}
        <div className="flex min-w-0 flex-col">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="title-sans">
              <Link href={href} onClick={onNavigate} className="link-draw">
                {product.name}
              </Link>
            </h3>
            <p className="figures shrink-0 text-[0.9375rem] font-semibold">{formatPrice(line.lineTotal)}</p>
          </div>
          <p className="body-sm mt-0.5 text-ink-soft">
            {selection.length > 0 ? selection.join(", ") : product.subtitle}
          </p>
          <div className="mt-auto flex items-end justify-between gap-4 pt-3">
            {stepper}
            {removeButton}
          </div>
        </div>
      </li>
    );
  }

  return (
    <li
      className={cx(
        "grid grid-cols-[6rem_minmax(0,1fr)_auto] grid-rows-[auto_1fr] gap-x-5 border-t border-line py-5 first:border-t-0",
        "md:grid-cols-[6.5rem_minmax(0,1fr)_8.25rem_5.5rem] md:gap-x-6 md:py-6",
      )}
    >
      <div className="row-span-2">{thumbnail}</div>

      <div className="col-start-2 row-start-1 min-w-0 md:row-span-2">
        <h2 className="title-sans md:text-[1rem]">
          <Link href={href} className="link-draw">
            {product.name}
          </Link>
        </h2>
        <p className="body-sm mt-1.5 text-ink-soft">{product.subtitle}</p>
        {selection.map((entry) => (
          <p key={entry} className="body-sm text-ink-soft">
            {entry}
          </p>
        ))}
      </div>

      <div
        className={cx(
          "col-span-2 col-start-2 row-start-2 flex items-end justify-between gap-4 pt-4",
          "md:col-span-1 md:col-start-3 md:row-span-2 md:row-start-1 md:flex-col md:items-start md:justify-start md:gap-1 md:pt-0",
        )}
      >
        {stepper}
        {removeButton}
      </div>

      <div className="col-start-3 row-start-1 text-right md:col-start-4 md:row-span-2">
        <p className="figures text-[0.9375rem] font-semibold md:flex md:h-11 md:items-center md:justify-end">
          {formatPrice(line.lineTotal)}
        </p>
        {line.quantity > 1 ? (
          <p className="figures body-sm text-ink-soft md:-mt-1.5">{formatPrice(product.price)} each</p>
        ) : null}
      </div>
    </li>
  );
}

/**
 * Removing a line destroys the button that was pressed, and the browser would
 * drop focus to <body>. This sends it to the next line's "Remove" (or the
 * previous one, or — once the bag is empty — the empty-state action).
 */
export function useRemoveLine(containerRef: RefObject<HTMLElement | null>): (line: CartLineView) => void {
  const { lines, remove } = useCart();
  const pendingIndex = useRef<number | null>(null);
  const lineCount = lines.length;

  useEffect(() => {
    const index = pendingIndex.current;
    if (index === null) return;
    pendingIndex.current = null;
    const container = containerRef.current;
    if (container === null) return;
    const buttons = container.querySelectorAll<HTMLElement>("[data-bag-remove]");
    const target =
      buttons.length > 0
        ? buttons[Math.min(index, buttons.length - 1)]
        : (container.querySelector<HTMLElement>("[data-bag-empty-action]") ?? container);
    target.focus();
  }, [lineCount, containerRef]);

  return useCallback(
    (line: CartLineView) => {
      pendingIndex.current = lines.findIndex((candidate) => candidate.id === line.id);
      remove(line.id);
    },
    [lines, remove],
  );
}
