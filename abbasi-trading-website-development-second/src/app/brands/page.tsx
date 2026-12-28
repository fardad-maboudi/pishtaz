import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { ArrowLeftIcon, ShieldIcon } from "@/components/Icons";
import { getBrands, getProducts } from "@/lib/data";
import { toFa } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "برندها و سازندگان",
  description:
    "برندهای ایرانی و بین‌المللی موجود در سبد تأمین بازرگانی پیشتاز؛ از تجهیزات تعمیرگاهی و ماشین‌آلات شستشو تا شیمی حرفه‌ای دیتیلینگ.",
  alternates: { canonical: "/brands" },
};

export default async function BrandsPage() {
  const [brands, result] = await Promise.all([getBrands(), getProducts({ perPage: 1000 })]);

  const counts = new Map<string, number>();
  result.items.forEach((product) => {
    if (product.brandSlug) counts.set(product.brandSlug, (counts.get(product.brandSlug) ?? 0) + 1);
  });

  const featured = brands.filter((brand) => brand.featured);
  const others = brands.filter((brand) => !brand.featured);

  return (
    <>
      <section className="relative border-b border-line bg-card">
        <div className="grid-lines pointer-events-none absolute inset-0 h-48 opacity-30" aria-hidden="true" />
        <div className="shell relative py-10 lg:py-14">
          <Breadcrumbs items={[{ label: "برندها" }]} />
          <h1 className="mt-4 text-[1.7rem] leading-[1.5] text-ink sm:text-[2.15rem]">
            برندها و سازندگان
          </h1>
          <p className="mt-4 max-w-2xl text-[0.95rem] leading-9 text-ink-soft">
            بازرگانی پیشتاز محصولات خود را از برندهای فعال در حوزه تجهیزات خودرو، ماشین‌آلات شستشو و
            شیمی دیتیلینگ تأمین می‌کند. در این صفحه، برندهای موجود در سبد تأمین پیشتاز و محصولات
            هر برند را می‌بینید.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-2 rounded-full border border-line bg-canvas px-3.5 py-2 text-[0.78rem] text-ink-soft">
              <ShieldIcon className="h-4 w-4 text-brand" />
              <span className="numeral font-bold text-ink">{toFa(brands.length)}</span> برند در سبد تأمین
            </span>
            <Link href="/products" className="btn btn-ghost !py-2.5 !text-[0.82rem]">
              مشاهده کاتالوگ محصولات
              <ArrowLeftIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="shell">
          <SectionHeading
            eyebrow="برندهای اصلی"
            title="برندهای شاخص سبد تأمین"
            description="این برندها در تأمین تجهیزات و محصولات عرضه‌شده توسط بازرگانی پیشتاز حضور دارند."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((brand, index) => (
              <Reveal key={brand.slug} delay={(index % 4) * 70}>
                <Link
                  href={`/brands/${brand.slug}`}
                  className="card group flex h-full flex-col gap-4 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky hover:shadow-lift"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="brand-mark text-[1.25rem] text-ink group-hover:text-brand">
                      {brand.name}
                    </span>
                    <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[0.68rem] font-bold text-brand-700">
                      {toFa(counts.get(brand.slug) ?? 0)} محصول
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[0.85rem] font-bold text-ink">{brand.nameFa}</span>
                    <span className="text-[0.75rem] text-ink-soft">{brand.field}</span>
                    {brand.origin ? (
                      <span className="text-[0.7rem] text-muted">کشور: {brand.origin}</span>
                    ) : null}
                  </div>
                  <p className="line-clamp-3 text-[0.78rem] leading-7 text-ink-soft">
                    {brand.description}
                  </p>
                  <span className="link-arrow mt-auto text-[0.8rem]">
                    محصولات این برند
                    <ArrowLeftIcon className="h-4 w-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {others.length ? (
        <section className="border-t border-line bg-mist/50 py-12 lg:py-16">
          <div className="shell">
            <SectionHeading
              eyebrow="سایر برندها"
              title="برندهای تخصصی تکمیلی"
              description="برندهایی که در گروه‌های محصولی خاص، در کنار برندهای اصلی عرضه می‌شوند."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((brand) => (
                <Link
                  key={brand.slug}
                  href={`/brands/${brand.slug}`}
                  className="card flex items-center justify-between gap-3 p-4 transition-colors hover:border-sky"
                >
                  <span className="flex flex-col gap-0.5">
                    <span className="brand-mark text-[0.95rem] text-ink">{brand.name}</span>
                    <span className="text-[0.72rem] text-ink-soft">{brand.field}</span>
                  </span>
                  <span className="text-[0.72rem] text-muted numeral">
                    {toFa(counts.get(brand.slug) ?? 0)} محصول
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="py-12">
        <div className="shell">
          <p className="rounded-2xl border border-dashed border-line bg-card p-5 text-[0.8rem] leading-8 text-ink-soft">
            توجه: حضور یک برند در این فهرست به معنای نمایندگی رسمی یا نمایندگی انحصاری نیست. برای
            اطلاع از شرایط تأمین هر برند و محصولات موجود، با کارشناسان بازرگانی پیشتاز در ارتباط
            باشید.
          </p>
        </div>
      </section>
    </>
  );
}
