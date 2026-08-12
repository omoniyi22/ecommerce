import { Link } from "@tanstack/react-router";

const cols: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "All Categories", to: "/categories" },
      { label: "Wishlist", to: "/wishlist" },
      { label: "Cart", to: "/cart" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Contact Us", to: "/contact" },
      { label: "FAQ", to: "/faq" },
      { label: "Returns", to: "/returns" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Sign in", to: "/login" },
      { label: "My Account", to: "/account" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-foreground text-background">
      <div className="container mx-auto px-6 md:px-10 lg:px-14 py-12 grid md:grid-cols-4 gap-8">
        <div>
          <div className="text-2xl font-bold">
            Shop<span className="text-brand">Vista</span>
          </div>
          <p className="text-sm text-background/70 mt-3 max-w-xs">
            Curated essentials for everyday life. Quality you can trust, delivered to your door.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="font-semibold mb-3">{c.title}</h4>
            <ul className="space-y-2 text-sm text-background/70">
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to as "/"} className="hover:text-brand transition-smooth">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-background/10">
        <div className="container mx-auto px-6 md:px-10 lg:px-14 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-background/60">
          <span>© {new Date().getFullYear()} ShopVista. All rights reserved.</span>
          <div className="flex gap-4">
            <Link to="/returns" className="hover:text-brand transition-smooth">Returns</Link>
            <Link to="/faq" className="hover:text-brand transition-smooth">FAQ</Link>
            <Link to="/contact" className="hover:text-brand transition-smooth">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
