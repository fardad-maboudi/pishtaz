import { db, isDatabaseConfigured } from "@/db";
import {
  articles,
  brands,
  categories,
  inquiries,
  products,
} from "@/db/schema";
import {
  buildProducts,
  seedArticles,
  seedBrands,
  seedCategories,
} from "@/db/seed-data";
import { slugify, toFa } from "@/lib/utils";
import {
  and,
  asc,
  desc,
  eq,
  ilike,
  ne,
  or,
  sql,
  type SQL,
} from "drizzle-orm";

/* ---------- in-memory fallback (when DATABASE_URL is not configured) ---------- */

const fallbackCategories = seedCategories.map((c, i) => ({
  id: i + 1,
  ...c,
  sortOrder: i,
}));

const fallbackBrands = seedBrands.map((b, i) => ({
  id: i + 1,
  ...b,
  sortOrder: i,
}));

const fallbackCatBySlug = new Map(fallbackCategories.map((c) => [c.slug, c]));
const fallbackBrandBySlug = new Map(fallbackBrands.map((b) => [b.slug, b]));

const fallbackProducts: ProductRow[] = buildProducts().map((p, i) => {
  const cat = fallbackCatBySlug.get(p.cat)!;
  const br = p.brand ? (fallbackBrandBySlug.get(p.brand) ?? null) : null;
  return {
    id: i + 1,
    slug: p.slug,
    name: p.name,
    summary: p.summary,
    description: `${p.name} از گروه «${p.group}» در دسته «${cat.title}» در مجموعه محصولات بازرگانی پیشتاز. برای دریافت مشخصات فنی کامل، قیمت و اطلاعات تأمین، درخواست استعلام ثبت کنید یا با کارشناسان فروش تماس بگیرید.`,
    images: p.images,
    specs: p.specs ?? [],
    features: [],
    price: null,
    groupTitle: p.group,
    featured: Boolean(p.featured),
    categoryId: cat.id,
    brandId: br?.id ?? null,
    categorySlug: cat.slug,
    categoryTitle: cat.title,
    brandSlug: br?.slug ?? null,
    brandName: br?.name ?? null,
  };
});

const fallbackArticles = seedArticles.map((a, i) => ({
  id: i + 1,
  ...a,
  slug: slugify(a.slug),
}));

async function safeDb<T>(run: () => Promise<T>, fallback: () => T): Promise<T> {
  if (!isDatabaseConfigured()) return fallback();
  try {
    return await run();
  } catch {
    return fallback();
  }
}

/* ---------- bootstrap / seed ---------- */

let seeding: Promise<void> | null = null;

async function runSeed() {
  if (!isDatabaseConfigured()) return;
  const [{ count }] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(categories);
  if (count > 0) return;

  await db
    .insert(categories)
    .values(seedCategories.map((c, i) => ({ ...c, sortOrder: i })))
    .onConflictDoNothing();
  await db
    .insert(brands)
    .values(seedBrands.map((b, i) => ({ ...b, sortOrder: i })))
    .onConflictDoNothing();

  const cats = await db.select().from(categories);
  const brs = await db.select().from(brands);
  const catId = new Map(cats.map((c) => [c.slug, c.id]));
  const brandId = new Map(brs.map((b) => [b.slug, b.id]));
  const catTitle = new Map(cats.map((c) => [c.slug, c.title]));

  await db
    .insert(products)
    .values(
      buildProducts().map((p) => ({
        slug: p.slug,
        name: p.name,
        categoryId: catId.get(p.cat)!,
        brandId: p.brand ? (brandId.get(p.brand) ?? null) : null,
        groupTitle: p.group,
        summary: p.summary,
        description: `${p.name} از گروه «${p.group}» در دسته «${catTitle.get(p.cat)}» در مجموعه محصولات بازرگانی پیشتاز. برای دریافت مشخصات فنی کامل، قیمت و اطلاعات تأمین، درخواست استعلام ثبت کنید یا با کارشناسان فروش تماس بگیرید.`,
        images: p.images,
        specs: p.specs ?? [],
        features: [],
        price: null,
        featured: Boolean(p.featured),
        sortOrder: p.sortOrder,
      })),
    )
    .onConflictDoNothing();

  await db
    .insert(articles)
    .values(seedArticles.map((a) => ({ ...a, slug: slugify(a.slug) })))
    .onConflictDoNothing();
}

export function ensureSeed() {
  if (!isDatabaseConfigured()) return Promise.resolve();
  if (!seeding) {
    seeding = runSeed().catch((e) => {
      seeding = null;
      throw e;
    });
  }
  return seeding;
}

/* ---------- helpers ---------- */

