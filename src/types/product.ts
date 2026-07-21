export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  hoverImage?: string;
  shortDescription?: string;
  availableSizes?: string[];
};
