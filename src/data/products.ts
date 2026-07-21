import type { Product } from "@/types/product";

export const featuredProducts: Product[] = [
  {
    id: "fragment-1",
    slug: "fragment-1",
    name: "Fragment 1",
    price: 34.9,
    image: "/media/products/fragment-1.jpg",
    shortDescription: "Pièce sérigraphiée à la main",
    availableSizes: ["S", "M", "L", "XL"],
  },
  {
    id: "fragment-2",
    slug: "fragment-2",
    name: "Fragment 2",
    price: 34.9,
    image: "/media/products/fragment-2.jpg",
    shortDescription: "Pièce sérigraphiée à la main",
    availableSizes: ["S", "M", "L", "XL"],
  },
];
