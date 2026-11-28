import type { Metadata } from "next";
import { ShopPageNav } from "@/components/shop/ShopPageNav/ShopPageNav";
import { ProductCard } from "@/components/ui/ProductCard/ProductCard";
import { listProducts, type ProductRecord } from "@/lib/products";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Boutique Emergence — pièces textiles artisanales, sérigraphiées à la main.",
};

export const dynamic = "force-dynamic";

export default async function ShopPage() {
  let products: ProductRecord[] = [];
  try {
    products = await listProducts();
  } catch (error) {
    console.error("Impossible de charger le catalogue", error);
  }

  return (
    <section className={styles.page} aria-labelledby="shop-page-title">
      <div className={styles.container}>
        <ShopPageNav
          items={[
            { label: "Accueil", href: "/" },
            { label: "Shop" },
          ]}
        />

        <header className={styles.hero}>
          <h1 id="shop-page-title" className={styles.title}>
            Shop
          </h1>
          <p className={styles.intro}>
            Pièces textiles artisanales, sérigraphiées à la main.
          </p>
        </header>

        {products.length > 0 ? (
          <div className={styles.grid}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className={styles.empty}>Aucun produit pour le moment.</p>
        )}
      </div>
    </section>
  );
}
