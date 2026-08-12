import { ArrowRight } from "lucide-react";

const buckets = [
  { label: "Under $25", range: "Steals & deals", max: 25, tone: "bg-promo-mint" },
  { label: "Under $50", range: "Everyday picks", max: 50, tone: "bg-promo-peach" },
  { label: "Under $100", range: "Smart upgrades", max: 100, tone: "bg-promo-blue" },
  { label: "Premium", range: "Top-tier picks", max: 999, tone: "bg-secondary" },
];

export function ShopByPrice({
  onPick,
}: {
  onPick?: (max: number) => void;
}) {
  return (
    <section className="container mx-auto px-6 md:px-10 lg:px-14 mt-14">
      <div className="flex items-end justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Shop by price</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Find something perfect for any budget
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {buckets.map((b) => (
          <button
            key={b.label}
            onClick={() => onPick?.(b.max)}
            className={`${b.tone} rounded-2xl p-5 text-left hover:shadow-soft transition-smooth group`}
          >
            <div className="text-xs font-medium text-foreground/60 uppercase tracking-wide">
              {b.range}
            </div>
            <div className="text-2xl font-bold mt-1">{b.label}</div>
            <div className="inline-flex items-center gap-1 text-sm font-semibold mt-3 group-hover:gap-2 transition-all">
              Shop now <ArrowRight className="size-4" />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
