import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, ArrowLeft, Search, SlidersHorizontal, X } from "lucide-react";
import SortSelect from "@/components/SortSelect";
import {
  Breadcrumbs,
  ButtonLink,
  Container,
  ProductCard,
} from "@/components/ui";
import {
  getBrandProductCounts,
  getBrands,
  getCategories,
  listProducts,
} from "@/lib/data";
import { toFa } from "@/lib/utils";

export const metadata: Metadata = {
  title: "کاتالوگ محصولات",
  description:
    "کاتالوگ تجهیزات تعمیرگاهی، نظافت صنعتی و کارواش، ابزار صافکاری PDR و محصولات دیتیلینگ خودرو؛ جستجو، فیلتر بر اساس برند و دسته و استعلام قیمت.",
  alternates: { canonical: "/products" },
};

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<SP>;
}) {
  const sp = await searchParams;
  const q = one(sp.q)?.slice(0, 80) ?? "";
  const category = one(sp.category) ?? "";
  const brand = one(sp.brand) ?? "";
  const type = one(sp.type) ?? "";
  const sort = one(sp.sort) ?? "default";
  const page = Math.max(1, parseInt(one(sp.page) ?? "1", 10) || 1);

  const [cats, brands, brandCounts, result] = await Promise.all([
    getCategories(),
    getBrands(),
    getBrandProductCounts(),
    listProducts({ q, category, brand, type, sort, page, pageSize: 12 }),
  ]);

  const activeCat = cats.find((c) => c.slug === category);
  const activeBrand = brands.find((b) => b.slug === brand);
  const brandsWithProducts = brands.filter((b) => (brandCounts.get(b.id) ?? 0) > 0);

  const href = (patch: Record<string, string | undefined>) => {
    const p = new URLSearchParams();
    const base: Record<string, string> = { q, category, brand, type, sort: sort === "default" ? "" : sort };
    Object.entries({ ...base, ...patch }).forEach(([k, v]) => {
      if (v) p.set(k, v);
    });
    const s = p.toString();
    return s ? `/products?${s}` : "/products";
  };

  const hasFilter = Boolean(q || category || brand || type);

  const chip = (active: boolean) =>
    `flex items-center justify-between rounded-lg px-3 py-2 text-sm transition ${
      active ? "bg-brand font-bold text-white" : "text-ink hover:bg-brand-tint hover:text-brand"
    }`;

  const filters = (
    <div className="space-y-8">
      <form action="/products" className="relative">
        {category && <input type="hidden" name="category" value={category} />}
        {brand && <input type="hidden" name="brand" value={brand} />}
        {type && <input type="hidden" name="type" value={type} />}
        {sort !== "default" && <input type="hidden" name="sort" value={sort} />}
        <label htmlFor="catalog-q" className="sr-only">
          جستجوی محصول یا برند
        </label>
        <input
          id="catalog-q"
          name="q"
          defaultValue={q}
          placeholder="نام محصول یا برند…"
          className="h-12 w-full rounded-xl border border-line bg-white pe-4 ps-12 text-sm outline-none focus:border-brand focus:ring-4 focus:ring-brand/10"
        />
        <button
          type="submit"
          aria-label="جستجو"
          className="absolute start-1.5 top-1.5 grid size-9 place-items-center rounded-lg bg-brand text-white"
        >
          <Search className="size-4" />
        </button>
      </form>

      <div>
        <h3 className="mb-3 text-sm font-extrabold">دسته‌بندی محصولات</h3>
        <ul className="space-y-1">
          <li>
            <Link href={href({ category: "", type: "", page: "" })} className={chip(!category)}>
              همه دسته‌ها
            </Link>
          </li>
          {cats.map((c) => (
            <li key={c.slug}>
              <Link href={href({ category: c.slug, type: "", page: "" })} className={chip(category === c.slug)}>
                {c.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-extrabold">نوع کاربرد</h3>
        {activeCat ? (
          <ul className="max-h-64 space-y-1 overflow-y-auto pe-1">
            {activeCat.groups.map((g) => (
              <li key={g.title}>
                <Link href={href({ type: type === g.title ? "" : g.title, page: "" })} className={chip(type === g.title)}>
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-lg bg-bg p-3 text-xs leading-6 text-ink-soft">
            برای مشاهده انواع محصول، ابتدا یک دسته‌بندی را انتخاب کنید.
          </p>
        )}
      </div>

      <div>
        <h3 className="mb-3 text-sm font-extrabold">برند</h3>
        <ul className="max-h-72 space-y-1 overflow-y-auto pe-1">
          <li>
            <Link href={href({ brand: "", page: "" })} className={chip(!brand)}>
              همه برندها
            </Link>
          </li>
          {brandsWithProducts.map((b) => (
            <li key={b.slug}>
              <Link href={href({ brand: brand === b.slug ? "" : b.slug, page: "" })} className={chip(brand === b.slug)}>
                <span>{b.name}</span>
                <span className="text-xs opacity-70">{toFa(brandCounts.get(b.id) ?? 0)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <p className="rounded-xl border border-dashed border-line p-3 text-xs leading-6 text-ink-soft">
        فیلتر محدوده قیمت و وضعیت موجودی پس از اتصال به داده‌های واقعی قیمت و انبار فعال
        می‌شود؛ تا آن زمان قیمت هر محصول از طریق «استعلام قیمت» اعلام می‌شود.
      </p>
    </div>
  );

  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-white to-bg">
        <Container className="py-10">
          <Breadcrumbs
            items={[
              { label: "خانه", href: "/" },
              { label: "محصولات", href: activeCat || hasFilter ? "/products" : undefined },
              ...(activeCat ? [{ label: activeCat.title }] : []),
            ]}
          />
          <h1 className="mt-6 text-3xl font-black leading-[1.5] sm:text-4xl">
            {q ? <>نتایج جستجو برای «{q}»</> : activeCat ? activeCat.title : "کاتالوگ محصولات پیشتاز"}
          </h1>
          <p className="mt-3 max-w-2xl leading-8 text-ink-soft">
            تجهیزات تعمیرگاهی، نظافت صنعتی و کارواش، ابزار PDR و محصولات دیتیلینگ؛ برای
            هر محصول می‌توانید استعلام قیمت ثبت کنید.
          </p>
        </Container>
      </section>

      <Container className="grid gap-10 py-12 lg:grid-cols-[280px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-40 rounded-2xl border border-line bg-white p-5">
            {filters}
          </div>
        </aside>

        <details className="group rounded-2xl border border-line bg-white lg:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between p-4 font-bold">
            <span className="flex items-center gap-2">
              <SlidersHorizontal className="size-4 text-brand" />
              فیلتر و جستجو
            </span>
            <span className="text-xs text-brand group-open:hidden">نمایش</span>
            <span className="hidden text-xs text-brand group-open:inline">بستن</span>
          </summary>
          <div className="border-t border-line p-4">{filters}</div>
        </details>

        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-bold">{toFa(result.total)} محصول</span>
              {activeCat && <Tag label={activeCat.title} href={href({ category: "", type: "", page: "" })} />}
              {type && <Tag label={type} href={href({ type: "", page: "" })} />}
              {activeBrand && <Tag label={activeBrand.name} href={href({ brand: "", page: "" })} />}
              {q && <Tag label={`«${q}»`} href={href({ q: "", page: "" })} />}
            </div>
            <Suspense fallback={null}>
              <SortSelect value={sort} />
            </Suspense>
          </div>

          {result.items.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-line bg-white p-10 text-center sm:p-16">
              <div className="mx-auto mb-5 grid size-16 place-items-center rounded-2xl bg-brand-tint text-brand">
                <Search className="size-7" />
              </div>
              <h2 className="text-xl font-extrabold">محصولی با این مشخصات پیدا نشد</h2>
              <p className="mx-auto mt-3 max-w-md leading-8 text-ink-soft">
                ممکن است محصول مورد نظر شما هنوز در کاتالوگ آنلاین ثبت نشده باشد. فیلترها را
                تغییر دهید یا درخواست استعلام ثبت کنید تا کارشناسان ما پیگیری کنند.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <ButtonLink href="/products" variant="secondary">
                  حذف همه فیلترها
                </ButtonLink>
                <ButtonLink
                  href={`/contact?subject=product&interest=${encodeURIComponent(q || type || activeCat?.title || "")}`}
                >
                  ثبت درخواست استعلام
                </ButtonLink>
              </div>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {result.items.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          )}

          {result.pageCount > 1 && (
            <nav aria-label="صفحه‌بندی" className="mt-12 flex items-center justify-center gap-2">
              {page > 1 && (
                <Link
                  href={href({ page: String(page - 1) })}
                  className="grid size-11 place-items-center rounded-xl border border-line bg-white hover:border-brand hover:text-brand"
                  aria-label="صفحه قبل"
                >
                  <ArrowRight className="size-4" />
                </Link>
              )}
              {Array.from({ length: result.pageCount }, (_, i) => i + 1).map((n) => (
                <Link
                  key={n}
                  href={href({ page: n === 1 ? "" : String(n) })}
                  aria-current={n === page ? "page" : undefined}
                  className={`grid size-11 place-items-center rounded-xl border text-sm font-bold transition ${
                    n === page
                      ? "border-brand bg-brand text-white"
                      : "border-line bg-white hover:border-brand hover:text-brand"
                  }`}
                >
                  {toFa(n)}
                </Link>
              ))}
              {page < result.pageCount && (
                <Link
                  href={href({ page: String(page + 1) })}
                  className="grid size-11 place-items-center rounded-xl border border-line bg-white hover:border-brand hover:text-brand"
                  aria-label="صفحه بعد"
                >
                  <ArrowLeft className="size-4" />
                </Link>
              )}
            </nav>
          )}
        </div>
      </Container>
    </>
  );
}

function Tag({ label, href }: { label: string; href: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 rounded-full bg-brand-tint px-3 py-1 text-xs font-bold text-brand transition hover:bg-brand hover:text-white"
      aria-label={`حذف فیلتر ${label}`}
    >
      {label}
      <X className="size-3" />
    </Link>
  );
}
