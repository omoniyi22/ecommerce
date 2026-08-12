import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Star, Zap } from "lucide-react";
import { products, formatMoney } from "@/lib/catalog";

const featuredDeal = products[0];

function useCountdown(hours: number) {
  const [end] = useState(() => Date.now() + hours * 3600 * 1000);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, end - now);
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return { h, m, s };
}

export function DealOfTheDay() {
  const { h, m, s } = useCountdown(8);
  const discount = featuredDeal.was
    ? Math.round((1 - featuredDeal.price / featuredDeal.was) * 100)
    : 0;

  const Tile = ({ label, value }: { label: string; value: string }) => (
    <div className="bg-foreground text-background rounded-xl px-3 py-2 text-center min-w-[58px]">
      <div className="text-xl font-bold tabular-nums">{value}</div>
      <div className="text-[10px] uppercase tracking-wide opacity-70">{label}</div>
    </div>
  );

  return (
    <section className="container mx-auto px-6 md:px-10 lg:px-14 mt-14">
      <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-promo-peach via-promo-mint to-promo-blue">
        <div className="grid md:grid-cols-2 gap-8 items-center p-6 md:p-10">
          <div className="space-y-5">
            <span className="inline-flex items-center gap-1.5 bg-foreground text-background text-xs font-semibold px-3 py-1.5 rounded-full">
              <Zap className="size-3.5 fill-current" /> Deal of the Day
            </span>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              {featuredDeal.name}
            </h2>
            <div className="flex items-center gap-1 text-sm">
              <Star className="size-4 fill-brand text-brand" />
              <span className="font-medium">{featuredDeal.rating}</span>
              <span className="text-foreground/60">
                ({featuredDeal.reviews.toLocaleString()} reviews)
              </span>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold">
                {formatMoney(featuredDeal.price)}
              </span>
              {featuredDeal.was && (
                <span className="text-lg text-foreground/50 line-through">
                  {formatMoney(featuredDeal.was)}
                </span>
              )}
              <span className="bg-brand text-brand-foreground text-xs font-bold px-2 py-1 rounded-full">
                -{discount}%
              </span>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wide text-foreground/70 mb-2">
                Hurry, ends in
              </div>
              <div className="flex gap-2">
                <Tile label="Hrs" value={String(h).padStart(2, "0")} />
                <Tile label="Min" value={String(m).padStart(2, "0")} />
                <Tile label="Sec" value={String(s).padStart(2, "0")} />
              </div>
            </div>
            <Link
              to="/product/$slug"
              params={{ slug: featuredDeal.slug }}
              className="inline-flex items-center gap-2 bg-foreground text-background px-7 py-3.5 rounded-full font-medium shadow-soft hover:shadow-elevated transition-smooth"
            >
              Grab the Deal
            </Link>
          </div>
          <div className="relative">
            <div className="aspect-square max-w-md mx-auto rounded-3xl bg-background/40 backdrop-blur-sm overflow-hidden shadow-elevated">
              <img
                src={featuredDeal.image}
                alt={featuredDeal.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
