import { seedArticles, seedBrands, seedCategories, seedProducts } from "@/db/seed-data";
import type { Article, Brand, Category, Product } from "@/db/schema";
import type { ProductQuery } from "@/lib/data";

export const fallbackCategories: Category[] = seedCategories.map((category, index) => ({
  id: index + 1,
  slug: category.slug,
  title: category.title,
  subtitle: category.subtitle,
  description: category.description,
  intro: category.intro,
  image: category.image,
  order: category.order,
  groups: category.groups,
}));

export const fallbackBrands: Brand[] = seedBrands.map((brand, index) => ({
  id: index + 1,
  slug: brand.slug,
  name: brand.name,
  nameFa: brand.nameFa,
  origin: brand.origin ?? null,
  field: brand.field,
  description: brand.description,
  featured: brand.featured,
  order: brand.order,
}));

export const fallbackProducts: Product[] = seedProducts.map((product, index) => ({
  id: index + 1,
  slug: product.slug,
  name: product.name,
  brandSlug: product.brandSlug,
  categorySlug: product.categorySlug,
  shortDescription: product.shortDescription,
  description: product.description,
  features: product.features,
  specs: product.specs,
  applications: product.applications,
  groups: product.groups,
  featured: product.featured,
  order: product.order,
  createdAt: new Date(),
}));

export const fallbackArticles: Article[] = seedArticles.map((article, index) => ({
  id: index + 1,
  slug: article.slug,
  title: article.title,
  excerpt: article.excerpt,
  body: article.body,
  topic: article.topic,
  cover: article.cover,
  readingMinutes: article.readingMinutes,
  featured: article.featured,
  publishedAt: new Date(article.publishedAt),
}));

export function filterFallbackProducts(query: ProductQuery = {}) {
  const perPage = query.perPage ?? 12;
  const page = Math.max(1, query.page ?? 1);
  const term = query.q?.trim().toLowerCase();

  let items = fallbackProducts.filter((product) => {
    if (query.category && product.categorySlug !== query.category) return false;
    if (query.brand && product.brandSlug !== query.brand) return false;
    if (query.group && !product.groups.includes(query.group)) return false;
    if (term) {
      const haystack = [
        product.name,
        product.shortDescription,
        product.description,
        ...product.groups,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(term)) return false;
    }
    return true;
  });

  items = [...items].sort((a, b) => {
    switch (query.sort) {
      case "name":
        return a.name.localeCompare(b.name, "fa");
      case "brand":
        return (a.brandSlug ?? "").localeCompare(b.brandSlug ?? "");
      default:
        return a.order - b.order;
    }
  });

  return {
    items: items.slice((page - 1) * perPage, page * perPage),
    total: items.length,
    page,
    perPage,
    pageCount: Math.max(1, Math.ceil(items.length / perPage)),
  };
}
