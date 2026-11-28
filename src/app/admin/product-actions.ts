"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { adminPath } from "@/lib/admin-path";
import { deleteBlobUrls, uploadProductImage } from "@/lib/blob";
import { syncInventorySizes } from "@/lib/inventory";
import {
  createProduct,
  deleteProduct,
  getProductById,
  getProductBySlug,
  slugify,
  updateProduct,
} from "@/lib/products";
import type { AdminActionState } from "@/app/admin/actions";

function parseDescription(raw: string): string[] {
  return raw
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function parseSizes(formData: FormData): string[] {
  const selected = formData
    .getAll("sizes")
    .map(String)
    .map((size) => size.trim())
    .filter(Boolean);

  const custom = String(formData.get("customSizes") ?? "")
    .split(",")
    .map((size) => size.trim())
    .filter(Boolean);

  return [...new Set([...selected, ...custom])];
}

function parseStock(formData: FormData, sizes: string[]) {
  const stock: Record<string, number> = {};
  for (const size of sizes) {
    const raw = String(formData.get(`stock_${size}`) ?? "0");
    const quantity = Number.parseInt(raw, 10);
    stock[size] = Number.isFinite(quantity) && quantity >= 0 ? quantity : 0;
  }
  return stock;
}

async function requireAdmin() {
  if (!(await isAdminAuthenticated())) {
    throw new Error("Non authentifié.");
  }
}

export async function createProductAction(
  _prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  try {
    await requireAdmin();
  } catch {
    return { error: "Non authentifié." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const slugRaw = String(formData.get("slug") ?? "").trim();
  const slug = slugify(slugRaw || name);
  const price = Number.parseFloat(String(formData.get("price") ?? ""));
  const shortDescription = String(formData.get("shortDescription") ?? "").trim();
  const description = parseDescription(
    String(formData.get("description") ?? ""),
  );
  const sizes = parseSizes(formData);
  const featured = formData.get("featured") === "on";
  const imageFile = formData.get("image");

  if (!name) return { error: "Le nom est obligatoire." };
  if (!slug) return { error: "Le slug est obligatoire." };
  if (!Number.isFinite(price) || price < 0) {
    return { error: "Prix invalide." };
  }
  if (sizes.length === 0) return { error: "Choisissez au moins une taille." };
  if (!(imageFile instanceof File) || imageFile.size === 0) {
    return { error: "L’image principale est obligatoire." };
  }

  const existing = await getProductBySlug(slug);
  if (existing) {
    return { error: "Ce slug est déjà utilisé." };
  }

  const id = slug;
  const uploadedUrls: string[] = [];

  try {
    const image = await uploadProductImage(id, imageFile, "image");
    uploadedUrls.push(image);

    let hoverImage: string | undefined;
    const hoverFile = formData.get("hoverImage");
    if (hoverFile instanceof File && hoverFile.size > 0) {
      hoverImage = await uploadProductImage(id, hoverFile, "hover");
      uploadedUrls.push(hoverImage);
    }

    const galleryFiles = formData
      .getAll("gallery")
      .filter((file): file is File => file instanceof File && file.size > 0);

    const gallery: string[] = [image];
    for (const file of galleryFiles) {
      const url = await uploadProductImage(id, file, "gallery");
      uploadedUrls.push(url);
      gallery.push(url);
    }

    await createProduct({
      id,
      slug,
      name,
      price,
      image,
      hoverImage,
      gallery: [...new Set(gallery)],
      shortDescription: shortDescription || null,
      description,
      availableSizes: sizes,
      featured,
    });

    await syncInventorySizes(id, sizes, parseStock(formData, sizes));
  } catch (error) {
    await deleteBlobUrls(uploadedUrls);
    return {
      error:
        error instanceof Error
          ? error.message
          : "Impossible de créer le produit.",
    };
  }

  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/admin");
  revalidatePath("/admin/products");
  revalidatePath("/admin/stock");
  redirect(`${adminPath(`/products/${id}/edit`)}?created=1`);
}

export async function updateProductAction(
  _prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  try {
    await requireAdmin();
  } catch {
    return { error: "Non authentifié." };
  }

  const id = String(formData.get("id") ?? "").trim();
  const current = await getProductById(id);
  if (!current) return { error: "Produit introuvable." };

  const name = String(formData.get("name") ?? "").trim();
  const slugRaw = String(formData.get("slug") ?? "").trim();
  const slug = slugify(slugRaw || name);
  const price = Number.parseFloat(String(formData.get("price") ?? ""));
  const shortDescription = String(formData.get("shortDescription") ?? "").trim();
  const description = parseDescription(
    String(formData.get("description") ?? ""),
  );
  const sizes = parseSizes(formData);
  const featured = formData.get("featured") === "on";

  if (!name) return { error: "Le nom est obligatoire." };
  if (!slug) return { error: "Le slug est obligatoire." };
  if (!Number.isFinite(price) || price < 0) {
    return { error: "Prix invalide." };
  }
  if (sizes.length === 0) return { error: "Choisissez au moins une taille." };

  const slugOwner = await getProductBySlug(slug);
  if (slugOwner && slugOwner.id !== id) {
    return { error: "Ce slug est déjà utilisé." };
  }

  const uploadedUrls: string[] = [];
  const obsoleteUrls: string[] = [];

  try {
    let image = current.image;
    const imageFile = formData.get("image");
    if (imageFile instanceof File && imageFile.size > 0) {
      image = await uploadProductImage(id, imageFile, "image");
      uploadedUrls.push(image);
      obsoleteUrls.push(current.image);
    }

    let hoverImage = current.hoverImage;
    const hoverFile = formData.get("hoverImage");
    if (hoverFile instanceof File && hoverFile.size > 0) {
      hoverImage = await uploadProductImage(id, hoverFile, "hover");
      uploadedUrls.push(hoverImage);
      if (current.hoverImage) obsoleteUrls.push(current.hoverImage);
    }
    if (formData.get("clearHover") === "on") {
      if (current.hoverImage) obsoleteUrls.push(current.hoverImage);
      hoverImage = undefined;
    }

    const keepGallery = formData
      .getAll("keepGallery")
      .map(String)
      .filter(Boolean);

    const galleryFiles = formData
      .getAll("gallery")
      .filter((file): file is File => file instanceof File && file.size > 0);

    const newGalleryUrls: string[] = [];
    for (const file of galleryFiles) {
      const url = await uploadProductImage(id, file, "gallery");
      uploadedUrls.push(url);
      newGalleryUrls.push(url);
    }

    const gallery = [...new Set([image, ...keepGallery, ...newGalleryUrls])];
    for (const url of current.gallery) {
      if (!gallery.includes(url)) obsoleteUrls.push(url);
    }

    await updateProduct(id, {
      slug,
      name,
      price,
      image,
      hoverImage,
      gallery,
      shortDescription: shortDescription || null,
      description,
      availableSizes: sizes,
      featured,
    });

    await syncInventorySizes(id, sizes, parseStock(formData, sizes));
    await deleteBlobUrls(obsoleteUrls);
  } catch (error) {
    await deleteBlobUrls(uploadedUrls);
    return {
      error:
        error instanceof Error
          ? error.message
          : "Impossible de mettre à jour le produit.",
    };
  }

  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath(`/shop/${slug}`);
  revalidatePath("/admin/products");
  revalidatePath(`/admin/products/${id}/edit`);
  revalidatePath("/admin/stock");
  return { success: "Produit mis à jour." };
}

export async function deleteProductAction(formData: FormData) {
  if (!(await isAdminAuthenticated())) {
    redirect(adminPath("/login"));
  }

  const id = String(formData.get("id") ?? "").trim();
  const product = await getProductById(id);
  if (!product) {
    redirect(adminPath("/products"));
  }

  const urls = [
    product.image,
    product.hoverImage,
    ...product.gallery,
  ].filter((url): url is string => Boolean(url));

  await deleteProduct(id);
  await deleteBlobUrls(urls);

  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/admin/products");
  revalidatePath("/admin/stock");
  redirect(adminPath("/products"));
}
