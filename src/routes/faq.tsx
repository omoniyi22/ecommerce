import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

export const Route = createFileRoute("/faq")({
  component: FAQPage,
  head: () => ({
    meta: [
      { title: "Help & FAQ — ShopVista" },
      { name: "description", content: "Answers to common questions about shipping, returns, payments and orders." },
    ],
  }),
});

const faqs = [
  {
    section: "Orders & Shipping",
    items: [
      { q: "How long does shipping take?", a: "Standard shipping arrives in 3–5 business days. Express delivers in 1–2 days." },
      { q: "How do I track my order?", a: "Use the tracking link in your confirmation email or visit Account → Orders." },
      { q: "Do you ship internationally?", a: "Yes, to 80+ countries. Duties and taxes may apply at checkout." },
    ],
  },
  {
    section: "Returns & Refunds",
    items: [
      { q: "What is your return policy?", a: "Hassle-free returns within 30 days of delivery for unworn, unused items." },
      { q: "How long do refunds take?", a: "5–7 business days after we receive your return." },
    ],
  },
  {
    section: "Payments",
    items: [
      { q: "What payment methods do you accept?", a: "Major credit/debit cards, PayPal, Apple Pay, Google Pay, and cash on delivery." },
      { q: "Is checkout secure?", a: "Yes. All payments are processed over 256-bit SSL encryption." },
    ],
  },
];

function FAQPage() {
  const [q, setQ] = useState("");
  const filtered = faqs.map((s) => ({
    ...s,
    items: s.items.filter((i) => i.q.toLowerCase().includes(q.toLowerCase()) || i.a.toLowerCase().includes(q.toLowerCase())),
  })).filter((s) => s.items.length > 0);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="container mx-auto px-6 md:px-10 lg:px-14 pb-16 max-w-3xl">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "FAQ" }]} />
        <h1 className="text-3xl md:text-4xl font-bold text-center">How can we help?</h1>
        <div className="mt-6 flex items-center bg-secondary rounded-full px-5 py-3">
          <Search className="size-4 text-muted-foreground mr-2" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search help articles..."
            className="flex-1 bg-transparent outline-none text-sm"
          />
        </div>

        <div className="mt-10 space-y-10">
          {filtered.map((s) => (
            <section key={s.section}>
              <h2 className="text-lg font-bold mb-3">{s.section}</h2>
              <div className="space-y-2">
                {s.items.map((it) => (
                  <Item key={it.q} q={it.q} a={it.a} />
                ))}
              </div>
            </section>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-10">No results. Try a different keyword.</p>
          )}
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}

function Item({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-2xl">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between p-4 text-left">
        <span className="font-medium text-sm">{q}</span>
        <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="px-4 pb-4 text-sm text-muted-foreground">{a}</div>}
    </div>
  );
}
