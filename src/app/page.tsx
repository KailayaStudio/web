import type { Metadata } from "next";
import { AssuranceStrip } from "@/components/home/assurance-strip";
import { BrandBlock } from "@/components/home/brand-block";
import { CategoryTiles } from "@/components/home/category-tiles";
import { FeatureBanner } from "@/components/home/feature-banner";
import { Hero } from "@/components/home/hero";
import { ASSURANCES, getHomeContent } from "@/components/home/home-content";
import { IntentionTiles } from "@/components/home/intention-tiles";
import { JournalRow } from "@/components/home/journal-row";
import { ProductCarousel } from "@/components/home/product-carousel";
import { SymbolRow } from "@/components/home/symbol-row";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, itemListJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Jade & gold jewelry rooted in Eastern symbolism",
  description:
    "Bracelets, necklaces, rings and charms in jade, stone and gold vermeil, each made around a Taoist, Himalayan or Buddhist symbol and sent with its story. Shop by piece, intention or collection.",
  path: "/",
  image: "/images/editorial/hero-wide.webp",
});

export default function HomePage() {
  const home = getHomeContent();

  return (
    <>
      <Hero {...home.hero} />
      <AssuranceStrip items={ASSURANCES} />

      <ProductCarousel
        id="home-signature"
        title="Signature pieces"
        action={{ label: "View all", href: "/shop" }}
        products={home.signature}
        noun="signature pieces"
        className="pt-10 pb-14 lg:pt-12 lg:pb-[4.5rem]"
      />

      <CategoryTiles id="home-categories" title="Shop by category" tiles={home.categories} />

      <IntentionTiles
        id="home-intentions"
        title="What are you seeking?"
        action={{ label: "All intentions", href: "/intentions" }}
        tiles={home.intentions}
      />

      <FeatureBanner id="home-feature" {...home.banner} />

      <ProductCarousel
        id="home-gifts"
        title="Given with meaning"
        subtitle={home.giftSubtitle}
        action={{ label: "Shop gift sets", href: "/shop/gift-sets" }}
        products={home.gifts}
        noun="gifts"
        className="section-y"
      />

      <BrandBlock id="home-brand" {...home.brand} />

      <SymbolRow
        id="home-symbols"
        title="A language of symbols"
        action={{ label: "The glossary", href: "/symbols" }}
        symbols={home.symbols}
      />

      <JournalRow
        id="home-journal"
        title="From the journal"
        action={{ label: "All articles", href: "/journal" }}
        cards={home.journal}
      />

      <JsonLd data={itemListJsonLd("Signature pieces", home.signature, "/")} />
    </>
  );
}
