import { cx, formatPrice } from "@/lib/format";

/** A price in whole US dollars, set in tabular lining figures: $98. */
export function Price({ amount, className }: { amount: number; className?: string }) {
  return <span className={cx("figures", className)}>{formatPrice(amount)}</span>;
}
