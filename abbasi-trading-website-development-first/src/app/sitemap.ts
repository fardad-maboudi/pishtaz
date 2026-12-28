import type { MetadataRoute } from "next";
import { getBrands, getCategories, listArticles, listProducts } from "@/lib/data";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [c, b, pRes, a] = await Promise.all([
    getCategories(),
    getBrands(),
    listProducts({ pageSize: 1000 }),
    listArticles(),
  ]);
  const u = (path: string) => `${SITE.url}${encodeURI(path)}`;
  return [
    ...["", "/products", "/brands", "/about", "/services", "/academy", "/blog", "/contact"].map((x) => ({
      url: u(x || "/"),
    })),
    ...c.map((x) => ({ url: u(`/categories/${x.slug}`) })),
    ...b.map((x) => ({ url: u(`/brands/${x.slug}`) })),
    ...pRes.items.map((x) => ({ url: u(`/products/${x.slug}`) })),
    ...a.map((x) => ({ url: u(`/blog/${x.slug}`) })),
  ];
}
