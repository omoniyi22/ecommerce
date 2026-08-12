import { Sparkles, TrendingUp, Tag } from "lucide-react";

export function CategoryHero({
  name,
  count,
  image,
}: {
  name: string;
  count: number;
  image?: string;
}) {
  return (
    <section className="relative rounded-3xl overflow-hidden mb-8 bg-gradient-to-br from-promo-mint via-promo-peach to-promo-blue">
      <div className="grid md:grid-cols-[1.2fr_1fr] gap-6 items-center p-6 md:p-10">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-1.5 bg-foreground text-background text-xs font-semibold px-3 py-1.5 rounded-full">
            <Sparkles className="size-3.5" /> New season drop
          </span>
          <h1 className="text-3xl md:text-5xl font-bold capitalize leading-tight">
            {name} <span className="text-foreground/60">collection</span>
          </h1>
          <p className="text-foreground/70 max-w-md">
            Discover {count}+ handpicked {name.toLowerCase()} essentials — fresh styles,
            trusted brands, free shipping over $50.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <span className="inline-flex items-center gap-1.5 text-xs bg-background/70 backdrop-blur px-3 py-1.5 rounded-full">
              <TrendingUp className="size-3.5" /> Trending picks
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs bg-background/70 backdrop-blur px-3 py-1.5 rounded-full">
              <Tag className="size-3.5" /> Up to 60% off
            </span>
          </div>
        </div>
        {image && (
          <div className="hidden md:block aspect-[4/3] rounded-2xl overflow-hidden shadow-elevated">
            <img src={image} alt={name} className="w-full h-full object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}
