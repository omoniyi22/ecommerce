import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Star, Filter, X } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { ProductCard } from "@/components/site/ProductCard";
import { ProductSlider } from "@/components/site/ProductSlider";
import { BrandStrip } from "@/components/site/BrandStrip";
import { CategoryHero } from "@/components/site/CategoryHero";
import { ShopByPrice } from "@/components/site/ShopByPrice";
import { DealOfTheDay } from "@/components/site/DealOfTheDay";
import { Testimonials } from "@/components/site/Testimonials";
import { Newsletter } from "@/components/site/Newsletter";
import { byCategory, categories, products, type Category } from "@/lib/catalog";

export const Route = createFileRoute("/category/$slug")({
  component: CategoryPage,
  head: ({ params }) => ({
    meta: [
      { title: `${params.slug} — ShopVista` },
      { name: "description", content: `Shop the latest ${params.slug} on ShopVista with free shipping and easy returns.` },
    ],
  }),
});

function CategoryPage() {
  const { slug } = Route.useParams();
  const cat = categories.find((c) => c.slug === slug);
  const all = byCategory(slug as Category);
  const [sort, setSort] = useState<"popular" | "newest" | "price-asc" | "price-desc">("popular");
  const [maxPrice, setMaxPrice] = useState(500);
  const [minRating, setMinRating] = useState(0);
  const [open, setOpen] = useState(false);

  const filtered = all
    .filter((p) => p.price <= maxPrice && p.rating >= minRating)
    .sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "newest") return b.id.localeCompare(a.id);
      return b.reviews - a.reviews;
    });

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="container mx-auto px-6 md:px-10 lg:px-14">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Categories", to: "/categories" }, { label: cat?.name ?? slug }]} />
        <CategoryHero name={cat?.name ?? slug} count={all.length} image={cat?.image} />
        <div className="flex items-end justify-between gap-4 flex-wrap mb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold capitalize">{cat?.name ?? slug}</h1>
            <p className="text-muted-foreground text-sm mt-1">{filtered.length} products</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setOpen(true)}
              className="md:hidden inline-flex items-center gap-2 text-sm border border-border rounded-full px-4 py-2"
            >
              <Filter className="size-4" /> Filters
            </button>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="text-sm border border-border rounded-full px-4 py-2 bg-background"
            >
              <option value="popular">Most Popular</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-[260px_1fr] gap-8 pb-16">
          <Sidebar
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            minRating={minRating}
            setMinRating={setMinRating}
            open={open}
            close={() => setOpen(false)}
          />
          <div>
            {filtered.length === 0 ? (
              <div className="py-20 text-center">
                <p className="text-muted-foreground">No products match your filters.</p>
                <button
                  onClick={() => {
                    setMaxPrice(500);
                    setMinRating(0);
                  }}
                  className="mt-4 text-sm font-semibold underline"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

      <ShopByPrice onPick={(m) => setMaxPrice(m)} />

      <DealOfTheDay />

      <ProductSlider
        title="You may also like"
        subtitle={`More picks beyond ${cat?.name ?? slug}`}
        products={products.filter((p) => p.category !== slug).slice(0, 8)}
      />

      <Testimonials />

      <BrandStrip title={`Top brands in ${cat?.name ?? slug}`} />

      <Newsletter />

      <div className="container mx-auto px-6 md:px-10 lg:px-14">
        <div className="pt-12 pb-12">
          <h3 className="text-sm font-semibold mb-3">Browse other categories</h3>
          <div className="flex flex-wrap gap-2">
            {categories
              .filter((c) => c.slug !== slug)
              .map((c) => (
                <Link
                  key={c.slug}
                  to="/category/$slug"
                  params={{ slug: c.slug }}
                  className="text-xs px-3 py-1.5 rounded-full bg-secondary hover:bg-foreground hover:text-background transition-smooth"
                >
                  {c.name}
                </Link>
              ))}
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}

function Sidebar({
  maxPrice,
  setMaxPrice,
  minRating,
  setMinRating,
  open,
  close,
}: {
  maxPrice: number;
  setMaxPrice: (n: number) => void;
  minRating: number;
  setMinRating: (n: number) => void;
  open: boolean;
  close: () => void;
}) {
  const content = (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-sm">Price</h3>
          <span className="text-xs text-muted-foreground">Up to ${maxPrice}</span>
        </div>
        <input
          type="range"
          min={20}
          max={500}
          step={10}
          value={maxPrice}
          onChange={(e) => setMaxPrice(+e.target.value)}
          className="w-full accent-foreground"
        />
      </div>
      <div>
        <h3 className="font-semibold text-sm mb-3">Rating</h3>
        <div className="space-y-2">
          {[0, 3, 4, 4.5].map((r) => (
            <label key={r} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                checked={minRating === r}
                onChange={() => setMinRating(r)}
                className="accent-foreground"
              />
              {r === 0 ? "All ratings" : (
                <span className="flex items-center gap-1">
                  <Star className="size-3 fill-brand text-brand" /> {r}+ & up
                </span>
              )}
            </label>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-semibold text-sm mb-3">Brand</h3>
        <div className="space-y-2 text-sm">
          {["boAt", "Sony", "Adidas", "Lavie", "Bella Vita", "RayLite"].map((b) => (
            <label key={b} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="accent-foreground" /> {b}
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden md:block sticky top-32 h-fit border border-border rounded-2xl p-6">
        <h2 className="font-semibold mb-4">Filters</h2>
        {content}
      </aside>
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-foreground/40" onClick={close} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-background p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold">Filters</h2>
              <button onClick={close} aria-label="Close">
                <X className="size-5" />
              </button>
            </div>
            {content}
          </div>
        </div>
      )}
    </>
  );
}
