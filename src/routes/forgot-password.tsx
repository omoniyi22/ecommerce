import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

export const Route = createFileRoute("/forgot-password")({
  component: ForgotPage,
  head: () => ({ meta: [{ title: "Reset password — ShopVista" }] }),
});

function ForgotPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader />
      <main className="flex-1 container mx-auto px-6 md:px-10 lg:px-14 py-12 flex justify-center">
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-bold text-center">Reset your password</h1>
          <p className="text-muted-foreground text-sm text-center mt-2">
            Enter your email and we'll send you a reset link.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Reset link sent! (demo)");
            }}
            className="mt-8 space-y-3"
          >
            <input
              type="email"
              required
              placeholder="Email"
              className="w-full bg-secondary rounded-full px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-foreground"
            />
            <button className="w-full bg-foreground text-background py-3 rounded-full font-semibold hover:opacity-90 transition-smooth">
              Send Reset Link
            </button>
          </form>
          <p className="text-center text-sm mt-6">
            <Link to="/login" className="text-brand hover:underline">← Back to sign in</Link>
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
