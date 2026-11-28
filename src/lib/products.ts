import { getSql } from "@/lib/db";
import { slugify } from "@/lib/slugify";
import type { Product } from "@/types/product";

export { slugify };

export type ProductRecord = Product & {
  featured: boolean;
};

export type ProductInput = {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  hoverImage?: string | null;
  gallery: string[];
  shortDescription?: string | null;
  description: string[];
  availableSizes: string[];
  featured?: boolean;
};

type ProductRow = {
  id: unknown;
  slug: unknown;
  name: unknown;
  price: unknown;
  image: unknown;
  hover_image: unknown;
  gallery: unknown;
  short_description: unknown;
  description: unknown;
  available_sizes: unknown;
  featured: unknown;
};

function asStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map(String).filter(Boolean);
  }
  return [];
}

function mapProduct(row: ProductRow): ProductRecord {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    price: Number(row.price),
    image: String(row.image),
    hoverImage: row.hover_image ? String(row.hover_image) : undefined,
    gallery: asStringArray(row.gallery),
    shortDescription: row.short_description
      ? String(row.short_description)
      : undefined,
    description: asStringArray(row.description),
    availableSizes: asStringArray(row.available_sizes),
    featured: Boolean(row.featured),
  };
}

export async function listProducts(): Promise<ProductRecord[]> {
  const sql = getSql();
  const rows = await sql`
    SELECT
      id, slug, name, price, image, hover_image, gallery,
      short_description, description, available_sizes, featured
    FROM products
    ORDER BY created_at ASC, name ASC
  `;
  return rows.map((row) => mapProduct(row as ProductRow));
}

export async function getFeaturedProducts(): Promise<ProductRecord[]> {
  const sql = getSql();
  const rows = await sql`
    SELECT
      id, slug, name, price, image, hover_image, gallery,
      short_description, description, available_sizes, featured
    FROM products
    WHERE featured = true
    ORDER BY created_at ASC, name ASC
  `;
  return rows.map((row) => mapProduct(row as ProductRow));
}

export async function getProductBySlug(
  slug: string,
): Promise<ProductRecord | null> {
  const sql = getSql();
  const rows = await sql`
    SELECT
      id, slug, name, price, image, hover_image, gallery,
      short_description, description, available_sizes, featured
    FROM products
    WHERE slug = ${slug}
    LIMIT 1
  `;
  if (rows.length === 0) return null;
  return mapProduct(rows[0] as ProductRow);
}

export async function getProductById(
  id: string,
): Promise<ProductRecord | null> {
  const sql = getSql();
  const rows = await sql`
    SELECT
      id, slug, name, price, image, hover_image, gallery,
      short_description, description, available_sizes, featured
    FROM products
    WHERE id = ${id}
    LIMIT 1
  `;
  if (rows.length === 0) return null;
  return mapProduct(rows[0] as ProductRow);
}

export async function createProduct(input: ProductInput): Promise<void> {
  const sql = getSql();
  await sql`
    INSERT INTO products (
      id, slug, name, price, image, hover_image, gallery,
      short_description, description, available_sizes, featured
    )
    VALUES (
      ${input.id},
      ${input.slug},
      ${input.name},
      ${input.price},
      ${input.image},
      ${input.hoverImage ?? null},
      ${input.gallery},
      ${input.shortDescription ?? null},
      ${input.description},
      ${input.availableSizes},
      ${input.featured ?? false}
    )
  `;
}

export async function updateProduct(
  id: string,
  input: Omit<ProductInput, "id">,
): Promise<void> {
  const sql = getSql();
  await sql`
    UPDATE products
    SET
      slug = ${input.slug},
      name = ${input.name},
      price = ${input.price},
      image = ${input.image},
      hover_image = ${input.hoverImage ?? null},
      gallery = ${input.gallery},
      short_description = ${input.shortDescription ?? null},
      description = ${input.description},
      available_sizes = ${input.availableSizes},
      featured = ${input.featured ?? false},
      updated_at = NOW()
    WHERE id = ${id}
  `;
}

export async function deleteProduct(id: string): Promise<void> {
  const sql = getSql();
  await sql`DELETE FROM inventory WHERE product_id = ${id}`;
  await sql`DELETE FROM products WHERE id = ${id}`;
}
