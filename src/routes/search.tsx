import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import { zodSearchValidator, fallback } from "@tanstack/router-zod-adapter";
import { z } from "zod";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { ProductCard } from "@/components/site/ProductCard";
import { products, search as runSearch } from "@/lib/catalog";

const schema = z.object({
  q: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/search")({
  validateSearch: zodSearchValidator(schema),
  component: SearchPage,
  head: () => ({
    meta: [
      { title: "Search — ShopVista" },
      { name: "description", content: "Search products across the ShopVista catalog." },
    ],
  }),
});

function SearchPage() {
  const { q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [draft, setDraft] = useState(q);

  const results = useMemo(() => runSearch(q), [q]);
  const suggestions = products.slice(0, 5);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="container mx-auto px-6 md:px-10 lg:px-14 pb-16">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Search" }]} />

        <form
          onSubmit={(e) => {
            e.preventDefault();
            navigate({ search: { q: draft } });
          }}
          className="flex items-center gap-2 bg-secondary rounded-full px-5 py-3 max-w-2xl"
        >
          <SearchIcon className="size-4 text-muted-foreground" />
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            autoFocus
            placeholder="Search products, brands and more..."
            className="flex-1 bg-transparent outline-none text-sm"
          />
          <button type="submit" className="text-xs font-semibold bg-foreground text-background px-4 py-1.5 rounded-full">
            Search
          </button>
        </form>

        {!q ? (
          <div className="mt-10">
            <h3 className="text-sm font-semibold mb-3 text-muted-foreground">Popular searches</h3>
            <div className="flex flex-wrap gap-2 mb-10">
              {["headphones", "running shoes", "perfume", "watch", "sunglasses", "bag"].map((s) => (
                <Link
                  key={s}
                  to="/search"
                  search={{ q: s }}
                  className="text-xs px-3 py-1.5 rounded-full bg-secondary hover:bg-foreground hover:text-background transition-smooth"
                >
                  {s}
                </Link>
              ))}
            </div>
            <h3 className="text-sm font-semibold mb-3 text-muted-foreground">Trending now</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {suggestions.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-8">
            <h1 className="text-2xl font-bold">
              {results.length} {results.length === 1 ? "result" : "results"} for "{q}"
            </h1>
            {results.length === 0 ? (
              <div className="py-12">
                <p className="text-muted-foreground">No products match. Try a different keyword.</p>
                <h3 className="text-sm font-semibold mt-8 mb-3">You may also like</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {suggestions.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
                {results.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      <SiteFooter />
    </div>
  );
}
