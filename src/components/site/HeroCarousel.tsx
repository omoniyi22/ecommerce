import { useEffect, useState } from "react";
import { ArrowRight, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import heroFashion from "@/assets/hero-fashion.jpg";
import heroElectronics from "@/assets/hero-electronics.jpg";
import heroBeauty from "@/assets/hero-beauty.jpg";

const slides = [
  {
    tag: "New Collection",
    title: "Elevate Your Style Everyday",
    subtitle: "Discover the latest trends in fashion, shoes and accessories curated just for you.",
    cta: "Shop Now",
    image: heroFashion,
    badge: { top: "Up to", big: "50% OFF", small: "On selected items", cta: "Shop Deals" },
  },
  {
    tag: "Tech Drop",
    title: "Sound That Moves You",
    subtitle: "Premium audio gear and smart devices engineered for everyday brilliance.",
    cta: "Explore Tech",
    image: heroElectronics,
    badge: { top: "Save", big: "30% OFF", small: "On audio essentials", cta: "View Audio" },
  },
  {
    tag: "Glow Up",
    title: "Beauty Crafted with Care",
    subtitle: "Clean, effective skincare and fragrance to elevate your daily ritual.",
    cta: "Shop Beauty",
    image: heroBeauty,
    badge: { top: "From", big: "$19", small: "Bestselling beauty", cta: "Discover" },
  },
];

export function HeroCarousel() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="container mx-auto px-6 md:px-10 lg:px-14 mt-4">
      <div className="relative overflow-hidden rounded-2xl bg-hero-bg shadow-soft">
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${i * 100}%)` }}
        >
          {slides.map((s, idx) => (
            <div key={idx} className="min-w-full relative">
              <div className="grid md:grid-cols-2 gap-6 items-center min-h-[420px] md:min-h-[500px] px-6 md:px-14 py-10">
                <div className="space-y-6 z-10 max-w-xl">
                  <span className="inline-block bg-brand/15 text-brand text-xs font-semibold px-3 py-1 rounded-full">
                    {s.tag}
                  </span>
                  <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight">
                    {s.title}
                  </h1>
                  <p className="text-muted-foreground text-base md:text-lg">{s.subtitle}</p>
                  <button className="group inline-flex items-center gap-2 bg-foreground text-background px-7 py-3.5 rounded-full font-medium shadow-soft hover:shadow-elevated transition-smooth">
                    {s.cta}
                    <ArrowRight className="size-4 group-hover:translate-x-1 transition-smooth" />
                  </button>

                  <div className="flex flex-wrap gap-6 pt-4">
                    <Feature icon={<Truck className="size-4" />} title="Free Shipping" desc="On orders over $50" />
                    <Feature icon={<RotateCcw className="size-4" />} title="Easy Returns" desc="Within 30 days" />
                    <Feature icon={<ShieldCheck className="size-4" />} title="Secure Payment" desc="100% protected" />
                  </div>
                </div>

                <div className="relative h-[280px] md:h-[480px]">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="absolute size-[340px] md:size-[440px] rounded-full bg-background/40 blur-2xl" />
                    <img
                      src={s.image}
                      alt={s.title}
                      className="relative h-full w-full object-contain"
                      loading={idx === 0 ? "eager" : "lazy"}
                    />
                  </div>

                  <div className="absolute top-4 right-2 md:top-10 md:right-6 bg-card rounded-2xl px-5 py-4 shadow-card backdrop-blur-sm">
                    <div className="text-xs text-muted-foreground">{s.badge.top}</div>
                    <div className="text-2xl md:text-3xl font-bold text-brand">{s.badge.big}</div>
                    <div className="text-xs text-muted-foreground mb-2">{s.badge.small}</div>
                    <button className="text-xs font-semibold inline-flex items-center gap-1 hover:text-brand transition-smooth">
                      {s.badge.cta} <ArrowRight className="size-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-smooth ${
                i === idx ? "w-8 bg-foreground" : "w-2 bg-foreground/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Feature({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="size-8 rounded-full bg-background flex items-center justify-center shadow-card">
        {icon}
      </div>
      <div>
        <div className="text-xs font-semibold">{title}</div>
        <div className="text-[11px] text-muted-foreground">{desc}</div>
      </div>
    </div>
  );
}
