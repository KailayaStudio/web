"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { IconCheck } from "@/components/icons/ui";
import { cx, formatPrice } from "@/lib/format";
import type { ProductOption, ProductSummary } from "@/lib/types";
import { useCart } from "./cart-provider";
import { splitOptionValue, withArticle } from "./option-label";
import { QuantityStepper } from "./quantity-stepper";

const columnsClass: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
  5: "grid-cols-5",
  6: "grid-cols-6",
};

/**
 * The product page's purchase form: one radio group per option, a quantity
 * stepper and the button.
 *
 * Nothing is preselected. Until every option has a value the button names the
 * one still needed ("Select a size"); pressing it then moves focus to that
 * group and says so in words, rather than doing nothing.
 */
export function AddToBag({ product, className }: { product: ProductSummary; className?: string }) {
  const { add } = useCart();
  const uid = useId();
  const [selection, setSelection] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [prompted, setPrompted] = useState(false);
  const [added, setAdded] = useState(false);
  const firstInputs = useRef(new Map<string, HTMLInputElement>());

  // "Added" reverts by itself. Written as an effect so the timer also survives the page
  // being hidden and shown again while it is kept alive in the background.
  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 2200);
    return () => window.clearTimeout(timer);
  }, [added]);

  const firstMissing: ProductOption | undefined = product.options.find((option) => !selection[option.name]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (firstMissing !== undefined) {
      setPrompted(true);
      firstInputs.current.get(firstMissing.name)?.focus();
      return;
    }
    add(product.slug, selection, quantity);
    setAdded(true);
    setQuantity(1);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={className}>
      {product.options.map((option, optionIndex) => {
        // Not the option's name: ids must not contain spaces.
        const groupId = `${uid}-option-${optionIndex}`;
        const selected = selection[option.name];
        const needsAnswer = prompted && selected === undefined;
        return (
          <div key={option.name} className="mb-8">
            <div className="flex items-baseline justify-between gap-6">
              <p className="flex min-w-0 items-baseline gap-3">
                <span id={`${groupId}-label`} className="eyebrow">
                  {option.name}
                </span>
                {selected !== undefined ? <span className="body-sm truncate text-ink-soft">{selected}</span> : null}
              </p>
              <Link href="/size-guide" className="link-text body-sm relative shrink-0 text-ink-soft after:absolute after:-inset-3 after:content-['']">
                Size guide
              </Link>
            </div>

            <div
              role="radiogroup"
              aria-labelledby={`${groupId}-label`}
              aria-describedby={option.hint ? `${groupId}-hint` : undefined}
              aria-required="true"
              aria-invalid={needsAnswer || undefined}
              className={cx("mt-3 grid gap-2", columnsClass[Math.min(option.values.length, 6)])}
            >
              {option.values.map((value, index) => {
                const { primary, secondary } = splitOptionValue(value);
                return (
                  <label key={value} className="relative block">
                    <input
                      ref={
                        index === 0
                          ? (node) => {
                              if (node) firstInputs.current.set(option.name, node);
                              else firstInputs.current.delete(option.name);
                            }
                          : undefined
                      }
                      type="radio"
                      name={groupId}
                      value={value}
                      checked={selected === value}
                      onChange={() => setSelection((current) => ({ ...current, [option.name]: value }))}
                      className="peer sr-only"
                    />
                    <span
                      className={cx(
                        "flex h-full min-h-13 cursor-pointer flex-col items-center justify-center gap-1 border px-1.5 py-2 text-center",
                        "transition-colors duration-300 ease-soft hover:border-ink",
                        "peer-checked:border-ink peer-checked:bg-ink peer-checked:text-bone",
                        "peer-focus-visible:outline peer-focus-visible:outline-offset-[3px] peer-focus-visible:outline-forest-900",
                        needsAnswer ? "border-ink" : "border-line-strong",
                      )}
                    >
                      <span className="figures text-[0.8125rem] leading-none tracking-[0.03em]">{primary}</span>
                      {secondary !== null ? (
                        <span className="figures text-[0.6875rem] leading-none tracking-[0.03em] opacity-70">
                          {secondary}
                        </span>
                      ) : null}
                    </span>
                  </label>
                );
              })}
            </div>

            <div aria-live="polite">
              {needsAnswer ? <p className="body-sm mt-3 text-ink">Please select {withArticle(option.name)}.</p> : null}
            </div>
            {option.hint ? (
              <p id={`${groupId}-hint`} className="body-sm mt-3 text-ink-soft">
                {option.hint}
              </p>
            ) : null}
          </div>
        );
      })}

      <div className="flex flex-wrap gap-3">
        <QuantityStepper label="Quantity" value={quantity} onChange={setQuantity} />
        <button type="submit" className="btn btn-primary btn-block min-w-fit flex-1 px-5">
          {added ? (
            <>
              <IconCheck className="size-4" />
              Added
            </>
          ) : firstMissing !== undefined ? (
            `Select ${withArticle(firstMissing.name)}`
          ) : (
            <>
              Add to bag<span aria-hidden="true">—</span>
              <span className="figures">{formatPrice(product.price * quantity)}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
