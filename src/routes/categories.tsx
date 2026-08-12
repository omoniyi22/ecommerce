import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { categories } from "@/lib/catalog";

export const Route = createFileRoute("/categories")({
  component: CategoriesPage,
  head: () => ({
    meta: [
      { title: "All Categories — ShopVista" },
      { name: "description", content: "Browse all categories on ShopVista." },
    ],
  }),
});

function CategoriesPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="container mx-auto px-6 md:px-10 lg:px-14 pb-16">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Categories" }]} />
        <h1 className="text-3xl md:text-4xl font-bold">All Categories</h1>
        <p className="text-muted-foreground mt-2">Discover everything we offer.</p>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to="/category/$slug"
              params={{ slug: c.slug }}
              className="group bg-card border border-border rounded-2xl p-4 text-center hover:shadow-soft transition-smooth"
            >
              <div className="aspect-square rounded-xl bg-secondary overflow-hidden mb-3">
                <img src={c.image} alt={c.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-smooth" />
              </div>
              <div className="font-medium text-sm">{c.name}</div>
            </Link>
          ))}
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
