/**
 * Site-wide configuration. Anything a non-developer might want to change
 * (name, URL, contact details, commerce switches) lives here.
 */

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.kailaya.com").replace(/\/$/, "");

export const site = {
  /** Brand name as written in running text. */
  name: "Kailaya",
  /** Legal / studio name. */
  legalName: "Kailaya Studio",
  wordmark: "KAILAYA",
  tagline: "Ancient Wisdom. Inner Power.",
  description:
    "Kailaya makes jewelry and objects rooted in Eastern symbolism — jade, taiji, lotus, the auspicious cloud — designed for modern life and made to carry meaning.",
  url: siteUrl,
  locale: "en_US",
  currency: "USD",

  /** Replace with real details before launch. Empty values are hidden in the UI. */
  contact: {
    email: "hello@kailaya.com",
  },
  social: {
    instagram: "",
    pinterest: "",
    tiktok: "",
  },

  commerce: {
    /**
     * Checkout is not wired up yet. While false, the bag works but the checkout
     * button is disabled and structured data reports products as not yet orderable.
     */
    checkoutEnabled: false,
  },

  /** Rotating lines in the bar above the header. Keep each under ~60 characters. */
  announcements: [
    "The Founding Collection — thirty-six pieces, six traditions",
    "Every piece arrives with its story and a blessing card",
  ],
} as const;

/**
 * Whether the newsletter sign-up is connected to a mailing service. It is NOT:
 * src/app/api/subscribe/route.ts validates each address and then discards it. While this is
 * false, the sign-up form says plainly that addresses cannot be saved yet, and the privacy
 * notice and the FAQ say so too. Flip it in the same change that connects a provider (and
 * name the provider in `MAILING_PROVIDER`, src/content/policies.ts).
 *
 * Typed as a plain boolean so both branches everywhere keep compiling when it is flipped.
 */
export const MAILING_LIST_CONNECTED: boolean = false;

export function absoluteUrl(path = "/"): string {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
