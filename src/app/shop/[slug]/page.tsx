import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/shop/ProductView/ProductView";
import { ShopPageNav } from "@/components/shop/ShopPageNav/ShopPageNav";
import { getInventoryForProduct } from "@/lib/inventory";
import { getProductBySlug } from "@/lib/products";
import styles from "./page.module.css";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug).catch(() => null);

  if (!product) {
    return { title: "Produit introuvable" };
  }

  return {
    title: product.name,
    description:
      product.shortDescription ??
      `${product.name} — pièce Emergence sérigraphiée à la main.`,
  };
}

async function loadStock(productId: string) {
  try {
    return await getInventoryForProduct(productId);
  } catch (error) {
    console.error("Impossible de charger le stock", error);
    return {};
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug).catch(() => null);

  if (!product) {
    notFound();
  }

  const stockBySize = await loadStock(product.id);

  return (
    <section className={styles.page}>
      <div className={styles.navWrap}>
        <ShopPageNav
          items={[
            { label: "Accueil", href: "/" },
            { label: "Shop", href: "/shop" },
            { label: product.name },
          ]}
        />
      </div>
      <ProductView product={product} stockBySize={stockBySize} />
    </section>
  );
}
