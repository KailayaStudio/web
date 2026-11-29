"use client";

import type { MouseEvent } from "react";
import { cx } from "@/lib/format";
import type { ProductSummary } from "@/lib/types";
import { useCart } from "./cart-provider";
import { splitOptionValue } from "./option-label";

/** "US 5", "US 6" and so on give "US": a word every label opens with, shown once instead of six times. */
function sharedLead(labels: string[]): string | null {
  if (labels.length < 4) return null;
  const lead = labels[0].split(" ")[0];
  if (lead === labels[0]) return null;
  return labels.every((label) => label.startsWith(`${lead} `)) ? lead : null;
}

const cellClass =
  "eyebrow-sm figures grid h-11 place-items-center text-ink transition-colors duration-300 ease-soft " +
  "hover:bg-ink hover:text-bone focus-visible:outline-offset-[-4px]";

/**
 * A strip along the bottom edge of a product card's photograph, for mouse and
 * trackpad only. A piece without options gets one "Quick add" button; a piece
 * with a single option shows its values, and choosing one adds it. A piece
 * with more than one option has no strip — that choice belongs on its page.
 *
 * Place it as a direct child of the card's `relative` image box, as a sibling
 * of the card link (never inside the anchor). It appears when that box — or an
 * ancestor carrying `group` — is hovered, and when one of its buttons takes
 * keyboard focus.
 */
export function QuickAdd({ product, className }: { product: ProductSummary; className?: string }) {
  const { add } = useCart();
  if (product.options.length > 1) return null;
  const option = product.options.length === 1 ? product.options[0] : null;

  // Belt and braces: even if a card nests this inside its link, a press here must not follow it.
  const swallow = (event: MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const labels = option?.values.map((value) => splitOptionValue(value).primary) ?? [];
  const lead = sharedLead(labels);

  return (
    <div
      onClick={swallow}
      className={cx(
        "absolute inset-x-0 bottom-0 z-10 hidden pointer-fine:block",
        "translate-y-1 opacity-0 transition duration-300 ease-soft",
        "group-hover:translate-y-0 group-hover:opacity-100",
        "[:hover>&]:translate-y-0 [:hover>&]:opacity-100",
        "has-focus-visible:translate-y-0 has-focus-visible:opacity-100",
        className,
      )}
    >
      <div className="@container bg-paper/[0.92]">
        {option === null ? (
          <button
            type="button"
            aria-label={`Quick add: ${product.name}`}
            onClick={(event) => {
              swallow(event);
              add(product.slug);
            }}
            className={cx(cellClass, "w-full")}
          >
            Quick add
          </button>
        ) : (
          <div
            role="group"
            aria-label={`Quick add: ${product.name}, choose ${option.name.toLowerCase()}`}
            className="flex items-stretch"
          >
            <span
              aria-hidden="true"
              className="eyebrow-sm hidden shrink-0 items-center pl-4 pr-3 text-ink-soft @[17rem]:flex"
            >
              Quick add
            </span>
            {lead !== null ? (
              <span aria-hidden="true" className="eyebrow-sm flex shrink-0 items-center pl-3 pr-1 text-ink-soft">
                {lead}
              </span>
            ) : null}
            {option.values.map((value, index) => (
              <button
                key={value}
                type="button"
                aria-label={`${value}: add ${product.name} to bag`}
                onClick={(event) => {
                  swallow(event);
                  add(product.slug, { [option.name]: value });
                }}
                className={cx(cellClass, "min-w-0 flex-1 px-1")}
              >
                {lead !== null ? labels[index].slice(lead.length + 1) : labels[index]}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
