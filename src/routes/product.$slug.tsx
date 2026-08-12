import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Heart, Star, Truck, RotateCcw, ShieldCheck, Plus, Minus } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { ProductCard } from "@/components/site/ProductCard";
import { findBySlug, formatMoney, products, type Product } from "@/lib/catalog";
import { cart, useStore, wishlist } from "@/lib/store";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = findBySlug(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  component: ProductPage,
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center text-center">
      <div>
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Link to="/" className="text-brand mt-3 inline-block">Back to home</Link>
      </div>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="min-h-screen flex items-center justify-center">{error.message}</div>
  ),
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — ShopVista` },
          { name: "description", content: loaderData.product.description },
          { property: "og:image", content: loaderData.product.image },
        ]
      : [],
  }),
});

function ProductPage() {
  const { product } = Route.useLoaderData() as { product: Product };
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [variants, setVariants] = useState<Record<string, string>>(() =>
    Object.fromEntries((product.variants ?? []).map((v) => [v.label, v.values[0]])),
  );
  const store = useStore();
  const liked = store.wishlist.includes(product.id);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="container mx-auto px-6 md:px-10 lg:px-14 pb-16">
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Categories", to: "/categories" },
            { label: product.category, to: "/category/$slug" },
            { label: product.name },
          ]}
        />

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Gallery */}
          <div>
            <div className="aspect-square bg-secondary rounded-2xl overflow-hidden">
              <img src={product.images[activeImg]} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-3 mt-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`aspect-square bg-secondary rounded-xl overflow-hidden border-2 transition-smooth ${i === activeImg ? "border-foreground" : "border-transparent"}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="space-y-5">
            <div>
              <div className="text-xs uppercase tracking-wide text-muted-foreground">{product.brand}</div>
              <h1 className="text-3xl md:text-4xl font-bold mt-1">{product.name}</h1>
              <div className="flex items-center gap-3 mt-2 text-sm">
                <span className="flex items-center gap-1">
                  <Star className="size-4 fill-brand text-brand" />
                  <strong>{product.rating}</strong>
                  <span className="text-muted-foreground">({product.reviews.toLocaleString()} reviews)</span>
                </span>
                <span className="text-brand font-medium">In stock</span>
              </div>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold">{formatMoney(product.price)}</span>
              {product.was && (
                <>
                  <span className="text-muted-foreground line-through">{formatMoney(product.was)}</span>
                  <span className="text-sm text-brand font-semibold">
                    Save {Math.round(((product.was - product.price) / product.was) * 100)}%
                  </span>
                </>
              )}
            </div>

            <p className="text-muted-foreground">{product.description}</p>

            {product.variants?.map((v) => (
              <div key={v.label}>
                <div className="text-sm font-semibold mb-2">{v.label}: <span className="text-muted-foreground font-normal">{variants[v.label]}</span></div>
                <div className="flex flex-wrap gap-2">
                  {v.values.map((val) => (
                    <button
                      key={val}
                      onClick={() => setVariants((prev) => ({ ...prev, [v.label]: val }))}
                      className={`px-4 py-2 text-sm rounded-full border transition-smooth ${
                        variants[v.label] === val ? "bg-foreground text-background border-foreground" : "border-border hover:border-foreground"
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center border border-border rounded-full">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="size-10 flex items-center justify-center" aria-label="Decrease">
                  <Minus className="size-4" />
                </button>
                <span className="w-10 text-center font-medium">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="size-10 flex items-center justify-center" aria-label="Increase">
                  <Plus className="size-4" />
                </button>
              </div>
              <button
                onClick={() => cart.add(product.id, qty, variants)}
                className="flex-1 bg-foreground text-background py-3 rounded-full font-medium hover:opacity-90 transition-smooth"
              >
                Add to Cart
              </button>
              <button
                onClick={() => wishlist.toggle(product.id)}
                aria-label="Add to wishlist"
                className={`size-12 rounded-full border border-border flex items-center justify-center transition-smooth ${liked ? "text-brand" : "hover:text-brand"}`}
              >
                <Heart className={`size-5 ${liked ? "fill-current" : ""}`} />
              </button>
            </div>
            <Link
              to="/checkout"
              className="block text-center w-full bg-brand text-brand-foreground py-3 rounded-full font-medium hover:opacity-90 transition-smooth"
            >
              Buy Now
            </Link>

            <div className="grid grid-cols-3 gap-3 pt-4">
              <Perk icon={<Truck className="size-4" />} label="Free shipping" />
              <Perk icon={<RotateCcw className="size-4" />} label="30-day returns" />
              <Perk icon={<ShieldCheck className="size-4" />} label="Secure checkout" />
            </div>
          </div>
        </div>

        {/* Specs */}
        <section className="mt-16">
          <h2 className="text-xl font-bold mb-4">Specifications</h2>
          <div className="grid sm:grid-cols-2 gap-x-8 border-t border-border">
            {Object.entries(product.specs).map(([k, v]) => (
              <div key={k} className="flex justify-between py-3 border-b border-border text-sm">
                <span className="text-muted-foreground">{k}</span>
                <span className="font-medium">{v}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Reviews */}
        <section className="mt-16">
          <h2 className="text-xl font-bold mb-4">Customer Reviews</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { name: "Aarav S.", rating: 5, text: "Quality exceeded expectations. Worth every penny." },
              { name: "Maya R.", rating: 4, text: "Looks great, shipping was fast. Slightly smaller than I expected." },
              { name: "Liam K.", rating: 5, text: "Excellent product. Would recommend to anyone." },
            ].map((r) => (
              <div key={r.name} className="border border-border rounded-2xl p-5">
                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="size-3 fill-brand text-brand" />
                  ))}
                </div>
                <p className="text-sm">{r.text}</p>
                <div className="text-xs text-muted-foreground mt-3">— {r.name}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-xl font-bold mb-4">You may also like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
      <SiteFooter />
    </div>
  );
}

function Perk({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 bg-secondary rounded-xl px-3 py-2 text-xs">
      {icon}
      <span className="font-medium">{label}</span>
    </div>
  );
}
