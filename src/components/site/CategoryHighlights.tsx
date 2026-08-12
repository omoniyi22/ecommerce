import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { categories } from "@/lib/catalog";

export function CategoryHighlights() {
  const top = categories.slice(0, 4);
  return (
    <section className="container mx-auto px-6 md:px-10 lg:px-14 mt-14">
      <div className="flex items-end justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Top picks by category</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Curated favorites across our most-loved departments
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {top.map((c) => (
          <Link
            key={c.slug}
            to="/category/$slug"
            params={{ slug: c.slug }}
            className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-secondary"
          >
            <img
              src={c.image}
              alt={c.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-smooth"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-background">
              <div className="text-xs uppercase tracking-wide opacity-80">Shop</div>
              <div className="flex items-end justify-between">
                <h3 className="text-xl font-bold">{c.name}</h3>
                <span className="size-8 rounded-full bg-background text-foreground flex items-center justify-center group-hover:bg-brand group-hover:text-brand-foreground transition-smooth">
                  <ArrowRight className="size-4" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
