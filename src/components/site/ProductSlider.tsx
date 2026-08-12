import { useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { ProductCard } from "@/components/site/ProductCard";
import type { Product } from "@/lib/catalog";

export function ProductSlider({
  title,
  subtitle,
  products,
  viewAllTo = "/categories",
}: {
  title: string;
  subtitle?: string;
  products: Product[];
  viewAllTo?: "/categories";
}) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <section className="container mx-auto px-6 md:px-10 lg:px-14 mt-14">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold">{title}</h2>
          {subtitle && (
            <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => scroll(-1)}
            aria-label="Previous"
            className="hidden sm:inline-flex size-9 rounded-full border border-border items-center justify-center hover:bg-secondary transition-smooth"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            onClick={() => scroll(1)}
            aria-label="Next"
            className="hidden sm:inline-flex size-9 rounded-full border border-border items-center justify-center hover:bg-secondary transition-smooth"
          >
            <ChevronRight className="size-4" />
          </button>
          <Link
            to={viewAllTo}
            className="text-sm font-medium inline-flex items-center gap-1 hover:text-brand transition-smooth"
          >
            View All <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
      <div
        ref={ref}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 -mx-6 px-6 md:mx-0 md:px-0 scroll-smooth no-scrollbar"
        style={{ scrollbarWidth: "none" }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            className="snap-start shrink-0 w-[60%] sm:w-[40%] md:w-[28%] lg:w-[22%] xl:w-[18%]"
          >
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
