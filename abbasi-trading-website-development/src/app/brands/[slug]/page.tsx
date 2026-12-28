import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { ArrowLeftIcon, PhoneIcon } from "@/components/Icons";
import { getBrand, getBrands, getProductsByBrand, getCategories } from "@/lib/data";
import { phoneDisplay, phoneHref, toFa } from "@/lib/format";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const brand = await getBrand(slug).catch(() => undefined);
  if (!brand) return { title: "برند یافت نشد" };
  return {
    title: `برند ${brand.nameFa}`,
    description: brand.description,
    alternates: { canonical: `/brands/${brand.slug}` },
  };
}

export default async function BrandPage({ params }: { params: Params }) {
  const { slug } = await params;
  const brand = await getBrand(slug);
  if (!brand) notFound();

  const [products, categories, brands] = await Promise.all([
    getProductsByBrand(brand.slug, 100),
    getCategories(),
    getBrands(),
  ]);

  const categoryMap = new Map(categories.map((item) => [item.slug, item]));
  const involvedCategories = categories.filter((category) =>
    products.some((product) => product.categorySlug === category.slug),
  );
  const otherBrands = brands.filter((item) => item.slug !== brand.slug).slice(0, 6);

  return (
    <>
      <section className="border-b border-line bg-card">
        <div className="shell py-10 lg:py-14">
          <Breadcrumbs
            items={[{ label: "برندها", href: "/brands" }, { label: brand.nameFa }]}
          />
          <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
            <div className="flex flex-col gap-3">
              <span className="brand-mark text-[2rem] text-ink sm:text-[2.4rem]">{brand.name}</span>
              <h1 className="text-[1.3rem] font-extrabold text-ink sm:text-[1.5rem]">
                برند {brand.nameFa}
              </h1>
              <div className="flex flex-wrap items-center gap-2 text-[0.75rem] text-ink-soft">
                <span className="rounded-full border border-line px-3 py-1">{brand.field}</span>
                {brand.origin ? (
                  <span className="rounded-full border border-line px-3 py-1">{brand.origin}</span>
                ) : null}
                <span className="rounded-full border border-line px-3 py-1">
                  {toFa(products.length)} محصول در کاتالوگ
                </span>
              </div>
            </div>
            <a href={phoneHref} className="btn btn-primary" dir="ltr">
              <PhoneIcon className="h-4 w-4" />
              {phoneDisplay}
            </a>
          </div>
          <p className="mt-6 max-w-3xl text-[0.92rem] leading-9 text-ink-soft">
            {brand.description}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow mb-3">محصولات</span>
              <h2 className="text-[1.35rem] text-ink sm:text-[1.6rem]">
                محصولات {brand.nameFa} در پیشتاز
              </h2>
            </div>
            <Link href={`/products?brand=${brand.slug}`} className="btn btn-ghost">
              فیلتر در کاتالوگ
              <ArrowLeftIcon className="h-4 w-4" />
            </Link>
          </div>

          {products.length ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product, index) => (
                <Reveal key={product.slug} delay={(index % 4) * 70}>
                  <ProductCard
                    product={product}
                    category={categoryMap.get(product.categorySlug)}
                    brand={brand}
                  />
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="card mt-8 p-8 text-center text-[0.85rem] leading-8 text-ink-soft">
              در حال حاضر محصولی از این برند در کاتالوگ آنلاین ثبت نشده است. برای اطلاع از امکان تأمین
              و شرایط سفارش با کارشناسان پیشتاز تماس بگیرید.
            </p>
          )}
        </div>
      </section>

      {involvedCategories.length ? (
        <section className="border-y border-line bg-mist/50 py-12">
          <div className="shell">
            <h2 className="text-[1.15rem] text-ink">حوزه‌های فعالیت این برند در پیشتاز</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {involvedCategories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/categories/${category.slug}`}
                  className="card flex items-center gap-2 px-4 py-2.5 text-[0.82rem] font-bold text-ink transition-colors hover:border-sky hover:text-brand"
                >
                  {category.title}
                  <ArrowLeftIcon className="h-4 w-4 text-muted" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="py-12">
        <div className="shell">
          <h2 className="text-[1.15rem] text-ink">سایر برندهای پیشتاز</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {otherBrands.map((item) => (
              <Link
                key={item.slug}
                href={`/brands/${item.slug}`}
                className="card flex flex-col items-center gap-1.5 p-4 text-center transition-colors hover:border-sky"
              >
                <span className="brand-mark text-[0.9rem] text-ink">{item.name}</span>
                <span className="text-[0.7rem] text-ink-soft">{item.nameFa}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