export function normalizeQuery(q: string) {
  return toFa(
    q
      .replace(/ي/g, "ی")
      .replace(/ك/g, "ک")
      .replace(/[\u200c]/g, " ")
      .trim(),
  );
}

const productSelect = {
  id: products.id,
  slug: products.slug,
  name: products.name,
  summary: products.summary,
  description: products.description,
  images: products.images,
  specs: products.specs,
  features: products.features,
  price: products.price,
  groupTitle: products.groupTitle,
  featured: products.featured,
  categoryId: products.categoryId,
  brandId: products.brandId,
  categorySlug: categories.slug,
  categoryTitle: categories.title,
  brandSlug: brands.slug,
  brandName: brands.name,
};

export type ProductRow = {
  id: number;
  slug: string;
  name: string;
  summary: string;
  description: string;
  images: string[];
  specs: { label: string; value: string }[];
  features: string[];
  price: number | null;
  groupTitle: string;
  featured: boolean;
  categoryId: number;
  brandId: number | null;
  categorySlug: string;
  categoryTitle: string;
  brandSlug: string | null;
  brandName: string | null;
};

function productBase() {
  return db
    .select(productSelect)
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .leftJoin(brands, eq(products.brandId, brands.id));
}

function normMatch(haystack: string, needle: string) {
  return haystack.replace(/[\u200c]/g, " ").toLowerCase().includes(needle.toLowerCase());
}

/* ---------- categories & brands ---------- */

export async function getCategories() {
  return safeDb(
    async () => {
      await ensureSeed();
      return db.select().from(categories).orderBy(asc(categories.sortOrder));
    },
    () => fallbackCategories,
  );
}

export async function getCategory(slug: string) {
  return safeDb(
    async () => {
      await ensureSeed();
      const [row] = await db
        .select()
        .from(categories)
        .where(eq(categories.slug, slug))
        .limit(1);
      return row ?? null;
    },
    () => fallbackCategories.find((c) => c.slug === slug) ?? null,
  );
}

export async function getBrands() {
  return safeDb(
    async () => {
      await ensureSeed();
      return db.select().from(brands).orderBy(asc(brands.sortOrder));
    },
    () => fallbackBrands,
  );
}

export async function getBrand(slug: string) {
  return safeDb(
    async () => {
      await ensureSeed();
      const [row] = await db
        .select()
        .from(brands)
        .where(eq(brands.slug, slug))
        .limit(1);
      return row ?? null;
    },
    () => fallbackBrands.find((b) => b.slug === slug) ?? null,
  );
}

export async function getBrandProductCounts() {
  return safeDb(
    async () => {
      await ensureSeed();
      const rows = await db
        .select({ brandId: products.brandId, n: sql<number>`count(*)::int` })
        .from(products)
        .groupBy(products.brandId);
      return new Map(rows.map((r) => [r.brandId, r.n]));
    },
    () => {
      const m = new Map<number | null, number>();
      for (const p of fallbackProducts) {
        m.set(p.brandId, (m.get(p.brandId) ?? 0) + 1);
      }
      return m;
    },
  );
}

export async function getGroupCounts(categoryId: number) {
  return safeDb(
    async () => {
      await ensureSeed();
      const rows = await db
        .select({ g: products.groupTitle, n: sql<number>`count(*)::int` })
        .from(products)
        .where(eq(products.categoryId, categoryId))
        .groupBy(products.groupTitle);
      return new Map(rows.map((r) => [r.g, r.n]));
    },
    () => {
      const m = new Map<string, number>();
      for (const p of fallbackProducts) {
        if (p.categoryId === categoryId) {
          m.set(p.groupTitle, (m.get(p.groupTitle) ?? 0) + 1);
        }
      }
      return m;
    },
  );
}

/* ---------- products ---------- */

export type CatalogParams = {
  q?: string;
  category?: string;
  brand?: string;
  type?: string;
  sort?: string;
  page?: number;
  pageSize?: number;
};

function listProductsFallback(params: CatalogParams) {
  const pageSize = params.pageSize ?? 12;
  const page = Math.max(1, params.page ?? 1);
  let filtered = [...fallbackProducts];

  if (params.q?.trim()) {
    const q = normalizeQuery(params.q);
    filtered = filtered.filter((p) => {
      const br = p.brandId ? fallbackBrands.find((b) => b.id === p.brandId) : null;
      return (
        normMatch(p.name, q) ||
        normMatch(p.summary, q) ||
        normMatch(p.groupTitle, q) ||
        normMatch(p.categoryTitle, q) ||
        (br ? normMatch(br.name, q) || normMatch(br.nameFa, q) : false)
      );
    });
  }
  if (params.category) {
    filtered = filtered.filter((p) => p.categorySlug === params.category);
  }
  if (params.brand) {
    filtered = filtered.filter((p) => p.brandSlug === params.brand);
  }
  if (params.type) {
    filtered = filtered.filter((p) => p.groupTitle === params.type);
  }

  if (params.sort === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name, "fa"));
  } else if (params.sort === "newest") {
    filtered.sort((a, b) => b.id - a.id);
  } else if (params.sort === "brand") {
    filtered.sort((a, b) => (a.brandName ?? "zzz").localeCompare(b.brandName ?? "zzz"));
  }

  const total = filtered.length;
  const start = (page - 1) * pageSize;
  return {
    items: filtered.slice(start, start + pageSize),
    total,
    page,
    pageCount: Math.max(1, Math.ceil(total / pageSize)),
  };
}

