"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Suspense,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import { IconClose, IconMenu, IconMinus, IconPlus } from "@/components/icons/ui";
import { cx } from "@/lib/format";
import { site } from "@/lib/site";
import { helpLinks, sectionForPath, sectionLinks } from "./nav";

export interface MobileNavGroup {
  id: string;
  title: string;
  /** The links of the group, server-rendered (see <DrawerLinks>). */
  content: ReactNode;
}

interface MobileNavProps {
  /** The three shop axes, each an accordion. The first one starts open. */
  groups: MobileNavGroup[];
  /** The logo, server-rendered, repeated at the top of the drawer. */
  logo: ReactNode;
  className?: string;
}

/** Must match the breakpoint at which the header swaps the menu button for the full navigation. */
const DESKTOP_QUERY = "(min-width: 80rem)";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Top-level rows: tracked capitals in the sans, like the desktop navigation. */
const sectionClass =
  "flex min-h-14 items-center text-[0.8125rem] leading-tight font-semibold tracking-[0.08em] uppercase";

/**
 * The menu button and its drawer, for phones and tablets.
 *
 * As in <DesktopNav>, the part that reads `usePathname()` sits under <Suspense> and the
 * fallback is the same component without a pathname.
 */
export function MobileNav(props: MobileNavProps) {
  return (
    // Both trees can sit in the prerendered HTML at once (see <DesktopNav>): distinct ids.
    <Suspense fallback={<MobileNavView {...props} pathname={null} idSuffix="-shell" />}>
      <MobileNavWithPathname {...props} />
    </Suspense>
  );
}

function MobileNavWithPathname(props: MobileNavProps) {
  const pathname = usePathname();
  return <MobileNavView {...props} pathname={pathname} />;
}

function MobileNavView({
  groups,
  logo,
  className,
  pathname,
  idSuffix = "",
}: MobileNavProps & { pathname: string | null; idSuffix?: string }) {
  const baseId = `${useId()}${idSuffix}`;
  // Opened "at" a pathname: a route change closes the drawer by derivation.
  const [openedAt, setOpenedAt] = useState<{ pathname: string | null } | null>(null);
  const isOpen = openedAt !== null && openedAt.pathname === pathname;
  const [expanded, setExpanded] = useState<string | null>(groups[0]?.id ?? null);
  const section = sectionForPath(pathname);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback((returnFocus = true) => {
    setOpenedAt(null);
    if (returnFocus) triggerRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    // Lock the page behind the drawer.
    const root = document.documentElement;
    const { overflow, paddingRight } = root.style;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    if (scrollbarWidth > 0) root.style.paddingRight = `${scrollbarWidth}px`;

    closeRef.current?.focus({ preventScroll: true });

    // If the window grows into the desktop layout, the drawer has no trigger any more.
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => {
      if (desktop.matches) setOpenedAt(null);
    };
    desktop.addEventListener("change", onChange);

    return () => {
      root.style.overflow = overflow;
      root.style.paddingRight = paddingRight;
      desktop.removeEventListener("change", onChange);
    };
  }, [isOpen]);

  // Escape closes; Tab stays inside the dialog.
  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close();
      return;
    }
    if (event.key !== "Tab" || !panelRef.current) return;

    const stops = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
      (element) => !element.closest("[inert]"),
    );
    if (stops.length === 0) return;
    const first = stops[0];
    const last = stops[stops.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && (active === first || !panelRef.current.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || !panelRef.current.contains(active))) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div className={className}>
      <button
        type="button"
        ref={triggerRef}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={`${baseId}-drawer`}
        onClick={() => setOpenedAt({ pathname })}
        className="-ml-3 inline-flex h-11 min-w-11 items-center justify-center gap-3 px-3 text-ink"
      >
        <IconMenu className="size-[1.375rem]" />
        {/* Spelled out where there is room for it; the icon alone on phones. */}
        <span className="text-[0.8125rem] leading-none font-semibold tracking-[0.08em] uppercase max-md:sr-only">
          Menu
        </span>
      </button>

      {/*
        Closed, the drawer is off-canvas and `inert`: out of the tab order, the accessibility
        tree and hit-testing. It is deliberately NOT hidden with `visibility` — that property
        is inherited and transitions per element (the global reduced-motion rule gives every
        element a 0.01ms transition), so at the instant the drawer opens its controls would
        still compute as hidden and the focus() call above would silently do nothing.
      */}
      <div className={cx("fixed inset-0 z-50", !isOpen && "pointer-events-none")} inert={!isOpen}>
        <div
          aria-hidden="true"
          onClick={() => close()}
          className={cx(
            "absolute inset-0 bg-forest-950/45 transition-opacity duration-500 ease-soft",
            isOpen ? "opacity-100" : "opacity-0",
          )}
        />

        <div
          ref={panelRef}
          id={`${baseId}-drawer`}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          onKeyDown={onKeyDown}
          onClick={(event) => {
            // Following any link closes the drawer; focus goes with the new page, not back to the button.
            if ((event.target as Element).closest("a")) close(false);
          }}
          className={cx(
            "absolute inset-y-0 left-0 flex w-full max-w-[27rem] flex-col bg-bone transition-transform duration-500 ease-soft",
            isOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="grid h-(--header-h-compact) shrink-0 grid-cols-[1fr_auto_1fr] items-center border-b border-line px-(--shell-pad)">
            <button
              type="button"
              ref={closeRef}
              onClick={() => close()}
              className="-ml-3 grid size-11 place-items-center text-ink"
            >
              <IconClose className="size-[1.375rem]" />
              <span className="sr-only">Close menu</span>
            </button>
            {logo}
          </div>

          <nav aria-label="Primary" className="flex-1 overflow-y-auto overscroll-contain px-(--shell-pad) pb-10">
            <ul>
              {groups.map(({ id, title, content }) => {
                const isExpanded = expanded === id;
                const buttonId = `${baseId}-${id}-button`;
                const regionId = `${baseId}-${id}-region`;
                return (
                  <li key={id} className="border-b border-line">
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isExpanded}
                      aria-controls={regionId}
                      onClick={() => setExpanded(isExpanded ? null : id)}
                      className={cx(sectionClass, "w-full justify-between gap-6 text-left")}
                    >
                      {title}
                      {isExpanded ? (
                        <IconMinus className="size-4 shrink-0 text-ink-soft" />
                      ) : (
                        <IconPlus className="size-4 shrink-0 text-ink-soft" />
                      )}
                    </button>
                    <div
                      id={regionId}
                      role="region"
                      aria-labelledby={buttonId}
                      inert={!isExpanded}
                      className={cx(
                        "grid transition-[grid-template-rows,opacity] duration-500 ease-soft",
                        isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">{content}</div>
                    </div>
                  </li>
                );
              })}

              <li className="border-b border-line">
                <Link
                  href="/collections"
                  aria-current={pathname === "/collections" ? "page" : undefined}
                  className={sectionClass}
                >
                  <span className="link-draw" data-active={section === "collections"}>
                    Collections
                  </span>
                </Link>
              </li>
              {sectionLinks.map((link) => (
                <li key={link.href} className="border-b border-line">
                  <Link
                    href={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className={sectionClass}
                  >
                    <span className="link-draw" data-active={section === link.id}>
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <ul className="mt-6 grid grid-cols-2 gap-x-6">
              {helpLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="eyebrow flex min-h-11 items-center text-ink-soft">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-6 font-display text-[1.0625rem] text-ink-soft italic">{site.tagline}</p>
          </nav>
        </div>
      </div>
    </div>
  );
}
