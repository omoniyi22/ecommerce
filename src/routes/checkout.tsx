import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { CreditCard, Truck, Lock, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { EmptyState } from "@/components/site/PageHeader";
import { cart, cartTotals, useStore } from "@/lib/store";
import { formatMoney } from "@/lib/catalog";

export const Route = createFileRoute("/checkout")({
  component: CheckoutPage,
  head: () => ({ meta: [{ title: "Checkout — ShopVista" }] }),
});

function CheckoutPage() {
  const store = useStore();
  const totals = cartTotals(store.items);
  const navigate = useNavigate();
  const [shipping, setShipping] = useState<"standard" | "express">("standard");
  const [payment, setPayment] = useState<"card" | "paypal" | "cod">("card");

  const shipFee = shipping === "express" ? 12.99 : totals.shipping;
  const grand = +(totals.subtotal + shipFee + totals.tax).toFixed(2);

  function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    const orderId = `SV-${Date.now().toString().slice(-8)}`;
    cart.clear();
    navigate({ to: "/order-confirmation/$orderId", params: { orderId } });
  }

  if (store.items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <div className="container mx-auto px-6 md:px-10 lg:px-14">
          <EmptyState title="Nothing to checkout" desc="Add items to your cart first." ctaLabel="Browse Products" ctaTo="/" />
        </div>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="container mx-auto px-6 md:px-10 lg:px-14 pb-16">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Cart", to: "/cart" }, { label: "Checkout" }]} />
        <h1 className="text-3xl md:text-4xl font-bold">Checkout</h1>

        <form onSubmit={placeOrder} className="grid lg:grid-cols-[1fr_400px] gap-8 mt-6">
          <div className="space-y-8">
            <Section step={1} title="Contact information">
              <Field label="Email" type="email" required placeholder="you@example.com" />
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" defaultChecked /> Email me with news and offers
              </label>
            </Section>

            <Section step={2} title="Shipping address">
              <div className="grid sm:grid-cols-2 gap-3">
                <Field label="First name" required />
                <Field label="Last name" required />
              </div>
              <Field label="Address" required />
              <div className="grid sm:grid-cols-3 gap-3">
                <Field label="City" required />
                <Field label="State" required />
                <Field label="ZIP" required />
              </div>
              <Field label="Phone" type="tel" required />
            </Section>

            <Section step={3} title="Delivery method" icon={<Truck className="size-4" />}>
              <RadioCard
                checked={shipping === "standard"}
                onChange={() => setShipping("standard")}
                title="Standard"
                desc="3–5 business days"
                price={totals.shipping === 0 ? "FREE" : formatMoney(totals.shipping)}
              />
              <RadioCard
                checked={shipping === "express"}
                onChange={() => setShipping("express")}
                title="Express"
                desc="1–2 business days"
                price={formatMoney(12.99)}
              />
            </Section>

            <Section step={4} title="Payment" icon={<CreditCard className="size-4" />}>
              <div className="grid grid-cols-3 gap-2">
                {(["card", "paypal", "cod"] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPayment(p)}
                    className={`text-xs font-semibold py-2 rounded-full border transition-smooth ${
                      payment === p ? "bg-foreground text-background border-foreground" : "border-border"
                    }`}
                  >
                    {p === "card" ? "Card" : p === "paypal" ? "PayPal" : "Cash on Delivery"}
                  </button>
                ))}
              </div>
              {payment === "card" && (
                <div className="space-y-3 mt-3">
                  <Field label="Card number" placeholder="1234 5678 9012 3456" required />
                  <div className="grid grid-cols-3 gap-3">
                    <Field label="Expiry" placeholder="MM/YY" required />
                    <Field label="CVC" placeholder="123" required />
                    <Field label="ZIP" required />
                  </div>
                </div>
              )}
              {payment === "paypal" && (
                <p className="text-sm text-muted-foreground mt-3">You'll be redirected to PayPal to complete your purchase.</p>
              )}
              {payment === "cod" && (
                <p className="text-sm text-muted-foreground mt-3">Pay with cash when your order arrives.</p>
              )}
            </Section>

            <p className="text-xs text-muted-foreground inline-flex items-center gap-1">
              <Lock className="size-3" /> Secure 256-bit encrypted checkout
            </p>
          </div>

          <aside className="border border-border rounded-2xl p-6 h-fit lg:sticky lg:top-32 space-y-4">
            <h2 className="font-bold text-lg">Order Summary</h2>
            <div className="space-y-3 max-h-72 overflow-y-auto">
              {totals.lines.map((l) => (
                <div key={l.product.id} className="flex items-center gap-3">
                  <div className="size-14 bg-secondary rounded-xl overflow-hidden shrink-0">
                    <img src={l.product.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{l.product.name}</div>
                    <div className="text-xs text-muted-foreground">Qty {l.qty}</div>
                  </div>
                  <div className="text-sm font-semibold">{formatMoney(l.lineTotal)}</div>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-3 space-y-1.5 text-sm">
              <Row label="Subtotal" value={formatMoney(totals.subtotal)} />
              <Row label="Shipping" value={shipFee === 0 ? "FREE" : formatMoney(shipFee)} />
              <Row label="Tax" value={formatMoney(totals.tax)} />
            </div>
            <div className="flex items-center justify-between border-t border-border pt-3">
              <span className="font-semibold">Total</span>
              <span className="text-xl font-bold">{formatMoney(grand)}</span>
            </div>
            <button type="submit" className="w-full bg-brand text-brand-foreground py-3 rounded-full font-semibold hover:opacity-90 transition-smooth">
              Place Order
            </button>
            <Link to="/cart" className="block text-center text-sm text-muted-foreground hover:text-foreground">
              ← Back to cart
            </Link>
            <p className="text-xs text-muted-foreground inline-flex items-center gap-1 justify-center w-full">
              <ShieldCheck className="size-3" /> 100% money-back guarantee
            </p>
          </aside>
        </form>
      </div>
      <SiteFooter />
    </div>
  );
}

function Section({ step, title, icon, children }: { step: number; title: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="border border-border rounded-2xl p-6 space-y-3">
      <div className="flex items-center gap-3">
        <span className="size-7 rounded-full bg-foreground text-background text-xs font-bold inline-flex items-center justify-center">{step}</span>
        <h2 className="font-bold inline-flex items-center gap-2">{icon}{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-xs text-muted-foreground">{label}</span>
      <input {...props} className="w-full mt-1 bg-secondary rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-foreground" />
    </label>
  );
}

function RadioCard({ checked, onChange, title, desc, price }: { checked: boolean; onChange: () => void; title: string; desc: string; price: string }) {
  return (
    <label className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer transition-smooth ${checked ? "border-foreground bg-secondary" : "border-border"}`}>
      <input type="radio" checked={checked} onChange={onChange} className="accent-foreground" />
      <div className="flex-1">
        <div className="text-sm font-medium">{title}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
      <div className="text-sm font-semibold">{price}</div>
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
