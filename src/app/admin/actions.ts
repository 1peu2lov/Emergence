"use server";

import { requireAdminAccess } from "@/lib/admin-auth";
import { updateInventoryQuantity } from "@/lib/inventory";

export type AdminActionState = {
  error?: string;
  success?: string;
};

export async function saveInventoryQuantity(
  _prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  try {
    await requireAdminAccess();
  } catch {
    return { error: "Non authentifié." };
  }

  const productId = String(formData.get("productId") ?? "");
  const size = String(formData.get("size") ?? "");
  const quantityRaw = String(formData.get("quantity") ?? "");
  const quantity = Number.parseInt(quantityRaw, 10);

  if (!productId || !size) {
    return { error: "Produit ou taille manquant." };
  }

  try {
    await updateInventoryQuantity(productId, size, quantity);
    return { success: `Stock ${productId} / ${size} mis à jour.` };
  } catch (error) {
    return {
      error:
        error instanceof Error
          ? error.message
          : "Impossible de mettre à jour le stock.",
    };
  }
}