export async function listProducts(params: CatalogParams) {
  return safeDb(
    async () => {
      await ensureSeed();
      const pageSize = params.pageSize ?? 12;
      const page = Math.max(1, params.page ?? 1);
      const conds: SQL[] = [];

      if (params.q?.trim()) {
        const q = `%${normalizeQuery(params.q)}%`;
        const clean = (c: unknown) => sql`replace(${c}, chr(8204), ' ')`;
        conds.push(
          or(
            ilike(clean(products.name), q),
            ilike(clean(products.summary), q),
            ilike(clean(products.groupTitle), q),
            ilike(brands.name, q),
            ilike(brands.nameFa, q),
            ilike(categories.title, q),
          )!,
        );
      }
      if (params.category) conds.push(eq(categories.slug, params.category));
      if (params.brand) conds.push(eq(brands.slug, params.brand));
      if (params.type) conds.push(eq(products.groupTitle, params.type));
      const where = conds.length ? and(...conds) : undefined;

      const order =
        params.sort === "name"
          ? asc(products.name)
          : params.sort === "newest"
            ? desc(products.id)
            : params.sort === "brand"
              ? asc(brands.name)
              : asc(products.sortOrder);

      const [items, [{ total }]] = await Promise.all([
        productBase()
          .where(where)
          .orderBy(order, asc(products.id))
          .limit(pageSize)
          .offset((page - 1) * pageSize),
        db
          .select({ total: sql<number>`count(*)::int` })
          .from(products)
          .innerJoin(categories, eq(products.categoryId, categories.id))
          .leftJoin(brands, eq(products.brandId, brands.id))
          .where(where),
      ]);

      return {
        items: items as ProductRow[],
        total,
        page,
        pageCount: Math.max(1, Math.ceil(total / pageSize)),
      };
    },
    () => listProductsFallback(params),
  );
}

export async function getFeaturedProducts(limit = 8) {
  return safeDb(
    async () => {
      await ensureSeed();
      const rows = await productBase()
        .where(eq(products.featured, true))
        .orderBy(asc(products.sortOrder))
        .limit(limit);
      return rows as ProductRow[];
    },
    () => fallbackProducts.filter((p) => p.featured).slice(0, limit),
  );
}

export async function getProduct(slug: string) {
  return safeDb(
    async () => {
      await ensureSeed();
      const [row] = await productBase().where(eq(products.slug, slug)).limit(1);
      return (row as ProductRow | undefined) ?? null;
    },
    () => fallbackProducts.find((p) => p.slug === slug) ?? null,
  );
}

export async function getRelatedProducts(p: ProductRow, limit = 4) {
  return safeDb(
    async () => {
      await ensureSeed();
      const rows = await productBase()
        .where(and(eq(products.categoryId, p.categoryId), ne(products.id, p.id)))
        .orderBy(sql`(${products.groupTitle} = ${p.groupTitle}) desc`, asc(products.sortOrder))
        .limit(limit);
      return rows as ProductRow[];
    },
    () =>
      fallbackProducts
        .filter((x) => x.categoryId === p.categoryId && x.id !== p.id)
        .sort((a, b) => Number(b.groupTitle === p.groupTitle) - Number(a.groupTitle === p.groupTitle))
        .slice(0, limit),
  );
}

export async function getCategoryProducts(categoryId: number, limit = 12) {
  return safeDb(
    async () => {
      await ensureSeed();
      const rows = await productBase()
        .where(eq(products.categoryId, categoryId))
        .orderBy(desc(products.featured), asc(products.sortOrder))
        .limit(limit);
      return rows as ProductRow[];
    },
    () =>
      fallbackProducts
        .filter((x) => x.categoryId === categoryId)
        .sort((a, b) => Number(b.featured) - Number(a.featured))
        .slice(0, limit),
  );
}

export async function getBrandProducts(brandId: number) {
  return safeDb(
    async () => {
      await ensureSeed();
      const rows = await productBase()
        .where(eq(products.brandId, brandId))
        .orderBy(asc(products.sortOrder));
      return rows as ProductRow[];
    },
    () => fallbackProducts.filter((x) => x.brandId === brandId),
  );
}

