import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Search, User, Heart, ShoppingCart, Menu, X,
  Home, Sparkles, Flame, Tag, LayoutGrid, Package,
  Truck, RotateCcw, HelpCircle, Phone, Info, LogIn,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { categories } from "@/lib/catalog";

const menuSections: {
  heading: string;
  items: { label: string; to: string; params?: any; icon: any }[];
}[] = [
  {
    heading: "Shop",
    items: [
      { label: "Home", to: "/", icon: Home },
      { label: "New Arrivals", to: "/categories", icon: Sparkles },
      { label: "Best Sellers", to: "/categories", icon: Flame },
      { label: "Deals", to: "/categories", icon: Tag },
      { label: "All Categories", to: "/categories", icon: LayoutGrid },
    ],
  },
  {
    heading: "Account",
    items: [
      { label: "My Account", to: "/account", icon: User },
      { label: "Wishlist", to: "/wishlist", icon: Heart },
      { label: "Cart", to: "/cart", icon: ShoppingCart },
      { label: "Sign In", to: "/login", icon: LogIn },
    ],
  },
  {
    heading: "Orders & Help",
    items: [
      { label: "Track Order", to: "/track/$orderId", params: { orderId: "demo" }, icon: Package },
      { label: "Shipping & Returns", to: "/returns", icon: RotateCcw },
      { label: "FAQ", to: "/faq", icon: HelpCircle },
      { label: "Contact", to: "/contact", icon: Phone },
      { label: "About", to: "/about", icon: Info },
    ],
  },
];
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

const topNav: { label: string; to: "/categories" }[] = [
  { label: "New Arrivals", to: "/categories" },
  { label: "Best Sellers", to: "/categories" },
  { label: "Deals", to: "/categories" },
];

