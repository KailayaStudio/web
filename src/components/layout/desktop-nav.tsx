"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { IconChevronDown } from "@/components/icons/ui";
import { cx } from "@/lib/format";
import { sectionForPath, sectionLinks } from "./nav";

type MenuId = "shop" | "collections" | "symbols";

interface DesktopNavProps {
  /** Server-rendered contents of the three panels. */
  shopPanel: ReactNode;
  collectionsPanel: ReactNode;
  symbolsPanel: ReactNode;
  className?: string;
}

/** Hover intent: long enough that sweeping across the bar opens nothing. */
const OPEN_DELAY = 140;
/** Moving between the two triggers while a panel is already open. */
const SWITCH_DELAY = 90;
/** Grace period on leaving, so a diagonal path from trigger to panel never closes it. */
const CLOSE_DELAY = 260;

const menus: Array<{ id: MenuId; label: string }> = [
  { id: "shop", label: "Shop" },
  { id: "collections", label: "Collections" },
  { id: "symbols", label: "Symbols" },
];

// The hit area is the full height of the header; the underline and the focus ring sit on the label.
// 13px tracked capitals in the sans, as boutique storefronts set their top navigation.
const itemClass =
  "group flex h-full items-center text-[0.8125rem] leading-none font-semibold tracking-[0.08em] text-ink uppercase outline-hidden";
const labelClass =
  "link-draw py-1.5 group-hover:bg-[length:100%_1px] group-focus-visible:outline group-focus-visible:outline-offset-[5px] group-focus-visible:outline-forest-900";

/**
 * Primary navigation for wide screens.
 *
 * `usePathname()` is unknown while Next prerenders the shell of a dynamic route, so the
 * component that reads it sits under <Suspense>; the fallback is the same navigation
 * without an active section, never an empty bar.
 */
export function DesktopNav(props: DesktopNavProps) {
  return (
    // While the pathname is unknown the prerendered HTML holds both trees (the fallback, and
    // the resolved one waiting to be swapped in), so the fallback's ids carry their own suffix.
    <Suspense fallback={<DesktopNavView {...props} pathname={null} idSuffix="-shell" />}>
      <DesktopNavWithPathname {...props} />
    </Suspense>
  );
}

function DesktopNavWithPathname(props: DesktopNavProps) {
  const pathname = usePathname();
  return <DesktopNavView {...props} pathname={pathname} />;
}

function DesktopNavView({
  shopPanel,
  collectionsPanel,
  symbolsPanel,
  className,
  pathname,
  idSuffix = "",
}: DesktopNavProps & { pathname: string | null; idSuffix?: string }) {
  const baseId = `${useId()}${idSuffix}`;
  // The open menu remembers the pathname it was opened on: once the route changes it no
  // longer matches, so the menu is closed by derivation — no effect, no stale panel.
  const [menu, setMenu] = useState<{ id: MenuId; pinned: boolean; pathname: string | null } | null>(null);
  const current = menu && menu.pathname === pathname ? menu : null;
  const open = current?.id ?? null;
  const section = sectionForPath(pathname);

  const timers = useRef<{ show?: number; hide?: number }>({});
  const navRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<Record<MenuId, HTMLButtonElement | null>>({ shop: null, collections: null, symbols: null });

  const clearTimers = useCallback(() => {
    window.clearTimeout(timers.current.show);
    window.clearTimeout(timers.current.hide);
  }, []);

  const show = (id: MenuId, byClick: boolean) => {
    clearTimers();
    setMenu({ id, pinned: byClick, pathname });
  };

  const hide = useCallback(() => {
    clearTimers();
    setMenu(null);
  }, [clearTimers]);

  const scheduleShow = (id: MenuId) => {
    clearTimers();
    if (open === id) return;
    timers.current.show = window.setTimeout(
      () => setMenu({ id, pinned: false, pathname }),
      open ? SWITCH_DELAY : OPEN_DELAY,
    );
  };

  const scheduleHide = () => {
    clearTimers();
    timers.current.hide = window.setTimeout(() => setMenu(null), CLOSE_DELAY);
  };

  useEffect(() => clearTimers, [clearTimers]);

  // While a panel is open: Escape closes it from anywhere, and so does a press outside.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const focusInside = navRef.current?.contains(document.activeElement) ?? false;
      hide();
      if (focusInside) triggerRefs.current[open]?.focus();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) hide();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, hide]);

  const panels: Record<MenuId, ReactNode> = { shop: shopPanel, collections: collectionsPanel, symbols: symbolsPanel };

  return (
    <nav ref={navRef} aria-label="Primary" className={cx("h-full", className)}>
      {/* A quiet veil over the page while a panel is open. It never takes the pointer. */}
      <div
        aria-hidden="true"
        className={cx(
          "pointer-events-none absolute inset-x-0 top-full h-dvh bg-forest-950/15 transition-opacity duration-500 ease-soft",
          open ? "opacity-100" : "opacity-0",
        )}
      />

      <ul className="flex h-full items-stretch gap-x-7 2xl:gap-x-10">
        {menus.map(({ id, label }) => {
          const isOpen = open === id;
          const panelId = `${baseId}-${id}`;
          return (
            <li
              key={id}
              className="flex"
              onBlur={(event) => {
                // Focus has left this trigger and its panel (but not the whole window).
                if (!isOpen || !document.hasFocus()) return;
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) hide();
              }}
            >
              <button
                type="button"
                ref={(node) => {
                  triggerRefs.current[id] = node;
                }}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className={itemClass}
                onClick={() => (isOpen && current?.pinned ? hide() : show(id, true))}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") scheduleShow(id);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse") scheduleHide();
                }}
              >
                <span className={labelClass} data-active={isOpen || section === id}>
                  {label}
                </span>
                {/* Only the items that open a menu carry the chevron; it turns over while open. */}
                <IconChevronDown
                  className={cx(
                    "ml-1 size-3.5 shrink-0 transition-transform duration-300 ease-soft",
                    isOpen && "rotate-180",
                  )}
                />
              </button>

              <div
                id={panelId}
                tabIndex={-1}
                className={cx(
                  "absolute inset-x-0 top-full border-y border-line bg-paper outline-hidden",
                  isOpen
                    ? "visible translate-y-0 opacity-100 [transition:opacity_300ms_var(--ease-soft),translate_300ms_var(--ease-soft)]"
                    : "pointer-events-none invisible -translate-y-1 opacity-0 [transition:opacity_200ms_var(--ease-soft),translate_200ms_var(--ease-soft),visibility_0s_linear_200ms]",
                )}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") clearTimers();
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse") scheduleHide();
                }}
                onClick={(event) => {
                  // Following any link in the panel closes it.
                  if ((event.target as Element).closest("a")) hide();
                }}
              >
                {panels[id]}
              </div>
            </li>
          );
        })}

        {sectionLinks.map((link) => (
          <li key={link.href} className="flex">
            <Link
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={itemClass}
            >
              <span className={labelClass} data-active={section === link.id}>
                {link.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
