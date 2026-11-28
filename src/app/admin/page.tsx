import type { Metadata } from "next";
import Link from "next/link";
import { AdminNav } from "@/components/admin/AdminNav/AdminNav";
import { adminPath } from "@/lib/admin-path";
import { getAllInventory } from "@/lib/inventory";
import { listProducts } from "@/lib/products";
import { requireAdminPage } from "@/lib/require-admin-page";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  await requireAdminPage();

  const [products, inventory] = await Promise.all([
    listProducts(),
    getAllInventory(),
  ]);

  const totalStock = inventory.reduce((sum, row) => sum + row.quantity, 0);

  return (
    <section className={styles.page}>
      <AdminNav current="dashboard" />
      <h1 className={styles.title}>Admin Emergence</h1>
      <p className={styles.lead}>
        Gérez le catalogue, les images et le stock.
      </p>

      <div className={styles.cards}>
        <Link href={adminPath("/products")} className={styles.card}>
          <h2>Produits</h2>
          <p>
            {products.length} produit{products.length > 1 ? "s" : ""}
          </p>
          <span>Créer / modifier / supprimer →</span>
        </Link>
        <Link href={adminPath("/stock")} className={styles.card}>
          <h2>Stock</h2>
          <p>
            {totalStock} pièce{totalStock > 1 ? "s" : ""} en stock
          </p>
          <span>Ajuster les quantités →</span>
        </Link>
      </div>
    </section>
  );
}
