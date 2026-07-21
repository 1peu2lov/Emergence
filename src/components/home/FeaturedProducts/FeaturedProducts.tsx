import { ProductCard } from "@/components/ui/ProductCard/ProductCard";
import type { Product } from "@/types/product";
import styles from "./FeaturedProducts.module.css";

type FeaturedProductsProps = {
  products: Product[];
};

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section className={styles.section} id="shop" aria-labelledby="shop-title">
      <h2 id="shop-title" className="sr-only">
        Produits mis en avant
      </h2>

      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
