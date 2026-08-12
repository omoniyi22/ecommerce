import { ArrowRight } from "lucide-react";
import bag from "@/assets/p-bag.jpg";
import shoes from "@/assets/p-shoes.jpg";
import perfume from "@/assets/p-perfume.jpg";
import sunglasses from "@/assets/p-sunglasses.jpg";
import watch from "@/assets/p-watch.jpg";
import earbuds from "@/assets/p-earbuds.jpg";

const cats = [
  { name: "Men", img: shoes },
  { name: "Women", img: bag },
  { name: "Electronics", img: earbuds },
  { name: "Home & Kitchen", img: perfume },
  { name: "Beauty", img: perfume },
  { name: "Shoes", img: shoes },
  { name: "Bags", img: bag },
  { name: "Sports", img: watch },
  { name: "Watches", img: watch },
  { name: "Sunglasses", img: sunglasses },
];

export function CategoryStrip() {
  return (
    <section className="container mx-auto px-6 md:px-10 lg:px-14 mt-12">
      <div className="flex items-end justify-between mb-6">
        <h2 className="text-2xl font-bold">Shop by Category</h2>
        <a href="#" className="text-sm font-medium inline-flex items-center gap-1 hover:text-brand transition-smooth">
          View All Categories <ArrowRight className="size-4" />
        </a>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-10 gap-4">
        {cats.map((c) => (
          <a key={c.name} href="#" className="group text-center">
            <div className="aspect-square rounded-2xl bg-secondary overflow-hidden mb-2 group-hover:shadow-soft transition-smooth">
              <img
                src={c.img}
                alt={c.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                loading="lazy"
              />
            </div>
            <div className="text-xs font-medium">{c.name}</div>
          </a>
        ))}
      </div>
    </section>
  );
}
