import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus, Trash2, Heart } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { EmptyState } from "@/components/site/PageHeader";
import { cart, cartTotals, useStore, wishlist } from "@/lib/store";
import { formatMoney } from "@/lib/catalog";

export const Route = createFileRoute("/cart")({
  component: CartPage,
  head: () => ({ meta: [{ title: "Cart — ShopVista" }] }),
});

function CartPage() {
  const store = useStore();
  const { lines, subtotal, shipping, tax, total } = cartTotals(store.items);
  const [promo, setPromo] = useState("");
  const [applied, setApplied] = useState<number>(0);

  const grand = +(total - applied).toFixed(2);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="container mx-auto px-6 md:px-10 lg:px-14 pb-16">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Cart" }]} />
        <h1 className="text-3xl md:text-4xl font-bold">Your Cart</h1>

        {lines.length === 0 ? (
          <EmptyState
            title="Your cart is empty"
            desc="Looks like you haven't added anything yet. Let's fix that."
            ctaLabel="Start Shopping"
            ctaTo="/"
          />
        ) : (
          <div className="grid lg:grid-cols-[1fr_380px] gap-8 mt-6">
            <div className="space-y-3">
              {lines.map((l) => (
                <div key={l.product.id} className="flex gap-4 p-4 border border-border rounded-2xl">
                  <Link to="/product/$slug" params={{ slug: l.product.slug }} className="size-24 sm:size-28 rounded-xl bg-secondary overflow-hidden shrink-0">
                    <img src={l.product.image} alt={l.product.name} className="w-full h-full object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-muted-foreground">{l.product.brand}</div>
                    <Link to="/product/$slug" params={{ slug: l.product.slug }} className="font-medium hover:text-brand transition-smooth">
                      {l.product.name}
                    </Link>
                    <div className="text-xs text-brand font-medium mt-0.5">In stock</div>
                    <div className="flex items-center justify-between mt-3 gap-3 flex-wrap">
                      <div className="flex items-center border border-border rounded-full">
                        <button onClick={() => cart.setQty(l.product.id, l.qty - 1)} className="size-8 flex items-center justify-center" aria-label="Decrease">
                          <Minus className="size-3" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">{l.qty}</span>
                        <button onClick={() => cart.setQty(l.product.id, l.qty + 1)} className="size-8 flex items-center justify-center" aria-label="Increase">
                          <Plus className="size-3" />
                        </button>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <button onClick={() => wishlist.toggle(l.product.id)} className="text-muted-foreground hover:text-brand inline-flex items-center gap-1">
                          <Heart className="size-4" /> Save
                        </button>
                        <button onClick={() => cart.remove(l.product.id)} className="text-muted-foreground hover:text-destructive inline-flex items-center gap-1">
                          <Trash2 className="size-4" /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">{formatMoney(l.lineTotal)}</div>
                    <div className="text-xs text-muted-foreground">{formatMoney(l.product.price)} each</div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="border border-border rounded-2xl p-6 h-fit sticky top-32 space-y-4">
              <h2 className="font-bold text-lg">Order Summary</h2>
              <div className="space-y-1.5 text-sm">
                <Row label="Subtotal" value={formatMoney(subtotal)} />
                <Row label="Shipping" value={shipping === 0 ? "FREE" : formatMoney(shipping)} />
                <Row label="Tax (est.)" value={formatMoney(tax)} />
                {applied > 0 && <Row label="Promo (WELCOME10)" value={`-${formatMoney(applied)}`} accent />}
              </div>
              <div className="border-t border-border pt-3 flex items-center justify-between">
                <span className="font-semibold">Total</span>
                <span className="text-xl font-bold">{formatMoney(grand)}</span>
              </div>

              <div className="flex gap-2">
                <input
                  value={promo}
                  onChange={(e) => setPromo(e.target.value.toUpperCase())}
                  placeholder="Promo code"
                  className="flex-1 bg-secondary rounded-full px-4 py-2 text-sm outline-none"
                />
                <button
                  onClick={() => setApplied(promo === "WELCOME10" ? +(subtotal * 0.1).toFixed(2) : 0)}
                  className="text-xs font-semibold bg-foreground text-background px-4 rounded-full"
                >
                  Apply
                </button>
              </div>

              <Link to="/checkout" className="block text-center w-full bg-brand text-brand-foreground py-3 rounded-full font-semibold hover:opacity-90 transition-smooth">
                Proceed to Checkout
              </Link>
              <Link to="/" className="block text-center text-sm text-muted-foreground hover:text-foreground">
                Continue shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
      <SiteFooter />
    </div>
  );
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className={accent ? "text-brand font-medium" : "font-medium"}>{value}</span>
    </div>
  );
}
