import { and, asc, count, desc, eq, ilike, ne, or, sql } from "drizzle-orm";
import { db } from "@/db";
import { articles, brands, categories, products } from "@/db/schema";
import type { Article, Brand, Category, Product } from "@/db/schema";
import {
  fallbackArticles,
  fallbackBrands,
  fallbackCategories,
  fallbackProducts,
  filterFallbackProducts,
} from "@/lib/fallback";

export type ProductQuery = {
  q?: string;
  category?: string;
  brand?: string;
  group?: string;
  sort?: string;
  page?: number;
  perPage?: number;
};

export type ProductListResult = {
  items: Product[];
  total: number;
  page: number;
  perPage: number;
  pageCount: number;
};

export const defaultPerPage = 12;

async function safe<T>(run: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await run();
  } catch {
    return fallback;
  }
}

export async function getCategories(): Promise<Category[]> {
  const rows = await safe(
    () => db.select().from(categories).orderBy(asc(categories.order)),
    [] as Category[],
  );
  return rows.length ? rows : fallbackCategories;
}

export async function getCategory(slug: string): Promise<Category | undefined> {
  const rows = await safe(
    () => db.select().from(categories).where(eq(categories.slug, slug)).limit(1),
    [] as Category[],
  );
  return rows[0] ?? fallbackCategories.find((category) => category.slug === slug);
}

export async function getBrands(): Promise<Brand[]> {
  const rows = await safe(
    () => db.select().from(brands).orderBy(desc(brands.featured), asc(brands.order)),
    [] as Brand[],
  );
  return rows.length ? rows : fallbackBrands;
}

export async function getBrand(slug: string): Promise<Brand | undefined> {
  const rows = await safe(
    () => db.select().from(brands).where(eq(brands.slug, slug)).limit(1),
    [] as Brand[],
  );
  return rows[0] ?? fallbackBrands.find((brand) => brand.slug === slug);
}

export async function getProducts(query: ProductQuery = {}): Promise<ProductListResult> {
  const perPage = query.perPage ?? defaultPerPage;
  const page = Math.max(1, query.page ?? 1);
  const hasFilter = Boolean(query.q || query.category || query.brand || query.group);

  const filters = [];
  if (query.q) {
    const term = `%${query.q.trim()}%`;
    filters.push(
      or(
        ilike(products.name, term),
        ilike(products.shortDescription, term),
        ilike(products.description, term),
        sql`${products.groups}::text ilike ${term}`,
      ),
    );
  }
  if (query.category) {
    filters.push(eq(products.categorySlug, query.category));
  }
  if (query.brand) {
    filters.push(eq(products.brandSlug, query.brand));
  }
  if (query.group) {
    filters.push(sql`${products.groups}::jsonb ? ${query.group}`);
  }
  const where = filters.length ? and(...filters) : undefined;

  const orderBy = (() => {
    switch (query.sort) {
      case "name":
        return asc(products.name);
      case "newest":
        return desc(products.createdAt);
      case "brand":
        return asc(products.brandSlug);
      default:
        return asc(products.order);
    }
  })();

  const result = await safe(
    async () => {
      const items = await db
        .select()
        .from(products)
        .where(where)
        .orderBy(orderBy, asc(products.id))
        .limit(perPage)
        .offset((page - 1) * perPage);

      const [{ value: total }] = await db
        .select({ value: count() })
        .from(products)
        .where(where);

      return {
        items,
        total: Number(total),
        page,
        perPage,
        pageCount: Math.max(1, Math.ceil(Number(total) / perPage)),
      } satisfies ProductListResult;
    },
    filterFallbackProducts(query),
  );

  if (!hasFilter && result.total === 0) {
    return filterFallbackProducts(query);
  }
  return result;
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  const rows = await safe(
    () => db.select().from(products).where(eq(products.slug, slug)).limit(1),
    [] as Product[],
  );
  return rows[0] ?? fallbackProducts.find((product) => product.slug === slug);
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const rows = await safe(
    () =>
      db
        .select()
        .from(products)
        .where(eq(products.featured, true))
        .orderBy(asc(products.order))
        .limit(limit),
    [] as Product[],
  );
  return rows.length ? rows : fallbackProducts.filter((product) => product.featured).slice(0, limit);
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const rows = await safe(
    () =>
      db
        .select()
        .from(products)
        .where(and(eq(products.categorySlug, product.categorySlug), ne(products.slug, product.slug)))
        .orderBy(asc(products.order))
        .limit(limit),
    [] as Product[],
  );
  return rows.length
    ? rows
    : fallbackProducts
        .filter((item) => item.categorySlug === product.categorySlug && item.slug !== product.slug)
        .slice(0, limit);
}

export async function getProductsByBrand(brandSlug: string, limit = 6): Promise<Product[]> {
  const rows = await safe(
    () =>
      db
        .select()
        .from(products)
        .where(eq(products.brandSlug, brandSlug))
        .orderBy(asc(products.order))
        .limit(limit),
    [] as Product[],
  );
  return rows.length
    ? rows
    : fallbackProducts.filter((product) => product.brandSlug === brandSlug).slice(0, limit);
}

export async function getProductsByCategory(categorySlug: string, limit = 8): Promise<Product[]> {
  const rows = await safe(
    () =>
      db
        .select()
        .from(products)
        .where(eq(products.categorySlug, categorySlug))
        .orderBy(asc(products.order))
        .limit(limit),
    [] as Product[],
  );
  return rows.length
    ? rows
    : fallbackProducts.filter((product) => product.categorySlug === categorySlug).slice(0, limit);
}

