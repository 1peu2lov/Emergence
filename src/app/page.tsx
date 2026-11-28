import { CollectionBanner } from "@/components/home/CollectionBanner/CollectionBanner";
import { FeaturedProducts } from "@/components/home/FeaturedProducts/FeaturedProducts";
import { Hero } from "@/components/home/Hero/Hero";
import { WorkshopSection } from "@/components/home/WorkshopSection/WorkshopSection";
import {
  getFeaturedProducts,
  type ProductRecord,
} from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let featured: ProductRecord[] = [];
  try {
    featured = await getFeaturedProducts();
  } catch (error) {
    console.error("Impossible de charger les produits mis en avant", error);
  }

  return (
    <>
      <Hero />
      <CollectionBanner />
      <FeaturedProducts products={featured} />
      <WorkshopSection />
    </>
  );
}
