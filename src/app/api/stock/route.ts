import { NextResponse } from "next/server";
import { getInventoryForProduct } from "@/lib/inventory";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const productId = searchParams.get("productId");

  if (!productId) {
    return NextResponse.json(
      { error: "productId is required" },
      { status: 400 },
    );
  }

  try {
    const stock = await getInventoryForProduct(productId);
    return NextResponse.json({ productId, stock });
  } catch (error) {
    console.error("GET /api/stock failed", error);
    return NextResponse.json(
      { error: "Unable to load stock" },
      { status: 500 },
    );
  }
}
