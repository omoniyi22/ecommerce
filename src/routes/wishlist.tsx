import { createFileRoute } from "@tanstack/react-router";
import { Heart, ShoppingCart, X } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { EmptyState } from "@/components/site/PageHeader";
import { findById, formatMoney } from "@/lib/catalog";
import { cart, useStore, wishlist } from "@/lib/store";

export const Route = createFileRoute("/wishlist")({
  component: WishlistPage,
  head: () => ({ meta: [{ title: "Wishlist — ShopVista" }] }),
});

function WishlistPage() {
  const store = useStore();
  const items = store.wishlist.map(findById).filter((p): p is NonNullable<typeof p> => !!p);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="container mx-auto px-6 md:px-10 lg:px-14 pb-16">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Wishlist" }]} />
        <div className="flex items-center gap-3">
          <Heart className="size-7 text-brand" />
          <h1 className="text-3xl md:text-4xl font-bold">Your Wishlist</h1>
        </div>

        {items.length === 0 ? (
          <EmptyState
            title="Your wishlist is empty"
            desc="Tap the heart on any product to save it for later."
            ctaLabel="Discover Products"
            ctaTo="/"
          />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {items.map((p) => (
              <div key={p.id} className="border border-border rounded-2xl p-4 flex gap-4">
                <div className="size-24 bg-secondary rounded-xl overflow-hidden shrink-0">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-muted-foreground">{p.brand}</div>
                  <div className="font-medium text-sm line-clamp-2">{p.name}</div>
                  <div className="font-bold mt-1">{formatMoney(p.price)}</div>
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => {
                        cart.add(p.id);
                        wishlist.remove(p.id);
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1 text-xs font-semibold bg-foreground text-background py-2 rounded-full"
                    >
                      <ShoppingCart className="size-3" /> Move to Cart
                    </button>
                    <button
                      onClick={() => wishlist.remove(p.id)}
                      aria-label="Remove"
                      className="size-8 inline-flex items-center justify-center rounded-full border border-border hover:bg-secondary"
                    >
                      <X className="size-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <SiteFooter />
    </div>
  );
}
