const brands = ["boAt", "Sony", "Adidas", "Lavie", "Bella Vita", "RayLite", "AudioPro", "FitTrack", "GlowLab", "ToteCo"];

export function BrandStrip({ title = "Shop top brands" }: { title?: string }) {
  return (
    <section className="container mx-auto px-6 md:px-10 lg:px-14 mt-14">
      <div className="flex items-end justify-between mb-5">
        <h2 className="text-xl md:text-2xl font-bold">{title}</h2>
        <span className="text-xs text-muted-foreground">100+ trusted brands</span>
      </div>
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="flex flex-wrap divide-x divide-y divide-border">
          {brands.map((b) => (
            <div
              key={b}
              className="flex-1 min-w-[33%] sm:min-w-[20%] md:min-w-[10%] aspect-[2/1] flex items-center justify-center text-sm md:text-base font-semibold text-muted-foreground hover:text-foreground hover:bg-secondary transition-smooth cursor-pointer"
            >
              {b}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
