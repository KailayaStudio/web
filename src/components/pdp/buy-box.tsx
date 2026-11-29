"use client";

import { useEffect, useRef, useState } from "react";
import { AddToBag } from "@/components/cart/add-to-bag";
import { withArticle } from "@/components/cart/option-label";
import { cx, formatPrice } from "@/lib/format";
import type { ProductSummary } from "@/lib/types";

/**
 * The purchase form, plus — on phones — a bar that rises from the bottom edge once
 * the form has scrolled away above the screen: name, price and one button.
 *
 * The bar does not keep a second copy of the form's state. Its button submits the
 * real form, so the form's own rules apply: with every option chosen the piece goes
 * into the bag; with one missing, the form is brought into view and asks for it.
 * The bar only reads whether each option group has a choice, to word its button.
 */
export function BuyBox({ product, className }: { product: ProductSummary; className?: string }) {
  const formRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [complete, setComplete] = useState(product.options.length === 0);

  // The bar is up while the form's button is above the screen (hidden under the sticky
  // header or further) and the site footer is not yet in view — so nothing at the very end
  // of the page is covered. Measured on scroll rather than with an IntersectionObserver,
  // which misses a jump straight from below the form to above it (or back, to the top).
  useEffect(() => {
    const element = formRef.current;
    if (!element) return;
    // The root layout's header and footer (a page's own <footer>s sit deeper than these).
    const header = document.querySelector("body > header");
    const footer = document.querySelector("body > footer");
    let frame = 0;
    const measure = () => {
      frame = 0;
      const ceiling = header?.getBoundingClientRect().bottom ?? 0;
      const past = element.getBoundingClientRect().bottom < ceiling;
      const footerInView = footer ? footer.getBoundingClientRect().top < window.innerHeight : false;
      setShown(past && !footerInView);
    };
    const schedule = () => {
      if (frame === 0) frame = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Track whether every option group has a choice, from the form's own radio buttons.
  useEffect(() => {
    const element = formRef.current;
    if (!element || product.options.length === 0) return;
    const read = () => {
      const groups = Array.from(element.querySelectorAll('[role="radiogroup"]'));
      setComplete(groups.length > 0 && groups.every((group) => group.querySelector("input:checked") !== null));
    };
    read();
    element.addEventListener("change", read);
    return () => element.removeEventListener("change", read);
  }, [product.options.length]);

  const firstOption = product.options[0];
  const label = complete || !firstOption ? "Add to bag" : `Select ${withArticle(firstOption.name)}`;

  function submitFromBar() {
    const form = formRef.current?.querySelector("form");
    if (!form) return;
    if (!complete) {
      // Bring the choices into view first; the form then moves focus to the one still needed.
      formRef.current?.scrollIntoView({ block: "center", behavior: "instant" });
    }
    form.requestSubmit();
  }

  return (
    <>
      <div ref={formRef} className={className}>
        <AddToBag product={product} />
      </div>

      <div
        inert={!shown}
        aria-hidden={!shown}
        className={cx(
          "fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden",
          "transition-[translate,visibility] duration-500 ease-soft",
          shown ? "visible translate-y-0" : "invisible translate-y-full",
        )}
      >
        <div className="shell flex items-center gap-4 pt-3">
          <div className="min-w-0 flex-1">
            <p className="title-sans truncate">{product.name}</p>
            <p className="figures text-[0.875rem] font-semibold text-ink-soft">{formatPrice(product.price)}</p>
          </div>
          <button type="button" onClick={submitFromBar} className="btn btn-primary min-h-11 shrink-0 px-5">
            {label}
          </button>
        </div>
      </div>
    </>
  );
}
