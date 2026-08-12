import { ArrowRight, Heart, Star } from "lucide-react";
import watch from "@/assets/p-watch.jpg";
import earbuds from "@/assets/p-earbuds.jpg";
import bag from "@/assets/p-bag.jpg";
import shoes from "@/assets/p-shoes.jpg";
import perfume from "@/assets/p-perfume.jpg";
import sunglasses from "@/assets/p-sunglasses.jpg";

const products = [
  { name: "Wave Call 2 Smartwatch", price: 49.99, was: 89.99, rating: 4.8, reviews: 1234, img: watch },
  { name: "WH-1000XM5 Wireless Headphones", price: 299.99, was: 399.99, rating: 4.7, reviews: 890, img: earbuds },
  { name: "Lavie Women's Sling Bag", price: 34.99, was: 59.99, rating: 4.6, reviews: 567, img: bag },
  { name: "Adidas Men's Running Shoes", price: 59.99, was: 79.99, rating: 4.7, reviews: 1012, img: shoes },
  { name: "Bella Vita Luxury Perfume", price: 24.99, was: 45.0, rating: 4.5, reviews: 456, img: perfume },
  { name: "Classic Tortoise Sunglasses", price: 39.99, was: 69.99, rating: 4.6, reviews: 321, img: sunglasses },
];

export function FeaturedProducts() {
  return (
    <section className="container mx-auto px-6 md:px-10 lg:px-14 mt-12">
      <div className="flex items-end justify-between mb-6">
        <h2 className="text-2xl font-bold">Featured Products</h2>
        <a href="#" className="text-sm font-medium inline-flex items-center gap-1 hover:text-brand transition-smooth">
          View All <ArrowRight className="size-4" />
        </a>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {products.map((p) => (
          <article
            key={p.name}
            className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-elevated transition-smooth"
          >
            <div className="relative aspect-square bg-secondary overflow-hidden">
              <img
                src={p.img}
                alt={p.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                loading="lazy"
              />
              <button
                aria-label="Add to wishlist"
                className="absolute top-2 right-2 size-8 rounded-full bg-background/90 flex items-center justify-center shadow-card hover:text-brand transition-smooth"
              >
                <Heart className="size-4" />
              </button>
            </div>
            <div className="p-4 space-y-1.5">
              <h3 className="text-sm font-medium line-clamp-2 min-h-[2.5rem]">{p.name}</h3>
              <div className="flex items-baseline gap-2">
                <span className="font-bold">${p.price}</span>
                <span className="text-xs text-muted-foreground line-through">${p.was}</span>
              </div>
              <div className="flex items-center gap-1 text-xs">
                <Star className="size-3 fill-brand text-brand" />
                <span className="font-medium">{p.rating}</span>
                <span className="text-muted-foreground">({p.reviews.toLocaleString()})</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
