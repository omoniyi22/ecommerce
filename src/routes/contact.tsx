import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact Us — ShopVista" },
      { name: "description", content: "Get in touch with the ShopVista team." },
    ],
  }),
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="container mx-auto px-6 md:px-10 lg:px-14 pb-16">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Contact" }]} />
        <h1 className="text-3xl md:text-4xl font-bold">We'd love to hear from you</h1>
        <p className="text-muted-foreground mt-2 max-w-xl">Questions about your order, our products, or partnerships? Drop us a line.</p>

        <div className="grid lg:grid-cols-[1fr_360px] gap-10 mt-10">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-3 max-w-2xl"
          >
            <div className="grid sm:grid-cols-2 gap-3">
              <Field label="Name" required />
              <Field label="Email" type="email" required />
            </div>
            <Field label="Subject" required />
            <label className="block">
              <span className="text-xs text-muted-foreground">Message</span>
              <textarea
                required
                rows={6}
                maxLength={1000}
                className="w-full mt-1 bg-secondary rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-foreground resize-none"
              />
            </label>
            <button className="bg-foreground text-background px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-smooth">
              {sent ? "Message Sent ✓" : "Send Message"}
            </button>
          </form>

          <aside className="space-y-4">
            <Info icon={<Mail className="size-4" />} title="Email" value="hello@shopvista.com" />
            <Info icon={<Phone className="size-4" />} title="Phone" value="+1 (555) 010-2024" />
            <Info icon={<MessageSquare className="size-4" />} title="Live chat" value="Mon–Fri, 9am–6pm" />
            <Info icon={<MapPin className="size-4" />} title="HQ" value="123 Market Street, San Francisco, CA" />
          </aside>
        </div>
      </div>
      <SiteFooter />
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

function Info({ icon, title, value }: { icon: React.ReactNode; title: string; value: string }) {
  return (
    <div className="border border-border rounded-2xl p-5 flex items-start gap-3">
      <div className="size-9 rounded-full bg-secondary flex items-center justify-center shrink-0">{icon}</div>
      <div>
        <div className="text-xs text-muted-foreground">{title}</div>
        <div className="text-sm font-semibold">{value}</div>
      </div>
    </div>
  );
}
