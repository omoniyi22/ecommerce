import watch from "@/assets/p-watch.jpg";
import earbuds from "@/assets/p-earbuds.jpg";
import bag from "@/assets/p-bag.jpg";
import shoes from "@/assets/p-shoes.jpg";
import perfume from "@/assets/p-perfume.jpg";
import sunglasses from "@/assets/p-sunglasses.jpg";

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  price: number;
  was?: number;
  rating: number;
  reviews: number;
  image: string;
  images: string[];
  category: Category;
  description: string;
  specs: Record<string, string>;
  variants?: { label: string; values: string[] }[];
  badges?: string[];
  inStock: boolean;
};

export type Category =
  | "men"
  | "women"
  | "electronics"
  | "home"
  | "beauty"
  | "shoes"
  | "bags"
  | "sports"
  | "watches"
  | "sunglasses";

export const categories: { slug: Category; name: string; image: string }[] = [
  { slug: "men", name: "Men", image: shoes },
  { slug: "women", name: "Women", image: bag },
  { slug: "electronics", name: "Electronics", image: earbuds },
  { slug: "home", name: "Home & Kitchen", image: perfume },
  { slug: "beauty", name: "Beauty", image: perfume },
  { slug: "shoes", name: "Shoes", image: shoes },
  { slug: "bags", name: "Bags", image: bag },
  { slug: "sports", name: "Sports", image: watch },
  { slug: "watches", name: "Watches", image: watch },
  { slug: "sunglasses", name: "Sunglasses", image: sunglasses },
];

const make = (
  id: string,
  slug: string,
  name: string,
  brand: string,
  price: number,
  was: number | undefined,
  rating: number,
  reviews: number,
  image: string,
  category: Category,
  description: string,
  specs: Record<string, string>,
  variants?: Product["variants"],
  badges?: string[],
): Product => ({
  id,
  slug,
  name,
  brand,
  price,
  was,
  rating,
  reviews,
  image,
  images: [image, image, image, image],
  category,
  description,
  specs,
  variants,
  badges,
  inStock: true,
});

