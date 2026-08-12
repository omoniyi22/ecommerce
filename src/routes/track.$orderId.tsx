import { createFileRoute, Link } from "@tanstack/react-router";
import { Package, Check, Truck, Home } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

export const Route = createFileRoute("/track/$orderId")({
  component: TrackPage,
  head: ({ params }) => ({ meta: [{ title: `Track order ${params.orderId} — ShopVista` }] }),
});

const steps = [
  { key: "ordered", label: "Order placed", icon: Check, desc: "We've received your order." },
  { key: "packed", label: "Packed", icon: Package, desc: "Your items are packed and ready." },
  { key: "shipped", label: "Shipped", icon: Truck, desc: "On the way to you." },
  { key: "delivered", label: "Delivered", icon: Home, desc: "Enjoy your purchase!" },
];

function TrackPage() {
  const { orderId } = Route.useParams();
  const currentStep = 2; // shipped

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="container mx-auto px-6 md:px-10 lg:px-14 pb-16 max-w-3xl">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Account", to: "/account" }, { label: `Track ${orderId}` }]} />
        <h1 className="text-3xl md:text-4xl font-bold">Track Order</h1>
        <p className="text-muted-foreground mt-1">Order #{orderId}</p>

        <div className="mt-8 border border-border rounded-2xl p-6">
          <div className="flex justify-between text-xs text-muted-foreground mb-2">
            <span>Carrier: ShopVista Express</span>
            <span>ETA: 2 days</span>
          </div>
          <div className="relative mt-6">
            <div className="absolute top-5 left-5 right-5 h-0.5 bg-border" />
            <div
              className="absolute top-5 left-5 h-0.5 bg-brand transition-all"
              style={{ width: `calc(${(currentStep / (steps.length - 1)) * 100}% - 10px)` }}
            />
            <div className="relative grid grid-cols-4 gap-2">
              {steps.map((s, i) => {
                const Icon = s.icon;
                const done = i <= currentStep;
                return (
                  <div key={s.key} className="text-center">
                    <div className={`mx-auto size-10 rounded-full flex items-center justify-center transition-smooth ${done ? "bg-brand text-brand-foreground" : "bg-secondary text-muted-foreground"}`}>
                      <Icon className="size-4" />
                    </div>
                    <div className={`text-xs font-semibold mt-2 ${done ? "" : "text-muted-foreground"}`}>{s.label}</div>
                    <div className="text-[10px] text-muted-foreground hidden sm:block">{s.desc}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="font-bold mb-3">Activity</h2>
          <ol className="border-l-2 border-border ml-2 space-y-5">
            {[
              { time: "Today, 10:24 AM", text: "Out for delivery in your area." },
              { time: "Yesterday, 6:12 PM", text: "Arrived at local distribution center." },
              { time: "2 days ago", text: "Shipped from warehouse." },
              { time: "3 days ago", text: "Order confirmed and processing." },
            ].map((e, idx) => (
              <li key={idx} className="relative pl-5">
                <span className="absolute -left-[7px] top-1.5 size-3 rounded-full bg-brand" />
                <div className="text-xs text-muted-foreground">{e.time}</div>
                <div className="text-sm">{e.text}</div>
              </li>
            ))}
          </ol>
        </div>

        <Link to="/account" className="inline-block mt-10 text-sm text-muted-foreground hover:text-foreground">← Back to account</Link>
      </div>
      <SiteFooter />
    </div>
  );
}
