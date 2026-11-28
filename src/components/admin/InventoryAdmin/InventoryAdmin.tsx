"use client";

import { useActionState } from "react";
import {
  saveInventoryQuantity,
  type AdminActionState,
} from "@/app/admin/actions";
import { Button } from "@/components/ui/Button/Button";
import type { InventoryRow } from "@/lib/inventory";
import styles from "./InventoryAdmin.module.css";

type InventoryAdminProps = {
  rows: InventoryRow[];
  productNames: Record<string, string>;
};

const initialState: AdminActionState = {};

function InventoryRowForm({
  row,
  productName,
}: {
  row: InventoryRow;
  productName: string;
}) {
  const [state, action, pending] = useActionState(
    saveInventoryQuantity,
    initialState,
  );

  return (
    <tr>
      <td>{productName}</td>
      <td>{row.product_id}</td>
      <td>{row.size}</td>
      <td>
        <form action={action} className={styles.rowForm}>
          <input type="hidden" name="productId" value={row.product_id} />
          <input type="hidden" name="size" value={row.size} />
          <input
            className={styles.qty}
            name="quantity"
            type="number"
            min={0}
            step={1}
            defaultValue={row.quantity}
            required
            aria-label={`Quantité ${row.product_id} ${row.size}`}
          />
          <Button type="submit" variant="primary" disabled={pending}>
            {pending ? "…" : "Enregistrer"}
          </Button>
        </form>
        {state.error ? (
          <p className={styles.error} role="alert">
            {state.error}
          </p>
        ) : null}
        {state.success ? (
          <p className={styles.success} role="status">
            {state.success}
          </p>
        ) : null}
      </td>
    </tr>
  );
}

export function InventoryAdmin({ rows, productNames }: InventoryAdminProps) {
  if (rows.length === 0) {
    return (
      <p className={styles.empty}>
        Aucune ligne de stock. Créez un produit pour initialiser le stock.
      </p>
    );
  }

  return (
    <div className={styles.root}>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Produit</th>
              <th>ID</th>
              <th>Taille</th>
              <th>Quantité</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <InventoryRowForm
                key={`${row.product_id}-${row.size}`}
                row={row}
                productName={productNames[row.product_id] ?? row.product_id}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
