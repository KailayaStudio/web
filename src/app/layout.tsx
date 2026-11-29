import type { Metadata, Viewport } from "next";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { CartProvider } from "@/components/cart/cart-provider";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { JsonLd } from "@/components/seo/json-ld";
import { getProductSummaries } from "@/lib/catalog";
import { organizationJsonLd, rootMetadata, websiteJsonLd } from "@/lib/seo";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = rootMetadata;

export const viewport: Viewport = {
  themeColor: "#0e2a1f",
  // Lets fixed bars (the product page's mobile buy bar, the bag drawer's footer) pad
  // themselves with env(safe-area-inset-*) on phones with a home indicator or notch.
  viewportFit: "cover",
};

/**
 * Every route must be produced in full at build time: any request-time server work
 * anywhere in the app (cookies, headers, server `searchParams`, uncached fetches) fails
 * the build instead of quietly turning a page dynamic.
 */
export const ensureStatic = "navigation";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // `--announce-h` is raised on phones, where an announcement wraps to two lines (see
    // <AnnouncementBar>). It is `!important` because globals.css sets the variable outside
    // any cascade layer, which would otherwise outrank a utility class.
    <html
      lang="en"
      className={`${fontVariables} max-sm:[--announce-h:2.75rem]!`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks the document as scripted before first paint; <Reveal> depends on it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="on-dark eyebrow fixed top-3 left-3 z-[100] -translate-y-[calc(100%+1.5rem)] bg-forest-900 px-6 py-4 text-bone transition-transform duration-300 ease-soft focus:translate-y-0"
        >
          Skip to content
        </a>

        <CartProvider products={getProductSummaries()}>
          <AnnouncementBar />
          <Header />
          <main id="main" tabIndex={-1} className="flex-1 outline-hidden">
            {children}
          </main>
          <Footer />
          <CartDrawer />
        </CartProvider>

        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      </body>
    </html>
  );
}