export async function searchProducts(term: string, limit = 6): Promise<Product[]> {
  const clean = term.trim();
  if (clean.length < 2) return [];
  const pattern = `%${clean}%`;

  const rows = await safe(
    () =>
      db
        .select()
        .from(products)
        .where(
          or(
            ilike(products.name, pattern),
            ilike(products.shortDescription, pattern),
            sql`${products.groups}::text ilike ${pattern}`,
          ),
        )
        .orderBy(asc(products.order))
        .limit(limit),
    [] as Product[],
  );

  if (rows.length) return rows;
  const needle = clean.toLowerCase();
  return fallbackProducts
    .filter((product) =>
      [product.name, product.shortDescription, ...product.groups]
        .join(" ")
        .toLowerCase()
        .includes(needle),
    )
    .slice(0, limit);
}

export type ArticleQuery = {
  q?: string;
  topic?: string;
  page?: number;
  perPage?: number;
};

export async function getArticles(query: ArticleQuery = {}): Promise<{
  items: Article[];
  total: number;
  page: number;
  pageCount: number;
  topics: { topic: string; total: number }[];
}> {
  const perPage = query.perPage ?? 9;
  const page = Math.max(1, query.page ?? 1);

  const filters = [];
  if (query.q) {
    const pattern = `%${query.q.trim()}%`;
    filters.push(
      or(
        ilike(articles.title, pattern),
        ilike(articles.excerpt, pattern),
        ilike(articles.body, pattern),
      ),
    );
  }
  if (query.topic) {
    filters.push(eq(articles.topic, query.topic));
  }
  const where = filters.length ? and(...filters) : undefined;

  const result = await safe(
    async () => {
      const items = await db
        .select()
        .from(articles)
        .where(where)
        .orderBy(desc(articles.publishedAt))
        .limit(perPage)
        .offset((page - 1) * perPage);

      const [{ value: total }] = await db.select({ value: count() }).from(articles).where(where);

      const topics = await db
        .select({ topic: articles.topic, total: count() })
        .from(articles)
        .groupBy(articles.topic)
        .orderBy(desc(count()));

      return {
        items,
        total: Number(total),
        page,
        pageCount: Math.max(1, Math.ceil(Number(total) / perPage)),
        topics: topics.map((row) => ({ topic: row.topic, total: Number(row.total) })),
      };
    },
    {
      items: [] as Article[],
      total: 0,
      page,
      pageCount: 1,
      topics: [] as { topic: string; total: number }[],
    },
  );

  if (result.total === 0 && fallbackArticles.length) {
    const filtered = fallbackArticles.filter((article) => {
      if (query.topic && article.topic !== query.topic) return false;
      if (query.q) {
        const needle = query.q.trim().toLowerCase();
        const haystack = `${article.title} ${article.excerpt} ${article.body}`.toLowerCase();
        if (!haystack.includes(needle)) return false;
      }
      return true;
    });
    const topicMap = new Map<string, number>();
    fallbackArticles.forEach((article) => {
      topicMap.set(article.topic, (topicMap.get(article.topic) ?? 0) + 1);
    });
    return {
      items: filtered.slice((page - 1) * perPage, page * perPage),
      total: filtered.length,
      page,
      pageCount: Math.max(1, Math.ceil(filtered.length / perPage)),
      topics: [...topicMap.entries()].map(([topic, total]) => ({ topic, total })),
    };
  }

  return result;
}

export async function getArticle(slug: string): Promise<Article | undefined> {
  const rows = await safe(
    () => db.select().from(articles).where(eq(articles.slug, slug)).limit(1),
    [] as Article[],
  );
  return rows[0] ?? fallbackArticles.find((article) => article.slug === slug);
}

export async function getRelatedArticles(article: Article, limit = 3): Promise<Article[]> {
  const rows = await safe(
    () =>
      db
        .select()
        .from(articles)
        .where(and(eq(articles.topic, article.topic), ne(articles.slug, article.slug)))
        .orderBy(desc(articles.publishedAt))
        .limit(limit),
    [] as Article[],
  );
  return rows.length
    ? rows
    : fallbackArticles
        .filter((item) => item.topic === article.topic && item.slug !== article.slug)
        .slice(0, limit);
}

export async function getFeaturedArticles(limit = 3): Promise<Article[]> {
  const rows = await safe(
    () =>
      db
        .select()
        .from(articles)
        .where(eq(articles.featured, true))
        .orderBy(desc(articles.publishedAt))
        .limit(limit),
    [] as Article[],
  );
  return rows.length ? rows : fallbackArticles.filter((item) => item.featured).slice(0, limit);
}

export async function getCatalogStats() {
  const [productCount, brandCount, categoryCount] = await Promise.all([
    safe(
      async () => Number((await db.select({ value: count() }).from(products))[0]?.value ?? 0),
      fallbackProducts.length,
    ),
    safe(
      async () => Number((await db.select({ value: count() }).from(brands))[0]?.value ?? 0),
      fallbackBrands.length,
    ),
    safe(
      async () => Number((await db.select({ value: count() }).from(categories))[0]?.value ?? 0),
      fallbackCategories.length,
    ),
  ]);

  return {
    products: productCount || fallbackProducts.length,
    brands: brandCount || fallbackBrands.length,
    categories: categoryCount || fallbackCategories.length,
  };
}
