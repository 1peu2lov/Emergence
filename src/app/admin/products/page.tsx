import type { Metadata } from "next";
import Link from "next/link";
import { AdminNav } from "@/components/admin/AdminNav/AdminNav";
import { ProductList } from "@/components/admin/ProductList/ProductList";
import { adminPath } from "@/lib/admin-path";
import { listProducts } from "@/lib/products";
import { requireAdminPage } from "@/lib/require-admin-page";
import styles from "../page.module.css";
import localStyles from "./page.module.css";

export const metadata: Metadata = {
  title: "Admin — produits",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  await requireAdminPage();

  const products = await listProducts();

  return (
    <section className={styles.page}>
      <AdminNav current="products" />
      <div className={localStyles.header}>
        <div>
          <h1 className={styles.title}>Produits</h1>
          <p className={styles.lead}>
            Catalogue complet — textes, images, tailles et mise en avant.
          </p>
        </div>
        <Link href={adminPath("/products/new")} className={localStyles.create}>
          + Nouveau produit
        </Link>
      </div>
      <ProductList products={products} />
    </section>
  );
}
