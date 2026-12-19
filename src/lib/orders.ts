import { randomUUID } from "node:crypto";
import { getSql } from "@/lib/db";
import { decrementInventoryIfAvailable } from "@/lib/inventory";

export type OrderStatus = "pending" | "paid" | "fulfilled" | "cancelled";

export type OrderItemInput = {
  productId: string;
  size: string;
  name: string;
  unitPriceCents: number;
  quantity: number;
};

export type OrderRecord = {
  id: string;
  status: OrderStatus;
  email: string | null;
  currency: string;
  subtotalCents: number;
  shippingCents: number;
  taxCents: number;
  totalCents: number;
  stripeCheckoutSessionId: string | null;
  stripePaymentIntentId: string | null;
  shippingAddress: unknown;
  stockDecremented: boolean;
  createdAt: string;
  updatedAt: string;
};

export type OrderItemRecord = {
  id: string;
  orderId: string;
  productId: string;
  size: string;
  name: string;
  unitPriceCents: number;
  quantity: number;
};

type OrderRow = {
  id: unknown;
  status: unknown;
  email: unknown;
  currency: unknown;
  subtotal_cents: unknown;
  shipping_cents: unknown;
  tax_cents: unknown;
  total_cents: unknown;
  stripe_checkout_session_id: unknown;
  stripe_payment_intent_id: unknown;
  shipping_address: unknown;
  stock_decremented: unknown;
  created_at: unknown;
  updated_at: unknown;
};

function mapOrder(row: OrderRow): OrderRecord {
  return {
    id: String(row.id),
    status: String(row.status) as OrderStatus,
    email: row.email ? String(row.email) : null,
    currency: String(row.currency),
    subtotalCents: Number(row.subtotal_cents),
    shippingCents: Number(row.shipping_cents),
    taxCents: Number(row.tax_cents),
    totalCents: Number(row.total_cents),
    stripeCheckoutSessionId: row.stripe_checkout_session_id
      ? String(row.stripe_checkout_session_id)
      : null,
    stripePaymentIntentId: row.stripe_payment_intent_id
      ? String(row.stripe_payment_intent_id)
      : null,
    shippingAddress: row.shipping_address ?? null,
    stockDecremented: Boolean(row.stock_decremented),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export async function createPendingOrder(input: {
  email?: string | null;
  subtotalCents: number;
  shippingCents: number;
  items: OrderItemInput[];
}): Promise<OrderRecord> {
  const sql = getSql();
  const orderId = randomUUID();
  const totalCents = input.subtotalCents + input.shippingCents;

  await sql`
    INSERT INTO orders (
      id, status, email, currency,
      subtotal_cents, shipping_cents, tax_cents, total_cents
    )
    VALUES (
      ${orderId},
      'pending',
      ${input.email ?? null},
      'eur',
      ${input.subtotalCents},
      ${input.shippingCents},
      0,
      ${totalCents}
    )
  `;

  for (const item of input.items) {
    await sql`
      INSERT INTO order_items (
        id, order_id, product_id, size, name, unit_price_cents, quantity
      )
      VALUES (
        ${randomUUID()},
        ${orderId},
        ${item.productId},
        ${item.size},
        ${item.name},
        ${item.unitPriceCents},
        ${item.quantity}
      )
    `;
  }

  const order = await getOrderById(orderId);
  if (!order) throw new Error("Failed to create order");
  return order;
}

export async function getOrderById(id: string): Promise<OrderRecord | null> {
  const sql = getSql();
  const rows = await sql`
    SELECT *
    FROM orders
    WHERE id = ${id}
    LIMIT 1
  `;
  if (rows.length === 0) return null;
  return mapOrder(rows[0] as OrderRow);
}

export async function getOrderByCheckoutSessionId(
  sessionId: string,
): Promise<OrderRecord | null> {
  const sql = getSql();
  const rows = await sql`
    SELECT *
    FROM orders
    WHERE stripe_checkout_session_id = ${sessionId}
    LIMIT 1
  `;
  if (rows.length === 0) return null;
  return mapOrder(rows[0] as OrderRow);
}

export async function attachCheckoutSession(
  orderId: string,
  sessionId: string,
): Promise<void> {
  const sql = getSql();
  await sql`
    UPDATE orders
    SET
      stripe_checkout_session_id = ${sessionId},
      updated_at = NOW()
    WHERE id = ${orderId}
  `;
}

export async function listOrderItems(
  orderId: string,
): Promise<OrderItemRecord[]> {
  const sql = getSql();
  const rows = await sql`
    SELECT id, order_id, product_id, size, name, unit_price_cents, quantity
    FROM order_items
    WHERE order_id = ${orderId}
  `;
  return rows.map((row) => ({
    id: String(row.id),
    orderId: String(row.order_id),
    productId: String(row.product_id),
    size: String(row.size),
    name: String(row.name),
    unitPriceCents: Number(row.unit_price_cents),
    quantity: Number(row.quantity),
  }));
}

export async function listOrders(limit = 50): Promise<OrderRecord[]> {
  const sql = getSql();
  const rows = await sql`
    SELECT *
    FROM orders
    ORDER BY
      CASE status
        WHEN 'paid' THEN 0
        WHEN 'fulfilled' THEN 1
        WHEN 'pending' THEN 2
        ELSE 3
      END,
      created_at DESC
    LIMIT ${limit}
  `;
  return rows.map((row) => mapOrder(row as OrderRow));
}

/**
 * Mark order paid and decrement stock once (idempotent on retries).
 */
export async function fulfillPaidOrder(input: {
  checkoutSessionId: string;
  paymentIntentId?: string | null;
  email?: string | null;
  taxCents?: number;
  totalCents?: number;
  shippingAddress?: unknown;
}): Promise<{ order: OrderRecord; alreadyFulfilled: boolean }> {
  const existing = await getOrderByCheckoutSessionId(input.checkoutSessionId);
  if (!existing) {
    throw new Error(
      `No order for checkout session ${input.checkoutSessionId}`,
    );
  }

  if (existing.status === "paid" && existing.stockDecremented) {
    return { order: existing, alreadyFulfilled: true };
  }

  const sql = getSql();
  const items = await listOrderItems(existing.id);

  if (!existing.stockDecremented) {
    for (const item of items) {
      const ok = await decrementInventoryIfAvailable(
        item.productId,
        item.size,
        item.quantity,
      );
      if (!ok) {
        throw new Error(
          `Stock insuffisant pour ${item.productId} / ${item.size}`,
        );
      }
    }
  }

  const taxCents = input.taxCents ?? existing.taxCents;
  const totalCents = input.totalCents ?? existing.totalCents;
  const shippingPayload =
    input.shippingAddress === undefined
      ? existing.shippingAddress
      : input.shippingAddress;
  const shippingJson =
    shippingPayload === null || shippingPayload === undefined
      ? null
      : JSON.stringify(shippingPayload);

  await sql`
    UPDATE orders
    SET
      status = 'paid',
      email = COALESCE(${input.email ?? null}, email),
      stripe_payment_intent_id = COALESCE(${input.paymentIntentId ?? null}, stripe_payment_intent_id),
      tax_cents = ${taxCents},
      total_cents = ${totalCents},
      shipping_address = ${shippingJson}::jsonb,
      stock_decremented = true,
      updated_at = NOW()
    WHERE id = ${existing.id}
  `;

  const order = await getOrderById(existing.id);
  if (!order) throw new Error("Order missing after fulfill");
  return { order, alreadyFulfilled: false };
}