export async function getProductCount() {
  return safeDb(
    async () => {
      await ensureSeed();
      const [{ n }] = await db
        .select({ n: sql<number>`count(*)::int` })
        .from(products);
      return n;
    },
    () => fallbackProducts.length,
  );
}

export async function suggest(q: string) {
  return safeDb(
    async () => {
      await ensureSeed();
      const { items } = await listProducts({ q, pageSize: 6 });
      const nq = `%${normalizeQuery(q)}%`;
      const cats = await db
        .select({ slug: categories.slug, title: categories.title })
        .from(categories)
        .where(ilike(categories.title, nq))
        .limit(3);
      const brs = await db
        .select({ slug: brands.slug, name: brands.name })
        .from(brands)
        .where(or(ilike(brands.name, nq), ilike(brands.nameFa, nq)))
        .limit(3);
      return {
        products: items.map((p) => ({
          slug: p.slug,
          name: p.name,
          category: p.categoryTitle,
          image: p.images[0],
        })),
        categories: cats,
        brands: brs,
      };
    },
    () => {
      const { items } = listProductsFallback({ q, pageSize: 6 });
      const nq = normalizeQuery(q);
      const cats = fallbackCategories
        .filter((c) => normMatch(c.title, nq))
        .slice(0, 3)
        .map((c) => ({ slug: c.slug, title: c.title }));
      const brs = fallbackBrands
        .filter((b) => normMatch(b.name, nq) || normMatch(b.nameFa, nq))
        .slice(0, 3)
        .map((b) => ({ slug: b.slug, name: b.name }));
      return {
        products: items.map((p) => ({
          slug: p.slug,
          name: p.name,
          category: p.categoryTitle,
          image: p.images[0],
        })),
        categories: cats,
        brands: brs,
      };
    },
  );
}

/* ---------- articles ---------- */

export async function listArticles(opts: { q?: string; category?: string } = {}) {
  return safeDb(
    async () => {
      await ensureSeed();
      const conds: SQL[] = [];
      if (opts.q?.trim()) {
        const q = `%${normalizeQuery(opts.q)}%`;
        conds.push(or(ilike(articles.title, q), ilike(articles.excerpt, q))!);
      }
      if (opts.category) conds.push(eq(articles.category, opts.category));
      return db
        .select()
        .from(articles)
        .where(conds.length ? and(...conds) : undefined)
        .orderBy(desc(articles.publishedAt));
    },
    () => {
      let rows = [...fallbackArticles];
      if (opts.q?.trim()) {
        const q = normalizeQuery(opts.q);
        rows = rows.filter((a) => normMatch(a.title, q) || normMatch(a.excerpt, q));
      }
      if (opts.category) {
        rows = rows.filter((a) => a.category === opts.category);
      }
      return rows.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
    },
  );
}

export async function getArticleCategories() {
  return safeDb(
    async () => {
      await ensureSeed();
      const rows = await db
        .selectDistinct({ c: articles.category })
        .from(articles)
        .orderBy(asc(articles.category));
      return rows.map((r) => r.c);
    },
    () => [...new Set(fallbackArticles.map((a) => a.category))].sort((a, b) => a.localeCompare(b, "fa")),
  );
}

export async function getArticle(slug: string) {
  return safeDb(
    async () => {
      await ensureSeed();
      const [row] = await db
        .select()
        .from(articles)
        .where(eq(articles.slug, slug))
        .limit(1);
      return row ?? null;
    },
    () => fallbackArticles.find((a) => a.slug === slug) ?? null,
  );
}

export async function getRelatedArticles(id: number, category: string, limit = 3) {
  return safeDb(
    async () => {
      await ensureSeed();
      return db
        .select()
        .from(articles)
        .where(ne(articles.id, id))
        .orderBy(sql`(${articles.category} = ${category}) desc`, desc(articles.publishedAt))
        .limit(limit);
    },
    () =>
      fallbackArticles
        .filter((a) => a.id !== id)
        .sort((a, b) => {
          const catDiff = Number(b.category === category) - Number(a.category === category);
          return catDiff || b.publishedAt.getTime() - a.publishedAt.getTime();
        })
        .slice(0, limit),
  );
}

/* ---------- inquiries ---------- */

export async function createInquiry(data: {
  type: string;
  name: string;
  phone: string;
  subject?: string;
  interest?: string;
  message?: string;
  source?: string;
}) {
  if (!isDatabaseConfigured()) {
    throw new Error("DATABASE_URL is not configured");
  }
  const [row] = await db.insert(inquiries).values(data).returning({ id: inquiries.id });
  return row;
}
