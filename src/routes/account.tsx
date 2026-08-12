import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { User, Package, MapPin, CreditCard, Heart, LogOut, ChevronRight } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

export const Route = createFileRoute("/account")({
  component: AccountPage,
  head: () => ({ meta: [{ title: "Account — ShopVista" }] }),
});

const tabs = [
  { key: "profile", label: "Profile", icon: User },
  { key: "orders", label: "Orders", icon: Package },
  { key: "addresses", label: "Addresses", icon: MapPin },
  { key: "payments", label: "Payments", icon: CreditCard },
  { key: "wishlist", label: "Wishlist", icon: Heart },
] as const;

function AccountPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("profile");

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="container mx-auto px-6 md:px-10 lg:px-14 pb-16">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Account" }]} />
        <div className="flex items-center gap-4 mb-8">
          <div className="size-16 rounded-full bg-brand/15 text-brand text-xl font-bold flex items-center justify-center">
            JD
          </div>
          <div>
            <h1 className="text-2xl font-bold">Hi, Jane!</h1>
            <p className="text-sm text-muted-foreground">jane@example.com · Member since 2024</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-[240px_1fr] gap-8">
          <aside className="space-y-1">
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-smooth ${
                    active ? "bg-foreground text-background" : "hover:bg-secondary"
                  }`}
                >
                  <Icon className="size-4" />
                  <span className="flex-1 text-left">{t.label}</span>
                </button>
              );
            })}
            <button
              onClick={() => navigate({ to: "/" })}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm hover:bg-secondary text-muted-foreground"
            >
              <LogOut className="size-4" /> Sign out
            </button>
          </aside>

          <div className="border border-border rounded-2xl p-6 min-h-[400px]">
            {tab === "profile" && <Profile />}
            {tab === "orders" && <Orders />}
            {tab === "addresses" && <Addresses />}
            {tab === "payments" && <Payments />}
            {tab === "wishlist" && (
              <div className="text-center py-8">
                <p className="text-muted-foreground">Manage your wishlist on its own page.</p>
                <Link to="/wishlist" className="inline-block mt-4 bg-foreground text-background px-6 py-2.5 rounded-full text-sm font-semibold">
                  Open Wishlist
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}

function Profile() {
  return (
    <div className="space-y-4 max-w-md">
      <h2 className="font-bold text-lg">Profile information</h2>
      <Field label="Full name" defaultValue="Jane Doe" />
      <Field label="Email" defaultValue="jane@example.com" type="email" />
      <Field label="Phone" defaultValue="+1 (555) 123-4567" />
      <button className="bg-foreground text-background px-6 py-2.5 rounded-full text-sm font-semibold hover:opacity-90 transition-smooth">
        Save Changes
      </button>
    </div>
  );
}

function Orders() {
  const orders = [
    { id: "SV-12345678", date: "May 1, 2026", total: "$84.98", status: "Delivered" },
    { id: "SV-12340001", date: "Apr 14, 2026", total: "$299.99", status: "Shipped" },
    { id: "SV-12330002", date: "Mar 22, 2026", total: "$49.99", status: "Delivered" },
  ];
  return (
    <div className="space-y-3">
      <h2 className="font-bold text-lg">Order history</h2>
      {orders.map((o) => (
        <Link
          key={o.id}
          to="/track/$orderId"
          params={{ orderId: o.id }}
          className="flex items-center justify-between p-4 border border-border rounded-xl hover:bg-secondary transition-smooth"
        >
          <div>
            <div className="font-semibold text-sm">#{o.id}</div>
            <div className="text-xs text-muted-foreground">{o.date} · {o.total}</div>
          </div>
          <div className="flex items-center gap-3">
            <span className={`text-xs px-3 py-1 rounded-full font-medium ${o.status === "Delivered" ? "bg-secondary" : "bg-brand/15 text-brand"}`}>
              {o.status}
            </span>
            <ChevronRight className="size-4 text-muted-foreground" />
          </div>
        </Link>
      ))}
    </div>
  );
}

function Addresses() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-lg">Saved addresses</h2>
        <button className="text-sm font-semibold text-brand">+ Add new</button>
      </div>
      {[
        { tag: "Home", addr: "221B Baker Street, London, NW1 6XE" },
        { tag: "Office", addr: "1 Infinite Loop, Cupertino, CA 95014" },
      ].map((a) => (
        <div key={a.tag} className="p-4 border border-border rounded-xl flex justify-between gap-3">
          <div>
            <div className="text-xs uppercase tracking-wide text-muted-foreground">{a.tag}</div>
            <div className="text-sm mt-1">{a.addr}</div>
          </div>
          <div className="flex gap-3 text-xs font-semibold">
            <button>Edit</button>
            <button className="text-destructive">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

function Payments() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-lg">Payment methods</h2>
        <button className="text-sm font-semibold text-brand">+ Add card</button>
      </div>
      <div className="p-5 border border-border rounded-xl flex justify-between items-center bg-gradient-to-br from-foreground to-muted-foreground text-background">
        <div>
          <div className="text-xs opacity-70">Visa ending in</div>
          <div className="font-mono text-lg tracking-widest">•••• 4242</div>
        </div>
        <div className="text-xs opacity-70">12/27</div>
      </div>
    </div>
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
