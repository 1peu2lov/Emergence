import Stripe from "stripe";

let stripe: Stripe | null = null;

export function isStripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY?.trim());
}

export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key) {
    throw new Error("Stripe is not configured (STRIPE_SECRET_KEY missing)");
  }
  if (!stripe) {
    stripe = new Stripe(key, {
      apiVersion: "2026-11-18.endive",
      typescript: true,
    });
  }
  return stripe;
}

export function eurosToCents(euros: number): number {
  return Math.round(euros * 100);
}

export function centsToEuros(cents: number): number {
  return cents / 100;
}

export function getAppUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/+$/, "");
  if (fromEnv) return fromEnv;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export function getShippingFeeCents(): number {
  const raw = process.env.SHIPPING_FEE_EUR?.trim();
  if (!raw) return 0;
  const euros = Number(raw);
  if (!Number.isFinite(euros) || euros < 0) return 0;
  return eurosToCents(euros);
}
