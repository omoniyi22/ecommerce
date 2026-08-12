import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Heart, Globe } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import heroFashion from "@/assets/hero-fashion.jpg";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About ShopVista" },
      { name: "description", content: "Our story, mission and the values that guide us." },
      { property: "og:image", content: heroFashion },
    ],
  }),
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="container mx-auto px-6 md:px-10 lg:px-14 pb-16">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "About" }]} />

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-xs uppercase tracking-wider text-brand font-semibold">Our Story</span>
            <h1 className="text-4xl md:text-5xl font-bold mt-3">Curated essentials for everyday life.</h1>
            <p className="text-muted-foreground mt-4 leading-relaxed">
              Founded in 2024, ShopVista was born from a simple idea: shopping should feel as good as the things you bring home.
              We partner with thoughtful brands to bring you quality, value and style — without the noise.
            </p>
            <Link to="/categories" className="inline-block mt-6 bg-foreground text-background px-6 py-3 rounded-full text-sm font-semibold">
              Browse Collection
            </Link>
          </div>
          <div className="aspect-[4/5] bg-hero-bg rounded-2xl overflow-hidden">
            <img src={heroFashion} alt="" className="w-full h-full object-cover" />
          </div>
        </div>

        <section className="mt-20">
          <h2 className="text-2xl font-bold text-center">What we stand for</h2>
          <div className="grid md:grid-cols-3 gap-4 mt-8">
            <Value icon={<Sparkles className="size-5" />} title="Quality first" desc="We hand-pick every product and brand we carry." />
            <Value icon={<Heart className="size-5" />} title="Customer-loved" desc="A 4.8/5 rating from over 10,000 happy customers." />
            <Value icon={<Globe className="size-5" />} title="Sustainable" desc="Carbon-neutral shipping and recyclable packaging." />
          </div>
        </section>

        <section className="mt-20 grid sm:grid-cols-3 gap-3 text-center">
          <Stat n="1M+" label="Happy customers" />
          <Stat n="80+" label="Countries served" />
          <Stat n="500+" label="Trusted brands" />
        </section>
      </div>
      <SiteFooter />
    </div>
  );
}

function Value({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="border border-border rounded-2xl p-6">
      <div className="size-10 rounded-full bg-brand/15 text-brand flex items-center justify-center">{icon}</div>
      <h3 className="font-bold mt-3">{title}</h3>
      <p className="text-sm text-muted-foreground mt-1">{desc}</p>
    </div>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div className="border border-border rounded-2xl p-6">
      <div className="text-3xl font-bold">{n}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
}
