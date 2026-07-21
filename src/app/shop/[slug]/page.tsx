import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/shop/ProductView/ProductView";
import { ShopPageNav } from "@/components/shop/ShopPageNav/ShopPageNav";
import { getProductBySlug, products } from "@/data/products";
import styles from "./page.module.css";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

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

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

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
      <ProductView product={product} />
    </section>
  );
}
