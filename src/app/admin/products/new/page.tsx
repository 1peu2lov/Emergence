import type { Metadata } from "next";
import { AdminNav } from "@/components/admin/AdminNav/AdminNav";
import { ProductForm } from "@/components/admin/ProductForm/ProductForm";
import { requireAdminPage } from "@/lib/require-admin-page";
import styles from "../../page.module.css";

export const metadata: Metadata = {
  title: "Admin — nouveau produit",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminNewProductPage() {
  await requireAdminPage();

  return (
    <section className={styles.page}>
      <AdminNav current="products" />
      <h1 className={styles.title}>Nouveau produit</h1>
      <p className={styles.lead}>
        Tous les champs du catalogue (comme Fragment 1 / 2), avec upload
        d’images.
      </p>
      <ProductForm mode="create" />
    </section>
  );
}
