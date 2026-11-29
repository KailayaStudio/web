import Link from "next/link";
import { useId } from "react";
import { Logo } from "@/components/brand/logo";
import { NewsletterForm } from "@/components/newsletter/newsletter-form";
import { site } from "@/lib/site";
import { discoverLinks, helpLinks, legalLinks, type NavLink } from "./nav";
import { getShopNav } from "./shop-nav";

/**
 * The copyright year is fixed when the module is evaluated (at build time), never read
 * during render — `new Date()` in a component is a prerender error under Cache Components.
 */
const COPYRIGHT_YEAR = new Date().getFullYear();

const socialLabels: Record<string, string> = {
  instagram: "Instagram",
  pinterest: "Pinterest",
  tiktok: "TikTok",
};

function FooterColumn({ title, links }: { title: string; links: NavLink[] }) {
  const titleId = useId();
  return (
    <div>
      <h3 id={titleId} className="eyebrow-sm text-gold-300">
        {title}
      </h3>
      <ul aria-labelledby={titleId} className="mt-3 md:mt-4">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group inline-flex min-h-11 items-center text-bone/75 transition-colors duration-300 ease-soft hover:text-bone md:min-h-0 md:py-1"
            >
              <span className="link-draw group-hover:bg-[length:100%_1px]">{link.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const nav = getShopNav();
  // Only the profiles that have actually been filled in (src/lib/site.ts).
  const social = Object.entries(site.social as Record<string, string>).filter(([, url]) => url.trim() !== "");

  return (
    <footer className="on-dark bg-forest-900 text-bone">
      <div className="shell">
        {/* The invitation */}
        <section
          aria-labelledby="footer-letters"
          className="grid gap-x-8 gap-y-7 pt-12 pb-10 lg:grid-cols-12 lg:items-end lg:pt-14 lg:pb-12"
        >
          <div className="lg:col-span-5">
            <span aria-hidden="true" className="block h-px w-12 bg-gold-400" />
            <h2 id="footer-letters" className="display-md mt-5">
              Letters from the house
            </h2>
            <p className="mt-3 max-w-[44ch] text-bone/75">
              New pieces, and the stories behind the symbols they carry. Written only when there is something
              worth saying.
            </p>
          </div>
          <NewsletterForm tone="dark" className="lg:col-span-6 lg:col-start-7" />
        </section>

        {/* Link columns */}
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-8 gap-y-9 border-t border-line-light py-10 md:grid-cols-4 lg:py-12"
        >
          <FooterColumn title="Shop" links={[...nav.categories, { label: "All pieces", href: "/shop" }]} />
          <FooterColumn title="Collections" links={nav.collections} />
          <FooterColumn title="Discover" links={discoverLinks} />
          <FooterColumn title="Help" links={helpLinks} />
        </nav>

        {/* The mark */}
        <div className="flex flex-col items-center border-t border-line-light pt-10 pb-9 text-center lg:pt-12 lg:pb-10">
          <Link href="/" aria-label={`${site.name} — home`} className="block text-gold-400">
            <Logo variant="stacked" decorative className="h-24 w-auto lg:h-28" />
          </Link>
          <p className="mt-4 font-display text-[1.0625rem] leading-snug text-bone/80 italic">{site.tagline}</p>
        </div>

        {/* Small print */}
        <div className="eyebrow-sm flex flex-col gap-y-3 border-t border-line-light py-6 text-bone/65 sm:flex-row sm:items-center sm:justify-between">
          <p className="figures">
            © {COPYRIGHT_YEAR} {site.legalName}
          </p>
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-1">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center transition-colors duration-300 ease-soft hover:text-bone sm:min-h-0 sm:py-2"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {social.map(([key, url]) => (
              <li key={key}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center transition-colors duration-300 ease-soft hover:text-bone sm:min-h-0 sm:py-2"
                >
                  {socialLabels[key] ?? key}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