export const products: Product[] = [
  make("p1", "wave-call-2-smartwatch", "Wave Call 2 Smartwatch", "boAt", 49.99, 89.99, 4.8, 1234, watch, "watches",
    "Stay connected with Bluetooth calling, 100+ sport modes, and a vibrant 1.83\" HD display.",
    { Display: "1.83\" HD", Battery: "7 days", Water: "IP68", Connectivity: "Bluetooth 5.3" },
    [{ label: "Color", values: ["Black", "Silver", "Rose Gold"] }],
    ["Bestseller"]),
  make("p2", "wh-1000xm5-headphones", "WH-1000XM5 Wireless Headphones", "Sony", 299.99, 399.99, 4.7, 890, earbuds, "electronics",
    "Industry-leading noise cancellation, 30-hour battery, and crystal-clear hands-free calling.",
    { Driver: "30mm", Battery: "30h", Weight: "250g", Codec: "LDAC, AAC" },
    [{ label: "Color", values: ["Black", "Silver", "Midnight Blue"] }],
    ["New"]),
  make("p3", "lavie-sling-bag", "Lavie Women's Sling Bag", "Lavie", 34.99, 59.99, 4.6, 567, bag, "bags",
    "Compact yet spacious sling bag in vegan leather with adjustable strap and gold-tone hardware.",
    { Material: "Vegan Leather", Dimensions: "9 × 7 × 3 in", Closure: "Magnetic", Warranty: "1 year" },
    [{ label: "Color", values: ["Beige", "Black", "Tan"] }]),
  make("p4", "adidas-running-shoes", "Adidas Men's Running Shoes", "Adidas", 59.99, 79.99, 4.7, 1012, shoes, "shoes",
    "Lightweight knit upper, responsive cushioning, and grippy outsole for everyday runs.",
    { Upper: "Engineered mesh", Sole: "EVA + Rubber", Drop: "10mm", Use: "Road running" },
    [{ label: "Size", values: ["7", "8", "9", "10", "11", "12"] }, { label: "Color", values: ["White", "Black"] }],
    ["Hot"]),
  make("p5", "bella-vita-perfume", "Bella Vita Luxury Perfume", "Bella Vita", 24.99, 45.0, 4.5, 456, perfume, "beauty",
    "Long-lasting eau de parfum with notes of bergamot, jasmine, and warm amber.",
    { Volume: "100ml", Type: "Eau de Parfum", Longevity: "8h", Origin: "France" },
    [{ label: "Size", values: ["50ml", "100ml"] }]),
  make("p6", "tortoise-sunglasses", "Classic Tortoise Sunglasses", "RayLite", 39.99, 69.99, 4.6, 321, sunglasses, "sunglasses",
    "Timeless round frame with UV400 protection and lightweight acetate construction.",
    { Frame: "Acetate", Lens: "UV400", Width: "145mm", Weight: "28g" },
    [{ label: "Color", values: ["Tortoise", "Black", "Crystal"] }]),
  make("p7", "premium-earbuds", "Premium Wireless Earbuds", "AudioPro", 89.99, 129.99, 4.4, 712, earbuds, "electronics",
    "True wireless earbuds with active noise cancellation and 24-hour battery via charging case.",
    { Battery: "6h + 18h case", ANC: "Yes", Codec: "AAC, SBC", Water: "IPX4" }),
  make("p8", "leather-tote-bag", "Premium Leather Tote", "ToteCo", 79.99, 119.99, 4.7, 234, bag, "bags",
    "Spacious tote crafted from full-grain leather with reinforced handles and interior pockets.",
    { Material: "Full-grain leather", Dimensions: "15 × 12 × 5 in", Lining: "Cotton", Warranty: "2 years" }),
  make("p9", "trail-running-shoes", "Trail Running Shoes", "Adidas", 84.99, 109.99, 4.5, 489, shoes, "shoes",
    "All-terrain grip, rock-plate protection, and breathable upper for confident trail miles.",
    { Use: "Trail", Drop: "8mm", Sole: "Continental rubber", Weight: "295g" }),
  make("p10", "smart-fitness-watch", "Smart Fitness Watch Pro", "FitTrack", 129.99, 179.99, 4.6, 902, watch, "sports",
    "GPS tracking, heart-rate, SpO2 monitoring, and 14-day battery in a durable AMOLED watch.",
    { Display: "AMOLED 1.4\"", GPS: "Built-in", Battery: "14 days", Water: "5ATM" },
    undefined,
    ["New"]),
  make("p11", "luxury-skincare-set", "Luxury Skincare Set", "GlowLab", 119.0, 160.0, 4.8, 188, perfume, "beauty",
    "Five-step ritual: cleanser, toner, serum, moisturizer, and eye cream with botanical actives.",
    { Pieces: "5", Skin: "All types", Vegan: "Yes", Origin: "USA" }),
  make("p12", "aviator-sunglasses", "Pilot Aviator Sunglasses", "RayLite", 49.99, 79.99, 4.5, 401, sunglasses, "sunglasses",
    "Iconic teardrop aviators with polarized lenses and a featherlight metal frame.",
    { Frame: "Metal", Lens: "Polarized UV400", Width: "142mm", Weight: "32g" }),
];

export const featured = products.slice(0, 6);
export const trending = products.slice(6, 12);

export const findBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const findById = (id: string) => products.find((p) => p.id === id);
export const byCategory = (c: Category) => products.filter((p) => p.category === c);
export const search = (q: string) => {
  const t = q.toLowerCase().trim();
  if (!t) return [];
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(t) ||
      p.brand.toLowerCase().includes(t) ||
      p.category.includes(t),
  );
};

export const formatMoney = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });
