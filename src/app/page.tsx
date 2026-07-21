import { CollectionBanner } from "@/components/home/CollectionBanner/CollectionBanner";
import { ContactSection } from "@/components/home/ContactSection/ContactSection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts/FeaturedProducts";
import { Hero } from "@/components/home/Hero/Hero";
import { WorkshopSection } from "@/components/home/WorkshopSection/WorkshopSection";
import { featuredProducts } from "@/data/products";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CollectionBanner />
      <FeaturedProducts products={featuredProducts} />
      <WorkshopSection />
      <ContactSection />
    </>
  );
}
