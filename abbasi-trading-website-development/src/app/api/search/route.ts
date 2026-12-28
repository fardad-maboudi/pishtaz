import { NextResponse } from "next/server";
import { searchProducts, getCategories, getBrands } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? "";

  if (q.trim().length < 2) {
    return NextResponse.json({ products: [] });
  }

  try {
    const [items, categories, brands] = await Promise.all([
      searchProducts(q, 6),
      getCategories(),
      getBrands(),
    ]);

    const categoryMap = new Map(categories.map((category) => [category.slug, category.title]));
    const brandMap = new Map(brands.map((brand) => [brand.slug, brand.nameFa]));

    return NextResponse.json({
      products: items.map((product) => ({
        slug: product.slug,
        name: product.name,
        categoryTitle: categoryMap.get(product.categorySlug) ?? "",
        brandName: product.brandSlug ? brandMap.get(product.brandSlug) ?? null : null,
      })),
    });
  } catch {
    return NextResponse.json({ products: [] }, { status: 500 });
  }
}
