import { getSql } from "@/lib/db";

export type InventoryRow = {
  product_id: string;
  size: string;
  quantity: number;
  updated_at: string;
};

export type StockBySize = Record<string, number>;

export async function getInventoryForProduct(
  productId: string,
): Promise<StockBySize> {
  const sql = getSql();
  const rows = await sql`
    SELECT size, quantity
    FROM inventory
    WHERE product_id = ${productId}
  `;

  const stock: StockBySize = {};
  for (const row of rows) {
    stock[String(row.size)] = Number(row.quantity);
  }
  return stock;
}

export async function getAllInventory(): Promise<InventoryRow[]> {
  const sql = getSql();
  const rows = await sql`
    SELECT product_id, size, quantity, updated_at
    FROM inventory
    ORDER BY product_id ASC, size ASC
  `;

  return rows.map((row) => ({
    product_id: String(row.product_id),
    size: String(row.size),
    quantity: Number(row.quantity),
    updated_at: String(row.updated_at),
  }));
}

export async function updateInventoryQuantity(
  productId: string,
  size: string,
  quantity: number,
): Promise<void> {
  if (!Number.isInteger(quantity) || quantity < 0) {
    throw new Error("La quantité doit être un entier ≥ 0");
  }

  const sql = getSql();
  await sql`
    INSERT INTO inventory (product_id, size, quantity, updated_at)
    VALUES (${productId}, ${size}, ${quantity}, NOW())
    ON CONFLICT (product_id, size)
    DO UPDATE SET
      quantity = EXCLUDED.quantity,
      updated_at = NOW()
  `;
}

/** Ensure inventory rows exist for each size; remove rows for sizes no longer offered. */
export async function syncInventorySizes(
  productId: string,
  sizes: string[],
  initialQuantities?: StockBySize,
): Promise<void> {
  const sql = getSql();
  const uniqueSizes = [...new Set(sizes.map((size) => size.trim()).filter(Boolean))];

  for (const size of uniqueSizes) {
    const quantity = initialQuantities?.[size];
    if (typeof quantity === "number") {
      await updateInventoryQuantity(productId, size, quantity);
      continue;
    }

    await sql`
      INSERT INTO inventory (product_id, size, quantity, updated_at)
      VALUES (${productId}, ${size}, 0, NOW())
      ON CONFLICT (product_id, size) DO NOTHING
    `;
  }

  if (uniqueSizes.length === 0) {
    await sql`DELETE FROM inventory WHERE product_id = ${productId}`;
    return;
  }

  await sql`
    DELETE FROM inventory
    WHERE product_id = ${productId}
      AND NOT (size = ANY(${uniqueSizes}))
  `;
}
