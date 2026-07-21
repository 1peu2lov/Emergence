import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/CheckoutView/CheckoutView";

export const metadata: Metadata = {
  title: "Paiement",
  description:
    "Finalisez votre commande Emergence — paiement sécurisé (Stripe à venir).",
};

export default function PaiementPage() {
  return <CheckoutView />;
}