export function SiteHeader() {
  const store = useStore();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [catOpen, setCatOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const cartCount = store.items.reduce((s, i) => s + i.qty, 0);
  const wishCount = store.wishlist.length;

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/search", search: { q } });
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      {/* Announcement */}
      <div className="bg-foreground text-background text-xs">
        <div className="container mx-auto flex items-center justify-between px-6 md:px-10 lg:px-14 py-2">
          <span className="hidden sm:inline">Free Shipping on orders over $50</span>
          <span className="hidden md:inline">
            Extra 10% off your first order · Use code{" "}
            <span className="text-brand font-semibold">WELCOME10</span>
          </span>
          <span>USD ▾</span>
        </div>
      </div>

      {/* Main row */}
      <div className="container mx-auto px-6 md:px-10 lg:px-14 py-4 flex items-center gap-4 md:gap-6">
        <button
          className="lg:hidden -ml-1 p-1"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
        >
          <Menu className="size-6" />
        </button>

        <Link to="/" className="text-xl md:text-2xl font-bold tracking-tight shrink-0">
          Shop<span className="text-brand">Vista</span>
        </Link>

        <form
          onSubmit={submitSearch}
          className="flex-1 hidden md:flex items-center bg-secondary rounded-full px-5 py-3"
        >
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
            placeholder="Search for products, brands and more..."
          />
          <button type="submit" aria-label="Search">
            <Search className="size-4 text-muted-foreground" />
          </button>
        </form>

        <nav className="ml-auto flex items-center gap-3 sm:gap-5 text-sm">
          <Link
            to="/account"
            className="hidden sm:flex flex-col items-center gap-0.5 hover:text-brand transition-smooth"
          >
            <User className="size-5" />
            <span className="text-xs">Account</span>
          </Link>
          <Link
            to="/wishlist"
            className="relative hidden sm:flex flex-col items-center gap-0.5 hover:text-brand transition-smooth"
          >
            <Heart className="size-5" />
            <span className="text-xs">Wishlist</span>
            {wishCount > 0 && (
              <span className="absolute -top-1 right-1 bg-brand text-brand-foreground text-[10px] rounded-full size-4 flex items-center justify-center font-semibold">
                {wishCount}
              </span>
            )}
          </Link>
          <Link
            to="/cart"
            className="relative flex flex-col items-center gap-0.5 hover:text-brand transition-smooth"
          >
            <ShoppingCart className="size-5" />
            <span className="text-xs hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-brand text-brand-foreground text-[10px] rounded-full size-5 flex items-center justify-center font-semibold">
                {cartCount}
              </span>
            )}
          </Link>
        </nav>
      </div>

      {/* Mobile search */}
      <div className="md:hidden px-6 pb-3">
        <form
          onSubmit={submitSearch}
          className="flex items-center bg-secondary rounded-full px-4 py-2.5"
        >
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
            placeholder="Search products..."
          />
          <button type="submit" aria-label="Search">
            <Search className="size-4 text-muted-foreground" />
          </button>
        </form>
      </div>

      {/* Desktop secondary nav */}
      <div className="hidden lg:block border-t border-border">
        <div className="container mx-auto px-6 md:px-10 lg:px-14 py-3 flex items-center gap-8">
          <button
            type="button"
            onClick={() => setCatOpen(true)}
            className="flex items-center gap-2 text-sm font-semibold pr-6 border-r border-border hover:text-brand transition-smooth"
          >
            <Menu className="size-4" />
            Menu
          </button>
          {topNav.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="text-sm font-medium whitespace-nowrap hover:text-brand transition-smooth"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/categories"
            className="ml-auto text-xs text-muted-foreground hover:text-brand transition-smooth"
          >
            Browse all collections →
          </Link>
        </div>
      </div>

      {/* Menu sidebar (Sheet) */}
      <Sheet open={catOpen} onOpenChange={setCatOpen}>
        <SheetContent side="left" className="w-80 sm:w-96 p-0 flex flex-col">
          <SheetHeader className="px-6 py-5 border-b border-border">
            <SheetTitle className="text-lg">
              Shop<span className="text-brand">Vista</span> Menu
            </SheetTitle>
            <p className="text-xs text-muted-foreground">
              Quick access to everything in the store
            </p>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto py-3">
            {menuSections.map((section) => (
              <div key={section.heading} className="mb-2">
                <div className="px-6 py-2 text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">
                  {section.heading}
                </div>
                {section.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.label}
                      to={item.to as any}
                      params={item.params}
                      onClick={() => setCatOpen(false)}
                      className="flex items-center gap-3 px-6 py-2.5 text-sm hover:bg-secondary transition-smooth"
                    >
                      <Icon className="size-4 text-muted-foreground" />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="px-6 py-4 border-t border-border space-y-2">
            <Link
              to="/categories"
              onClick={() => setCatOpen(false)}
              className="block w-full text-center text-sm font-semibold bg-foreground text-background py-2.5 rounded-full hover:opacity-90 transition-smooth"
            >
              Browse all categories
            </Link>
            <p className="text-[11px] text-center text-muted-foreground flex items-center justify-center gap-1">
              <Truck className="size-3" /> Free shipping on orders over $50
            </p>
          </div>
        </SheetContent>
      </Sheet>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="absolute inset-0 bg-foreground/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-background flex flex-col animate-in slide-in-from-left duration-300">
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <span className="text-lg font-bold">
                Shop<span className="text-brand">Vista</span>
              </span>
              <button onClick={() => setMobileOpen(false)} aria-label="Close">
                <X className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-2">
              <div className="px-6 py-2 text-[11px] uppercase tracking-wide text-muted-foreground">
                Browse
              </div>
              {topNav.map((it) => (
                <Link
                  key={it.label}
                  to={it.to}
                  onClick={() => setMobileOpen(false)}
                  className="block px-6 py-3 text-sm font-medium hover:bg-secondary transition-smooth"
                >
                  {it.label}
                </Link>
              ))}
              <div className="px-6 py-2 mt-2 text-[11px] uppercase tracking-wide text-muted-foreground">
                Categories
              </div>
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  to="/category/$slug"
                  params={{ slug: c.slug }}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 px-6 py-2.5 hover:bg-secondary transition-smooth"
                >
                  <img src={c.image} alt={c.name} className="size-8 rounded-md object-cover" />
                  <span className="text-sm">{c.name}</span>
                </Link>
              ))}
              <div className="px-6 py-2 mt-2 text-[11px] uppercase tracking-wide text-muted-foreground">
                Account
              </div>
              <Link to="/account" onClick={() => setMobileOpen(false)} className="block px-6 py-3 text-sm hover:bg-secondary">My Account</Link>
              <Link to="/wishlist" onClick={() => setMobileOpen(false)} className="block px-6 py-3 text-sm hover:bg-secondary">Wishlist ({wishCount})</Link>
              <Link to="/cart" onClick={() => setMobileOpen(false)} className="block px-6 py-3 text-sm hover:bg-secondary">Cart ({cartCount})</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
