import { useState } from "react";
import { Mail, Check } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section className="container mx-auto px-6 md:px-10 lg:px-14 mt-14">
      <div className="rounded-3xl bg-foreground text-background px-6 py-12 md:px-14 md:py-16 flex flex-col md:flex-row items-center gap-8 justify-between">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 text-brand text-xs font-semibold uppercase tracking-wide mb-3">
            <Mail className="size-4" /> Stay in the loop
          </div>
          <h2 className="text-2xl md:text-4xl font-bold leading-tight">
            Get 10% off your first order
          </h2>
          <p className="text-background/70 mt-2 text-sm md:text-base">
            Join 50,000+ shoppers and be first to know about new drops, deals,
            and exclusive members-only offers.
          </p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
          className="w-full md:w-auto flex items-center bg-background text-foreground rounded-full p-1.5 min-w-[320px]"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 bg-transparent outline-none text-sm px-4"
          />
          <button
            type="submit"
            className="bg-brand text-brand-foreground rounded-full px-5 py-2.5 text-sm font-semibold inline-flex items-center gap-2 hover:opacity-90 transition-smooth"
          >
            {done ? <><Check className="size-4" /> Subscribed</> : "Subscribe"}
          </button>
        </form>
      </div>
    </section>
  );
}
