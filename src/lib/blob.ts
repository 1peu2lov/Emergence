import { del, put } from "@vercel/blob";

function isBlobUrl(url: string) {
  return (
    url.startsWith("https://") &&
    url.includes("blob.vercel-storage.com")
  );
}

export async function uploadProductImage(
  productId: string,
  file: File,
  kind: "image" | "hover" | "gallery",
): Promise<string> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  const pathname = `products/${productId}/${kind}-${Date.now()}-${safeName}`;

  const blob = await put(pathname, file, {
    access: "public",
    token: process.env.BLOB_READ_WRITE_TOKEN,
  });

  return blob.url;
}

export async function deleteBlobUrls(urls: string[]) {
  const removable = urls.filter(isBlobUrl);
  if (removable.length === 0) return;

  try {
    await del(removable, { token: process.env.BLOB_READ_WRITE_TOKEN });
  } catch (error) {
    console.error("Impossible de supprimer des blobs", error);
  }
}
