import Link from "next/link";
import { useId } from "react";
import { site } from "@/lib/site";

/**
 * Typed as a plain boolean on purpose: `site` is declared `as const`, and both
 * branches below must keep compiling when the flag is flipped in src/lib/site.ts.
 */
const checkoutEnabled: boolean = site.commerce.checkoutEnabled;

/**
 * The checkout button, wherever the bag offers one (drawer and bag page).
 *
 * While `site.commerce.checkoutEnabled` is false this is a real disabled
 * button with its explanation beneath. Flip the flag and it becomes a link.
 */
export function CheckoutAction({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const noteId = useId();

  if (checkoutEnabled) {
    // TODO(checkout): `/checkout` does not exist yet. When the commerce backend is wired up,
    // either build that route or replace this href with the hosted checkout URL the backend
    // returns for the current bag (and send the bag lines with it).
    return (
      <div className={className}>
        <Link href="/checkout" className="btn btn-primary btn-block" onClick={onNavigate}>
          Checkout
        </Link>
      </div>
    );
  }

  return (
    <div className={className}>
      <button type="button" disabled aria-describedby={noteId} className="btn btn-primary btn-block">
        Checkout
      </button>
      <p id={noteId} className="body-sm mt-3 text-center text-ink-soft">
        Checkout is opening soon.
      </p>
    </div>
  );
}
