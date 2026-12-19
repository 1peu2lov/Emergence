import type { Metadata } from "next";
import { CheckoutSuccess } from "@/components/checkout/CheckoutSuccess/CheckoutSuccess";

export const metadata: Metadata = {
  title: "Commande confirmée",
  robots: { index: false, follow: false },
};

export default function PaiementSuccesPage() {
  return <CheckoutSuccess />;
}
