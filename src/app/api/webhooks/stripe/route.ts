import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { fulfillPaidOrder } from "@/lib/orders";
import { getStripe, isStripeConfigured } from "@/lib/stripe";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isStripeConfigured()) {
    return NextResponse.json(
      { error: "Stripe is not configured" },
      { status: 503 },
    );
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
  if (!webhookSecret) {
    return NextResponse.json(
      { error: "STRIPE_WEBHOOK_SECRET missing" },
      { status: 503 },
    );
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  const payload = await request.text();
  const stripe = getStripe();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Invalid signature";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    if (session.payment_status !== "paid" && session.status !== "complete") {
      return NextResponse.json({ received: true, skipped: true });
    }

    const paymentIntentId =
      typeof session.payment_intent === "string"
        ? session.payment_intent
        : session.payment_intent?.id;

    try {
      await fulfillPaidOrder({
        checkoutSessionId: session.id,
        paymentIntentId,
        email: session.customer_details?.email ?? session.customer_email,
        taxCents: session.total_details?.amount_tax ?? 0,
        totalCents: session.amount_total ?? undefined,
        shippingAddress:
          (
            session as Stripe.Checkout.Session & {
              shipping_details?: unknown;
            }
          ).shipping_details ?? session.customer_details,
      });
    } catch (error) {
      console.error("[stripe webhook] fulfill failed", error);
      return NextResponse.json(
        { error: "Fulfillment failed" },
        { status: 500 },
      );
    }
  }

  return NextResponse.json({ received: true });
}
