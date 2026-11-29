"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useId, useRef } from "react";
import { IconClose } from "@/components/icons/ui";
import { cx, formatPrice } from "@/lib/format";
import { BagLine, useRemoveLine } from "./bag-line";
import { BagAnnouncer, useBagDrawerId, useCart } from "./cart-provider";
import { CheckoutAction } from "./checkout-action";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]';

function focusableWithin(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (element) => element.tabIndex >= 0 && element.getClientRects().length > 0,
  );
}

/**
 * The root layout — and so this drawer — stays mounted across navigations, and
 * the page a customer leaves is kept alive but hidden. So the drawer closes
 * itself whenever the path changes (a link inside it, or the back button).
 * `usePathname()` has to sit under <Suspense> in shared chrome.
 */
function CloseOnNavigation({ close }: { close: () => void }) {
  const pathname = usePathname();
  const previous = useRef(pathname);
  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    close();
  }, [pathname, close]);
  return null;
}

/** The bag, as a panel from the right. Mounted once, in the root layout. */
export function CartDrawer() {
  const { lines, count, subtotal, hydrated, isOpen, close } = useCart();
  const drawerId = useBagDrawerId();
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const removeLine = useRemoveLine(panelRef);

  useEffect(() => {
    if (!isOpen) return;

    // Whatever opened the bag (header button, "Add to bag", a quick-add) gets focus back on close.
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const root = document.documentElement;
    const { overflow, paddingRight } = root.style;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    if (scrollbarWidth > 0) root.style.paddingRight = `${scrollbarWidth}px`;

    closeRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (panel === null) return;
      const focusable = focusableWithin(panel);
      if (focusable.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (!panel.contains(active) || active === panel) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      root.style.overflow = overflow;
      root.style.paddingRight = paddingRight;
      if (trigger !== null && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [isOpen, close]);

  const isEmpty = lines.length === 0;

  return (
    <>
      <Suspense fallback={null}>
        <CloseOnNavigation close={close} />
      </Suspense>

      <div
        className={cx(
          "fixed inset-0 z-[90] overflow-hidden transition-[visibility] duration-0",
          // Stay rendered for the length of the slide-out, then leave the page entirely.
          isOpen ? "visible delay-0" : "pointer-events-none invisible delay-500",
        )}
      >
        <div
          aria-hidden="true"
          onClick={close}
          className={cx(
            "absolute inset-0 touch-none bg-ink/40 transition-opacity duration-500 ease-soft",
            isOpen ? "opacity-100" : "opacity-0",
          )}
        />

        <div
          ref={panelRef}
          id={drawerId}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          tabIndex={-1}
          inert={!isOpen}
          className={cx(
            "absolute inset-y-0 right-0 flex w-full flex-col bg-paper text-ink outline-none sm:w-[28rem]",
            "transition-transform duration-500 ease-soft",
            // On a very short screen (a phone on its side) the whole panel scrolls instead of the list alone.
            "[@media(max-height:34rem)]:overflow-y-auto",
            isOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          <header className="flex h-(--header-h-compact) shrink-0 items-center justify-between gap-6 border-b border-line pl-6 pr-3 sm:pl-8 sm:pr-5">
            <div className="flex items-baseline gap-3">
              <h2 id={titleId} className="display-sm">
                Your bag
              </h2>
              {count > 0 ? (
                <p className="eyebrow-sm figures text-ink-soft">
                  {count} {count === 1 ? "item" : "items"}
                </p>
              ) : null}
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close bag"
              className="grid size-11 shrink-0 place-items-center transition-colors duration-300 ease-soft hover:text-forest-600 focus-visible:outline-offset-[-4px]"
            >
              <IconClose />
            </button>
          </header>

          <BagAnnouncer scope="drawer" />

          {/* Nothing below the title is prerendered: the bag is unknown until the browser has read
              it, and "Your bag is empty." has no business in the HTML of every page. */}
          {!hydrated ? null : isEmpty ? (
            <div className="flex flex-1 flex-col items-start px-6 pt-8 sm:px-8 sm:pt-10">
              <p className="text-ink-soft">Your bag is empty.</p>
              <Link href="/shop" data-bag-empty-action="" onClick={close} className="btn btn-outline mt-6">
                Explore the collection
              </Link>
            </div>
          ) : (
            <>
              <ul
                role="list"
                className={cx(
                  "flex-1 overflow-y-auto overscroll-contain px-6 sm:px-8",
                  "[@media(max-height:34rem)]:flex-none [@media(max-height:34rem)]:overflow-visible",
                )}
              >
                {lines.map((line) => (
                  <BagLine key={line.id} line={line} variant="drawer" onRemove={removeLine} onNavigate={close} />
                ))}
              </ul>

              <div className="shrink-0 border-t border-line px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 sm:px-8 sm:pb-8">
                <div className="flex items-baseline justify-between gap-6">
                  <p className="eyebrow">Subtotal</p>
                  <p className="figures text-[1.0625rem] font-semibold">{formatPrice(subtotal)}</p>
                </div>
                <p className="body-sm mt-1.5 text-ink-soft">Shipping and taxes are calculated at checkout.</p>
                <CheckoutAction className="mt-5" onNavigate={close} />
                <p className="mt-5 text-center">
                  <Link href="/cart" onClick={close} className="link-line">
                    View bag
                  </Link>
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
