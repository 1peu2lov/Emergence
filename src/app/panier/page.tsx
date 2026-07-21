import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView/CartView";

export const metadata: Metadata = {
  title: "Panier",
  description: "Votre panier Emergence — pièces sélectionnées et quantités.",
};

export default function PanierPage() {
  return <CartView />;
}
