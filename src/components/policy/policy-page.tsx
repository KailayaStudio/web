import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { cx } from "@/lib/format";
import { HelpClosing } from "./help-closing";
import { InPageChips, PolicyChipNav, PolicySideNav, type InPageLink } from "./policy-nav";

export interface PolicyPageProps {
  /** Sets the eyebrow: "Help" or "Legal". */
  kind: "help" | "legal";
  /** This page's route, e.g. "/care" — marks it in the navigation and closes the breadcrumb trail. */
  path: string;
  /** The h1. */
  title: string;
  /** Name in the breadcrumb trail, when it differs from the title. */
  crumb?: string;
  /** One line under the title. */
  standfirst: ReactNode;
  /** Printed under the standfirst (legal pages). */
  lastUpdated?: string;
  /** The page's sections, for the in-page links. */
  sections?: InPageLink[];
  /**
   * A module set full width between the page header and the two columns — the material
   * tiles of the care guide, for instance. When present it carries the in-page navigation on
   * small screens, so the row of section links is left out there.
   */
  lead?: ReactNode;
  /**
   * A summary set in a sticky right-hand rail beside the reading column on wide screens, and
   * above it on narrower ones — the "In short" of a legal page, the status of the shop.
   */
  rail?: ReactNode;
  /** `wide`: the rail is extra furniture, shown only where there is room beside the column. */
  railOn?: "all" | "wide";
  children: ReactNode;
}

/**
 * The one template shared by the help and legal pages: a compact sand header (trail,
 * eyebrow, title, standfirst), an optional full-width lead module, then two columns — the
 * sticky side navigation and the reading column — and the "Still have a question?" close.
 */
export function PolicyPage({
  kind,
  path,
  title,
  crumb,
  standfirst,
  lastUpdated,
  sections = [],
  lead,
  rail,
  railOn = "all",
  children,
}: PolicyPageProps) {
  return (
    <>
      <header className="bg-sand">
        <div className="shell pt-3 pb-6 lg:pt-4 lg:pb-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: crumb ?? title, href: path },
            ]}
          />
          <p className="eyebrow mt-3 text-gold-700 lg:mt-4">{kind === "help" ? "Help" : "Legal"}</p>
          <h1 className="display-xl mt-2.5">{title}</h1>
          <p className="body-lg mt-3 max-w-[72ch] text-ink-soft">{standfirst}</p>
          {lastUpdated ? (
            <p className="eyebrow-sm figures mt-4 text-ink-soft">
              Last updated <time>{lastUpdated}</time>
            </p>
          ) : null}
          <PolicyChipNav current={path} className="mt-5 lg:hidden" />
        </div>
      </header>

      {lead ? <div className="shell mt-6 lg:mt-8">{lead}</div> : null}

      <div className="shell grid gap-x-14 pt-6 pb-14 lg:grid-cols-[13.5rem_minmax(0,1fr)] lg:pt-10 lg:pb-20 xl:gap-x-20">
        <aside className="hidden lg:block">
          <div className="sticky top-[calc(var(--header-h)+2rem)] max-h-[calc(100dvh-var(--header-h)-3rem)] overflow-y-auto overscroll-contain pb-4">
            <PolicySideNav current={path} sections={sections} />
          </div>
        </aside>

        <div className="min-w-0">
          {lead ? null : <InPageChips sections={sections} className="-mt-2 mb-8 lg:hidden" />}
          {rail ? (
            <div className="grid gap-x-12 xl:grid-cols-[minmax(0,1fr)_19rem] 2xl:gap-x-16">
              <div
                className={cx(
                  "mb-10 xl:col-start-2 xl:row-start-1 xl:mb-0",
                  railOn === "wide" && "hidden xl:block",
                )}
              >
                <div className="xl:sticky xl:top-[calc(var(--header-h)+2rem)]">{rail}</div>
              </div>
              <div className="min-w-0 xl:col-start-1 xl:row-start-1">{children}</div>
            </div>
          ) : (
            children
          )}
        </div>
      </div>

      <HelpClosing />
    </>
  );
}

/**
 * One section of the reading column: a ruled top, an h2 in `display-md`, then its content.
 * The first section of a page drops the rule.
 */
export function PolicySection({
  id,
  title,
  eyebrow,
  ruled = true,
  children,
  className,
}: {
  id: string;
  title: ReactNode;
  eyebrow?: string;
  /** A hairline above the section (never above the first). Off where the content brings its own rules. */
  ruled?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cx(
        ruled ? "border-t border-line pt-8 first-of-type:border-t-0 first-of-type:pt-0" : "",
        "[&+&]:mt-10 lg:[&+&]:mt-12",
        className,
      )}
    >
      {eyebrow ? <p className="eyebrow-sm mb-2 text-gold-700">{eyebrow}</p> : null}
      <h2 id={`${id}-title`} className="display-md">
        {title}
      </h2>
      {children}
    </section>
  );
}
