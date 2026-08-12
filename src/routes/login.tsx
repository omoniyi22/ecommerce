import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

export const Route = createFileRoute("/login")({
  component: LoginPage,
  head: () => ({ meta: [{ title: "Sign in — ShopVista" }] }),
});

function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [show, setShow] = useState(false);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader />
      <main className="flex-1 container mx-auto px-6 md:px-10 lg:px-14 py-12 flex justify-center">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold">{mode === "signin" ? "Welcome back" : "Create your account"}</h1>
            <p className="text-muted-foreground mt-2 text-sm">
              {mode === "signin" ? "Sign in to continue shopping." : "Join ShopVista in seconds."}
            </p>
          </div>

          <div className="space-y-3">
            <SocialBtn label="Continue with Google" />
            <SocialBtn label="Continue with Apple" />
          </div>

          <div className="flex items-center gap-3 my-6 text-xs text-muted-foreground">
            <div className="flex-1 h-px bg-border" /> OR <div className="flex-1 h-px bg-border" />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigate({ to: "/account" });
            }}
            className="space-y-3"
          >
            {mode === "signup" && (
              <Field icon={<User className="size-4" />} placeholder="Full name" required />
            )}
            <Field icon={<Mail className="size-4" />} type="email" placeholder="Email" required />
            <div className="relative">
              <Field
                icon={<Lock className="size-4" />}
                type={show ? "text" : "password"}
                placeholder="Password"
                required
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                aria-label="Toggle password"
              >
                {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {mode === "signin" && (
              <div className="flex justify-between text-xs">
                <label className="flex items-center gap-2"><input type="checkbox" /> Remember me</label>
                <Link to="/forgot-password" className="text-brand hover:underline">Forgot password?</Link>
              </div>
            )}
            <button type="submit" className="w-full bg-foreground text-background py-3 rounded-full font-semibold hover:opacity-90 transition-smooth">
              {mode === "signin" ? "Sign In" : "Create Account"}
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            {mode === "signin" ? "Don't have an account?" : "Already a member?"}{" "}
            <button onClick={() => setMode(mode === "signin" ? "signup" : "signin")} className="text-brand font-semibold hover:underline">
              {mode === "signin" ? "Sign up" : "Sign in"}
            </button>
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function SocialBtn({ label }: { label: string }) {
  return (
    <button type="button" className="w-full border border-border rounded-full py-2.5 text-sm font-medium hover:bg-secondary transition-smooth">
      {label}
    </button>
  );
}

function Field({ icon, ...props }: { icon: React.ReactNode } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">{icon}</span>
      <input {...props} className="w-full bg-secondary rounded-full pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-foreground" />
    </div>
  );
}
