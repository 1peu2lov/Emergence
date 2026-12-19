import { NextResponse } from "next/server";
import { getInventoryForProduct } from "@/lib/inventory";
import {
  attachCheckoutSession,
  createPendingOrder,
  type OrderItemInput,
} from "@/lib/orders";
import { getProductById } from "@/lib/products";
import {
  eurosToCents,
  getAppUrl,
  getShippingFeeCents,
  getStripe,
  isStripeConfigured,
} from "@/lib/stripe";

export const runtime = "nodejs";

type CartLine = {
  productId: string;
  size: string;
  quantity: number;
};

type CheckoutBody = {
  items?: CartLine[];
  email?: string;
};

export async function POST(request: Request) {
  if (!isStripeConfigured()) {
    return NextResponse.json(
      { error: "Stripe n’est pas encore configuré (clés manquantes)." },
      { status: 503 },
    );
  }

  let body: CheckoutBody;
  try {
    body = (await request.json()) as CheckoutBody;
  } catch {
    return NextResponse.json({ error: "JSON invalide." }, { status: 400 });
  }

  const rawItems = Array.isArray(body.items) ? body.items : [];
  if (rawItems.length === 0) {
    return NextResponse.json({ error: "Panier vide." }, { status: 400 });
  }

  const email =
    typeof body.email === "string" && body.email.trim()
      ? body.email.trim()
      : undefined;

  const merged = new Map<string, CartLine>();
  for (const line of rawItems) {
    if (
      !line ||
      typeof line.productId !== "string" ||
      typeof line.size !== "string" ||
      !Number.isInteger(line.quantity) ||
      line.quantity <= 0
    ) {
      return NextResponse.json(
        { error: "Ligne panier invalide." },
        { status: 400 },
      );
    }
    const key = `${line.productId}::${line.size}`;
    const existing = merged.get(key);
    if (existing) {
      existing.quantity += line.quantity;
    } else {
      merged.set(key, {
        productId: line.productId,
        size: line.size.trim(),
        quantity: line.quantity,
      });
    }
  }

  const orderItems: OrderItemInput[] = [];
  const lineItems: {
    quantity: number;
    price_data: {
      currency: "eur";
      unit_amount: number;
      product_data: {
        name: string;
        metadata: { productId: string; size: string };
      };
    };
  }[] = [];

  let subtotalCents = 0;

  for (const line of merged.values()) {
    const product = await getProductById(line.productId);
    if (!product) {
      return NextResponse.json(
        { error: `Produit introuvable: ${line.productId}` },
        { status: 400 },
      );
    }
    const sizes = product.availableSizes ?? [];
    if (!sizes.includes(line.size)) {
      return NextResponse.json(
        { error: `Taille indisponible pour ${product.name}.` },
        { status: 400 },
      );
    }

    const stock = await getInventoryForProduct(product.id);
    const available = stock[line.size] ?? 0;
    if (line.quantity > available) {
      return NextResponse.json(
        {
          error: `Stock insuffisant pour ${product.name} (taille ${line.size}). Disponible: ${available}.`,
        },
        { status: 409 },
      );
    }

    const unitPriceCents = eurosToCents(product.price);
    subtotalCents += unitPriceCents * line.quantity;
    orderItems.push({
      productId: product.id,
      size: line.size,
      name: product.name,
      unitPriceCents,
      quantity: line.quantity,
    });
    lineItems.push({
      quantity: line.quantity,
      price_data: {
        currency: "eur",
        unit_amount: unitPriceCents,
        product_data: {
          name: `${product.name} — taille ${line.size}`,
          metadata: { productId: product.id, size: line.size },
        },
      },
    });
  }

  const shippingCents = getShippingFeeCents();
  if (shippingCents > 0) {
    lineItems.push({
      quantity: 1,
      price_data: {
        currency: "eur",
        unit_amount: shippingCents,
        product_data: {
          name: "Livraison",
          metadata: { productId: "shipping", size: "-" },
        },
      },
    });
  }

  const order = await createPendingOrder({
    email,
    subtotalCents,
    shippingCents,
    items: orderItems,
  });

  const appUrl = getAppUrl();
  const stripe = getStripe();

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: email,
      client_reference_id: order.id,
      metadata: { orderId: order.id },
      line_items: lineItems,
      success_url: `${appUrl}/paiement/succes?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/paiement/annule?order_id=${order.id}`,
      shipping_address_collection: {
        allowed_countries: ["FR", "BE", "CH", "LU", "MC"],
      },
      ...(process.env.STRIPE_AUTOMATIC_TAX === "false"
        ? {}
        : { automatic_tax: { enabled: true as const } }),
      locale: "fr",
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Stripe n’a pas renvoyé d’URL de paiement." },
        { status: 502 },
      );
    }

    await attachCheckoutSession(order.id, session.id);

    return NextResponse.json({ url: session.url, orderId: order.id });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erreur Stripe inconnue";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
