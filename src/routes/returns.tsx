import { createFileRoute, Link } from "@tanstack/react-router";
import { RotateCcw, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

export const Route = createFileRoute("/returns")({
  component: ReturnsPage,
  head: () => ({
    meta: [
      { title: "Returns & Refunds — ShopVista" },
      { name: "description", content: "Our 30-day hassle-free return and refund policy." },
    ],
  }),
});

function ReturnsPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="container mx-auto px-6 md:px-10 lg:px-14 pb-16 max-w-3xl">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Returns" }]} />
        <div className="text-center">
          <RotateCcw className="size-10 mx-auto text-brand" />
          <h1 className="text-3xl md:text-4xl font-bold mt-3">Returns & Refunds</h1>
          <p className="text-muted-foreground mt-2">Easy returns within 30 days of delivery.</p>
        </div>

        <div className="grid sm:grid-cols-3 gap-3 mt-10">
          <Stat icon={<Clock className="size-5" />} value="30 days" label="Return window" />
          <Stat icon={<CheckCircle2 className="size-5" />} value="5–7 days" label="Refund processing" />
          <Stat icon={<AlertCircle className="size-5" />} value="Free" label="On most items" />
        </div>

        <Section title="How to return">
          <ol className="list-decimal pl-5 space-y-1.5 text-sm">
            <li>Visit your account and select the order.</li>
            <li>Choose items to return and pick a reason.</li>
            <li>Print the prepaid return label.</li>
            <li>Drop off at any carrier location within 30 days.</li>
          </ol>
        </Section>

        <Section title="Eligibility">
          <ul className="list-disc pl-5 space-y-1.5 text-sm">
            <li>Items must be unused, unworn and in original packaging.</li>
            <li>Final sale, perishables, intimates and gift cards are non-returnable.</li>
            <li>Beauty products must be unopened and sealed.</li>
          </ul>
        </Section>

        <Section title="Refunds">
          <p className="text-sm">
            Once we receive your return, refunds are issued to the original payment method within 5–7 business days. Shipping costs are
            non-refundable except for defective or incorrect items.
          </p>
        </Section>

        <div className="mt-12 text-center">
          <Link to="/account" className="inline-block bg-foreground text-background px-6 py-3 rounded-full text-sm font-semibold">
            Start a Return
          </Link>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="border border-border rounded-2xl p-5 text-center">
      <div className="text-brand mx-auto inline-flex">{icon}</div>
      <div className="font-bold text-lg mt-2">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-bold mb-3">{title}</h2>
      <div className="border border-border rounded-2xl p-5">{children}</div>
    </section>
  );
}
