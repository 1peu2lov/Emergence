import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminNav } from "@/components/admin/AdminNav/AdminNav";
import { ProductForm } from "@/components/admin/ProductForm/ProductForm";
import { getInventoryForProduct } from "@/lib/inventory";
import { getProductById } from "@/lib/products";
import { requireAdminPage } from "@/lib/require-admin-page";
import styles from "../../../page.module.css";

type EditProductPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ created?: string }>;
};

export const metadata: Metadata = {
  title: "Admin — modifier produit",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminEditProductPage({
  params,
  searchParams,
}: EditProductPageProps) {
  await requireAdminPage();

  const { id } = await params;
  const { created } = await searchParams;
  const product = await getProductById(id);
  if (!product) notFound();

  const stockBySize = await getInventoryForProduct(product.id);

  return (
    <section className={styles.page}>
      <AdminNav current="products" />
      <h1 className={styles.title}>Modifier — {product.name}</h1>
      <p className={styles.lead}>
        Mettez à jour les caractéristiques, images et stocks par taille.
      </p>
      <ProductForm
        mode="edit"
        product={product}
        stockBySize={stockBySize}
        created={created === "1"}
      />
    </section>
  );
}
