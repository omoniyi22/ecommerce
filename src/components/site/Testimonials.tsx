import { Quote, Star } from "lucide-react";

const reviews = [
  {
    name: "Amelia R.",
    role: "Verified Buyer",
    text: "Fast delivery and the quality is outstanding. The packaging felt premium — definitely my new go-to store.",
    rating: 5,
  },
  {
    name: "Daniel K.",
    role: "Verified Buyer",
    text: "Easy returns, real customer support, and prices that beat the big sites. Five stars from me.",
    rating: 5,
  },
  {
    name: "Priya S.",
    role: "Verified Buyer",
    text: "Bought a smartwatch and a bag — both arrived in 2 days. Already recommending ShopVista to my friends.",
    rating: 4,
  },
];

export function Testimonials() {
  return (
    <section className="container mx-auto px-6 md:px-10 lg:px-14 mt-14">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <h2 className="text-2xl md:text-3xl font-bold">Loved by 1M+ shoppers</h2>
        <p className="text-sm text-muted-foreground mt-2">
          Real reviews from real customers across the world.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {reviews.map((r) => (
          <article
            key={r.name}
            className="bg-card border border-border rounded-2xl p-6 hover:shadow-soft transition-smooth"
          >
            <Quote className="size-6 text-brand mb-3" />
            <p className="text-sm leading-relaxed text-foreground/80">"{r.text}"</p>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">{r.name}</div>
                <div className="text-xs text-muted-foreground">{r.role}</div>
              </div>
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`size-3.5 ${i < r.rating ? "fill-brand text-brand" : "text-muted-foreground/30"}`}
                  />
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
