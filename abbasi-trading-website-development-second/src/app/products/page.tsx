import type { Metadata } from "next";
import Link from "next/link";
import CatalogControls from "@/components/CatalogControls";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ArrowLeftIcon, SearchIcon } from "@/components/Icons";
import { getBrands, getCategories, getProducts } from "@/lib/data";
import { toFa } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "کاتالوگ محصولات",
  description:
    "کاتالوگ تجهیزات تعمیرگاهی، ماشین‌آلات نظافت صنعتی و کارواش، ابزار صافکاری PDR و محصولات حرفه‌ای دیتیلینگ خودرو در بازرگانی پیشتاز.",
  alternates: { canonical: "/products" },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value ?? undefined;

export default async function ProductsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const q = first(params.q);
  const category = first(params.category);
  const brand = first(params.brand);
  const group = first(params.group);
  const sort = first(params.sort);
  const page = Number(first(params.page) ?? "1") || 1;

  const [categories, brands, result] = await Promise.all([
    getCategories(),
    getBrands(),
    getProducts({ q, category, brand, group, sort, page, perPage: 12 }),
  ]);

  const categoryMap = new Map(categories.map((item) => [item.slug, item]));
  const brandMap = new Map(brands.map((item) => [item.slug, item]));
  const activeCategory = category ? categoryMap.get(category) : undefined;
  const activeBrand = brand ? brandMap.get(brand) : undefined;

  const allProducts = await getProducts({ perPage: 1000 });
  const countByBrand = new Map<string, number>();
  const countByCategory = new Map<string, number>();
  allProducts.items.forEach((item) => {
    if (item.brandSlug) countByBrand.set(item.brandSlug, (countByBrand.get(item.brandSlug) ?? 0) + 1);
    countByCategory.set(
      item.categorySlug,
      (countByCategory.get(item.categorySlug) ?? 0) + 1,
    );
  });

  const buildHref = (nextPage: number) => {
    const search = new URLSearchParams();
    if (q) search.set("q", q);
    if (category) search.set("category", category);
    if (brand) search.set("brand", brand);
    if (group) search.set("group", group);
    if (sort) search.set("sort", sort);
    if (nextPage > 1) search.set("page", String(nextPage));
    const query = search.toString();
    return query ? `/products?${query}` : "/products";
  };

  const heading = activeBrand
    ? `محصولات برند ${activeBrand.nameFa}`
    : activeCategory
      ? activeCategory.title
      : "کاتالوگ محصولات پیشتاز";

  return (
    <>
      <section className="relative border-b border-line bg-card">
        <div className="grid-lines pointer-events-none absolute inset-0 h-40 opacity-30" aria-hidden="true" />
        <div className="shell relative py-10 lg:py-14">
          <Breadcrumbs
            items={[
              { label: "محصولات", href: "/products" },
              ...(activeCategory ? [{ label: activeCategory.title }] : []),
              ...(activeBrand ? [{ label: activeBrand.nameFa }] : []),
              ...(q ? [{ label: `نتایج جستجو برای «${q}»` }] : []),
            ]}
          />
          <h1 className="mt-4 text-[1.6rem] leading-[1.5] text-ink sm:text-[2.05rem]">{heading}</h1>
          <p className="mt-3 max-w-2xl text-[0.9rem] leading-8 text-ink-soft">
            {activeCategory
              ? activeCategory.intro
              : "فهرست کامل تجهیزات و محصولات تخصصی بازرگانی پیشتاز؛ قابل جستجو بر اساس نام، برند، دسته‌بندی و نوع کاربرد. قیمت محصولات به‌صورت استعلامی ارائه می‌شود."}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((item) => (
              <Link
                key={item.slug}
                href={`/products?category=${item.slug}`}
                className={`rounded-full border px-3.5 py-1.5 text-[0.78rem] transition-colors ${
                  category === item.slug
                    ? "border-brand bg-brand-50 font-bold text-brand-700"
                    : "border-line bg-card text-ink-soft hover:border-sky hover:text-brand"
                }`}
              >
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="shell grid gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <CatalogControls
              categories={categories.map((item) => ({
                value: item.slug,
                label: item.title,
                count: countByCategory.get(item.slug) ?? 0,
              }))}
              brands={brands.map((item) => ({
                value: item.slug,
                label: item.nameFa,
                count: countByBrand.get(item.slug) ?? 0,
              }))}
              groups={(activeCategory?.groups ?? []).map((item) => ({ value: item, label: item }))}
              total={result.total}
              activeGroup={group}
            />
          </aside>

          <div className="lg:col-span-9">
            {result.items.length ? (
              <>
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {result.items.map((product, index) => (
                    <Reveal key={product.slug} delay={(index % 3) * 70}>
                      <ProductCard
                        product={product}
                        category={categoryMap.get(product.categorySlug)}
                        brand={product.brandSlug ? brandMap.get(product.brandSlug) : undefined}
                      />
                    </Reveal>
                  ))}
                </div>

                {result.pageCount > 1 ? (
                  <nav
                    className="mt-10 flex flex-wrap items-center justify-center gap-2"
                    aria-label="صفحه‌بندی محصولات"
                  >
                    {result.page > 1 ? (
                      <Link href={buildHref(result.page - 1)} className="btn btn-ghost !py-2.5 !text-[0.8rem]">
                        صفحه پیشین
                      </Link>
                    ) : null}
                    {Array.from({ length: result.pageCount }, (_, index) => index + 1).map((pageNumber) => (
                      <Link
                        key={pageNumber}
                        href={buildHref(pageNumber)}
                        aria-current={pageNumber === result.page ? "page" : undefined}
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border text-[0.82rem] font-bold transition-colors ${
                          pageNumber === result.page
                            ? "border-brand bg-brand text-white"
                            : "border-line bg-card text-ink-soft hover:border-sky hover:text-brand"
                        }`}
                      >
                        {toFa(pageNumber)}
                      </Link>
                    ))}
                    {result.page < result.pageCount ? (
                      <Link href={buildHref(result.page + 1)} className="btn btn-ghost !py-2.5 !text-[0.8rem]">
                        صفحه بعد
                      </Link>
                    ) : null}
                  </nav>
                ) : null}
              </>
            ) : (
              <div className="card flex flex-col items-center gap-4 p-10 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mist text-ink-soft">
                  <SearchIcon className="h-7 w-7" />
                </span>
                <h2 className="text-[1.1rem] text-ink">محصولی با این فیلترها یافت نشد</h2>
                <p className="max-w-md text-[0.85rem] leading-8 text-ink-soft">
                  فیلترها را تغییر دهید یا عبارت دیگری جستجو کنید. اگر به دنبال محصول خاصی هستید که در
                  کاتالوگ مشاهده نمی‌کنید، با کارشناسان فروش ما تماس بگیرید.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Link href="/products" className="btn btn-primary">
                    نمایش همه محصولات
                  </Link>
                  <Link href="/contact" className="btn btn-ghost">
                    استعلام محصول
                    <ArrowLeftIcon className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
