import type { MetadataRoute } from "next";
import { getArticles, getBrands, getCategories, getProducts } from "@/lib/data";

const base = "https://pishtaz.co";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/products`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/brands`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/services`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/academy`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/blog`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/about`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/contact`, changeFrequency: "yearly", priority: 0.8 },
  ];

  try {
    const [categories, brands, products, articles] = await Promise.all([
      getCategories(),
      getBrands(),
      getProducts({ perPage: 1000 }),
      getArticles({ perPage: 100 }),
    ]);

    return [
      ...staticRoutes,
      ...categories.map((category) => ({
        url: `${base}/categories/${category.slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      })),
      ...brands.map((brand) => ({
        url: `${base}/brands/${brand.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
      ...products.items.map((product) => ({
        url: `${base}/products/${product.slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
      ...articles.items.map((article) => ({
        url: `${base}/blog/${article.slug}`,
        lastModified: article.publishedAt,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    ];
  } catch {
    return staticRoutes;
  }
}
