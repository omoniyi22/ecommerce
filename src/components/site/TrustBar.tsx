import { Star, RotateCcw, ShieldCheck, Headphones, Users } from "lucide-react";

const items = [
  { icon: Star, title: "4.8/5 Customer Rating", desc: "Based on 10,000+ reviews" },
  { icon: RotateCcw, title: "30-Day Returns", desc: "Hassle free returns" },
  { icon: ShieldCheck, title: "100% Secure Checkout", desc: "Your data is safe with us" },
  { icon: Headphones, title: "24/7 Customer Support", desc: "We're here to help" },
  { icon: Users, title: "Trusted by 1M+ Customers", desc: "Join our happy community" },
];

export function TrustBar() {
  return (
    <section className="container mx-auto px-6 md:px-10 lg:px-14 mt-12 py-8 border-y border-border grid grid-cols-2 md:grid-cols-5 gap-6">
      {items.map((it) => (
        <div key={it.title} className="flex items-center gap-3">
          <it.icon className="size-6 text-brand shrink-0" />
          <div>
            <div className="text-sm font-semibold">{it.title}</div>
            <div className="text-xs text-muted-foreground">{it.desc}</div>
          </div>
        </div>
      ))}
    </section>
  );
}
