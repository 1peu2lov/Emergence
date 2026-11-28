import type { Metadata } from "next";
import { AdminNav } from "@/components/admin/AdminNav/AdminNav";
import { InventoryAdmin } from "@/components/admin/InventoryAdmin/InventoryAdmin";
import { getAllInventory } from "@/lib/inventory";
import { listProducts } from "@/lib/products";
import { requireAdminPage } from "@/lib/require-admin-page";
import styles from "../page.module.css";

export const metadata: Metadata = {
  title: "Admin — stock",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminStockPage() {
  await requireAdminPage();

  const [rows, products] = await Promise.all([
    getAllInventory(),
    listProducts(),
  ]);

  const productNames = Object.fromEntries(
    products.map((product) => [product.id, product.name]),
  );

  return (
    <section className={styles.page}>
      <AdminNav current="stock" />
      <h1 className={styles.title}>Stock</h1>
      <p className={styles.lead}>
        Quantités disponibles par produit et taille.
      </p>
      <InventoryAdmin rows={rows} productNames={productNames} />
    </section>
  );
}
