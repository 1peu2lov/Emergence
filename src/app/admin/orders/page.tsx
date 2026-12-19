import type { Metadata } from "next";
import { AdminNav } from "@/components/admin/AdminNav/AdminNav";
import { formatPrice } from "@/lib/format";
import { listOrders } from "@/lib/orders";
import { centsToEuros } from "@/lib/stripe";
import { requireAdminPage } from "@/lib/require-admin-page";
import styles from "../page.module.css";
import localStyles from "./page.module.css";

export const metadata: Metadata = {
  title: "Admin — commandes",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  await requireAdminPage();
  const orders = await listOrders(100);

  return (
    <section className={styles.page}>
      <AdminNav current="orders" />
      <h1 className={styles.title}>Commandes</h1>
      <p className={styles.lead}>
        Paiements Stripe confirmés et commandes en attente.
      </p>

      {orders.length === 0 ? (
        <p className={localStyles.empty}>Aucune commande pour le moment.</p>
      ) : (
        <div className={localStyles.tableWrap}>
          <table className={localStyles.table}>
            <thead>
              <tr>
                <th>Date</th>
                <th>Statut</th>
                <th>E-mail</th>
                <th>Total</th>
                <th>Session Stripe</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>
                    {new Date(order.createdAt).toLocaleString("fr-FR")}
                  </td>
                  <td>
                    <span
                      className={[
                        localStyles.badge,
                        order.status === "paid"
                          ? localStyles.paid
                          : order.status === "pending"
                            ? localStyles.pending
                            : order.status === "fulfilled"
                              ? localStyles.fulfilled
                              : localStyles.cancelled,
                      ].join(" ")}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td>{order.email ?? "—"}</td>
                  <td>{formatPrice(centsToEuros(order.totalCents))}</td>
                  <td className={localStyles.mono}>
                    {order.stripeCheckoutSessionId ?? "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
