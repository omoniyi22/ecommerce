import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Truck, Mail } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

export const Route = createFileRoute("/order-confirmation/$orderId")({
  component: OrderConfirmation,
  head: ({ params }) => ({ meta: [{ title: `Order ${params.orderId} confirmed — ShopVista` }] }),
});

function OrderConfirmation() {
  const { orderId } = Route.useParams();
  const eta = new Date(Date.now() + 1000 * 60 * 60 * 24 * 4).toLocaleDateString(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="container mx-auto px-6 md:px-10 lg:px-14 py-16 max-w-2xl">
        <div className="text-center">
          <div className="mx-auto mb-5 size-16 rounded-full bg-brand/15 flex items-center justify-center">
            <CheckCircle2 className="size-8 text-brand" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold">Thank you for your order!</h1>
          <p className="text-muted-foreground mt-2">
            Your order <span className="font-semibold text-foreground">#{orderId}</span> has been received.
          </p>
        </div>

        <div className="mt-10 border border-border rounded-2xl p-6 space-y-4">
          <Row icon={<Truck className="size-4" />} label="Estimated delivery" value={eta} />
          <Row icon={<Mail className="size-4" />} label="Confirmation sent to" value="your email" />
          <div className="border-t border-border pt-4 text-sm text-muted-foreground">
            We'll send tracking details as soon as your order ships. You can also track it from your account.
          </div>
        </div>

        <div className="mt-8 grid sm:grid-cols-2 gap-3">
          <Link to="/track/$orderId" params={{ orderId }} className="text-center bg-foreground text-background py-3 rounded-full font-medium hover:opacity-90 transition-smooth">
            Track Order
          </Link>
          <Link to="/" className="text-center border border-border py-3 rounded-full font-medium hover:bg-secondary transition-smooth">
            Continue Shopping
          </Link>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="size-9 rounded-full bg-secondary flex items-center justify-center">{icon}</div>
      <div>
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-sm font-semibold">{value}</div>
      </div>
    </div>
  );
}
