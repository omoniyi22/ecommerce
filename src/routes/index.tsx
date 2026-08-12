import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { HeroCarousel } from "@/components/site/HeroCarousel";
import { FeaturedProducts } from "@/components/site/FeaturedProducts";
import { CategoryStrip } from "@/components/site/CategoryStrip";
import { ProductSlider } from "@/components/site/ProductSlider";
import { DealOfTheDay } from "@/components/site/DealOfTheDay";
import { CategoryHighlights } from "@/components/site/CategoryHighlights";
import { Testimonials } from "@/components/site/Testimonials";
import { Newsletter } from "@/components/site/Newsletter";
import { PromoBanners } from "@/components/site/PromoBanners";
import { TrustBar } from "@/components/site/TrustBar";
import { SiteFooter } from "@/components/site/SiteFooter";
import { trending, featured } from "@/lib/catalog";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "ShopVista — Elevate Your Style Everyday" },
      {
        name: "description",
        content:
          "Shop fashion, electronics, beauty and more. Free shipping over $50, 30-day returns, secure checkout.",
      },
      { property: "og:title", content: "ShopVista — Elevate Your Style Everyday" },
      {
        property: "og:description",
        content: "Curated essentials with free shipping and easy returns.",
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <HeroCarousel />
        <FeaturedProducts />
        <CategoryStrip />
        <ProductSlider
          title="Trending Now"
          subtitle="Handpicked products everyone is loving this week"
          products={trending}
        />
        <DealOfTheDay />
        <CategoryHighlights />
        <ProductSlider
          title="Just for you"
          subtitle="Recommended based on what's popular"
          products={featured}
        />
        <PromoBanners />
        <Testimonials />
        <Newsletter />
        <TrustBar />
      </main>
      <SiteFooter />
    </div>
  );
}
