import { ArrowRight, Percent, ShoppingBag, CreditCard } from "lucide-react";

const banners = [
  {
    title: "Deal of the Day",
    desc: "Top deals. Every day.",
    cta: "Shop Now",
    bg: "bg-promo-peach",
    icon: <Percent className="size-16 opacity-80" />,
  },
  {
    title: "Summer Sale",
    desc: "Up to 60% off on styles you love",
    cta: "Shop Now",
    bg: "bg-promo-mint",
    icon: <ShoppingBag className="size-16 opacity-80" />,
  },
  {
    title: "Bank Offer",
    desc: "Extra 10% off on select cards",
    cta: "Shop Now",
    bg: "bg-promo-blue",
    icon: <CreditCard className="size-16 opacity-80" />,
  },
];

export function PromoBanners() {
  return (
    <section className="container mx-auto px-6 md:px-10 lg:px-14 mt-12 grid md:grid-cols-3 gap-4">
      {banners.map((b) => (
        <div
          key={b.title}
          className={`${b.bg} rounded-2xl p-6 flex items-center justify-between gap-4 hover:shadow-soft transition-smooth cursor-pointer`}
        >
          <div className="space-y-1">
            <h3 className="text-lg font-bold">{b.title}</h3>
            <p className="text-sm text-foreground/70">{b.desc}</p>
            <button className="inline-flex items-center gap-1 text-sm font-semibold pt-2">
              {b.cta} <ArrowRight className="size-4" />
            </button>
          </div>
          <div className="text-foreground/60">{b.icon}</div>
        </div>
      ))}
    </section>
  );
}
