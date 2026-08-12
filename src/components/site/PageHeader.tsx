import { Link } from "@tanstack/react-router";

export function PageHeader({
  title,
  subtitle,
  centered = false,
}: {
  title: string;
  subtitle?: string;
  centered?: boolean;
}) {
  return (
    <header className={`py-8 ${centered ? "text-center" : ""}`}>
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h1>
      {subtitle && <p className="mt-2 text-muted-foreground max-w-2xl">{subtitle}</p>}
    </header>
  );
}

export function EmptyState({
  title,
  desc,
  ctaLabel,
  ctaTo,
}: {
  title: string;
  desc: string;
  ctaLabel: string;
  ctaTo: string;
}) {
  return (
    <div className="py-20 text-center max-w-md mx-auto">
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="text-muted-foreground mt-2">{desc}</p>
      <Link
        to={ctaTo}
        className="inline-flex mt-6 items-center bg-foreground text-background px-6 py-3 rounded-full font-medium hover:opacity-90 transition-smooth"
      >
        {ctaLabel}
      </Link>
    </div>
  );
}
