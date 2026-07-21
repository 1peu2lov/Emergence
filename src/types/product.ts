export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  hoverImage?: string;
  gallery: string[];
  shortDescription?: string;
  description: string[];
  availableSizes?: string[];
};
