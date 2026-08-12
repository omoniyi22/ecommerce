import { Link } from "@tanstack/react-router";
import { Heart, Star } from "lucide-react";
import type { Product } from "@/lib/catalog";
import { formatMoney } from "@/lib/catalog";
import { cart, useStore, wishlist } from "@/lib/store";

export function ProductCard({ product }: { product: Product }) {
  const store = useStore();
  const liked = store.wishlist.includes(product.id);
  return (
    <article className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-elevated transition-smooth flex flex-col">
      <Link to="/product/$slug" params={{ slug: product.slug }} className="block relative aspect-square bg-secondary overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
          loading="lazy"
        />
        {product.badges?.[0] && (
          <span className="absolute top-2 left-2 bg-foreground text-background text-[10px] font-semibold px-2 py-1 rounded-full">
            {product.badges[0]}
          </span>
        )}
        <button
          type="button"
          aria-label="Add to wishlist"
          onClick={(e) => {
            e.preventDefault();
            wishlist.toggle(product.id);
          }}
          className={`absolute top-2 right-2 size-8 rounded-full bg-background/90 flex items-center justify-center shadow-card transition-smooth ${liked ? "text-brand" : "hover:text-brand"}`}
        >
          <Heart className={`size-4 ${liked ? "fill-current" : ""}`} />
        </button>
      </Link>
      <div className="p-4 space-y-1.5 flex-1 flex flex-col">
        <div className="text-[11px] uppercase tracking-wide text-muted-foreground">{product.brand}</div>
        <Link to="/product/$slug" params={{ slug: product.slug }} className="text-sm font-medium line-clamp-2 min-h-[2.5rem] hover:text-brand transition-smooth">
          {product.name}
        </Link>
        <div className="flex items-baseline gap-2">
          <span className="font-bold">{formatMoney(product.price)}</span>
          {product.was && (
            <span className="text-xs text-muted-foreground line-through">{formatMoney(product.was)}</span>
          )}
        </div>
        <div className="flex items-center gap-1 text-xs">
          <Star className="size-3 fill-brand text-brand" />
          <span className="font-medium">{product.rating}</span>
          <span className="text-muted-foreground">({product.reviews.toLocaleString()})</span>
        </div>
        <button
          onClick={() => cart.add(product.id)}
          className="mt-2 w-full text-xs font-semibold bg-secondary hover:bg-foreground hover:text-background py-2 rounded-full transition-smooth"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}
