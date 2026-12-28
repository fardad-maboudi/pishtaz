import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import InquiryForm from "@/components/InquiryForm";
import ProductCard from "@/components/ProductCard";
import ProductGallery, { type GalleryItem } from "@/components/ProductGallery";
import Reveal from "@/components/Reveal";
import {
  ArrowLeftIcon,
  CheckIcon,
  GearIcon,
  PhoneIcon,
  SparkIcon,
} from "@/components/Icons";
import {
  getBrands,
  getCategories,
  getProduct,
  getRelatedProducts,
} from "@/lib/data";
import { phoneDisplay, phoneHref, toFa } from "@/lib/format";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug).catch(() => undefined);
  if (!product) {
    return { title: "محصول یافت نشد" };
  }
  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      type: "article",
    },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const [categories, brands, related] = await Promise.all([
    getCategories(),
    getBrands(),
    getRelatedProducts(product, 4),
  ]);

  const category = categories.find((item) => item.slug === product.categorySlug);
  const brand = brands.find((item) => item.slug === product.brandSlug);
  const relatedCategories = categories.filter((item) => item.slug !== product.categorySlug);

  const gallery: GalleryItem[] = [
    {
      type: "visual",
      categorySlug: product.categorySlug,
      brandName: brand?.name,
      alt: product.name,
    },
    ...(category?.image
      ? [
          {
            type: "image" as const,
            src: category.image,
            alt: `${category.title} — نمای کاربردی`,
          },
        ]
      : []),
    {
      type: "image",
      src: "/images/editorial.jpg",
      alt: "نمای نزدیک متریال و ابزار حرفه‌ای",
    },
  ];

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    category: category?.title,
    brand: brand ? { "@type": "Brand", name: brand.name } : undefined,
  };

  return (
    <>
      <section className="border-b border-line bg-card">
        <div className="shell py-8 lg:py-10">
          <Breadcrumbs
            items={[
              { label: "محصولات", href: "/products" },
              ...(category
                ? [{ label: category.title, href: `/categories/${category.slug}` }]
                : []),
              { label: product.name },
            ]}
          />
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <ProductGallery items={gallery} brandName={brand?.name} />
          </Reveal>

          <Reveal className="lg:col-span-5" delay={80}>
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-2">
                {category ? (
                  <Link
                    href={`/categories/${category.slug}`}
                    className="rounded-full bg-brand-50 px-3 py-1 text-[0.72rem] font-bold text-brand-700"
                  >
                    {category.title}
                  </Link>
                ) : null}
                <span className="rounded-full border border-line px-3 py-1 text-[0.72rem] text-ink-soft">
                  استعلام قیمت
                </span>
              </div>

              <h1 className="text-[1.5rem] leading-[1.5] text-ink sm:text-[1.85rem]">{product.name}</h1>

              <p className="text-[0.92rem] leading-8 text-ink-soft">{product.shortDescription}</p>

              {brand ? (
                <div className="flex items-center justify-between gap-3 border-y border-line py-3">
                  <span className="text-[0.8rem] text-ink-soft">برند</span>
                  <Link
                    href={`/brands/${brand.slug}`}
                    className="flex items-center gap-2 text-[0.85rem] font-extrabold text-ink transition-colors hover:text-brand"
                  >
                    {brand.nameFa}
                    <span className="brand-mark text-[0.68rem] text-muted">{brand.name}</span>
                  </Link>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center gap-3">
                <a href="#inquiry" className="btn btn-primary flex-1 sm:flex-none">
                  <SparkIcon className="h-4 w-4" />
                  استعلام قیمت و دریافت مشاوره
                </a>
                <a href={phoneHref} className="btn btn-ghost" dir="ltr">
                  <PhoneIcon className="h-4 w-4 text-brand" />
                  {phoneDisplay}
                </a>
              </div>

              {product.groups.length ? (
                <div className="flex flex-col gap-2.5">
                  <span className="text-[0.78rem] font-bold text-ink-soft">گروه‌های محصولی</span>
                  <div className="flex flex-wrap gap-2">
                    {product.groups.map((group) => (
                      <Link
                        key={group}
                        href={`/products?category=${product.categorySlug}&group=${encodeURIComponent(group)}`}
                        className="rounded-full border border-line bg-card px-3 py-1.5 text-[0.72rem] text-ink-soft transition-colors hover:border-sky hover:text-brand"
                      >
                        {group}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}

              {product.specs.length ? (
                <div className="card overflow-hidden">
                  <h2 className="flex items-center gap-2 border-b border-line p-4 text-[0.9rem] font-extrabold text-ink">
                    <GearIcon className="h-4.5 w-4.5 text-brand" />
                    مشخصات محصول
                  </h2>
                  <dl className="divide-y divide-line">
                    {product.specs.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between gap-3 px-4 py-2.5 text-[0.82rem]"
                      >
                        <dt className="text-ink-soft">{item.label}</dt>
                        <dd className="font-bold text-ink">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-mist/50 py-12 lg:py-16">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="text-[1.3rem] text-ink sm:text-[1.5rem]">معرفی محصول</h2>
            <p className="mt-4 text-[0.92rem] leading-9 text-ink-soft">{product.description}</p>

            {product.features.length ? (
              <div className="mt-8">
                <h3 className="text-[1.05rem] font-extrabold text-ink">ویژگی‌ها و مزایا</h3>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-[0.85rem] leading-7 text-ink-soft"
                    >
                      <CheckIcon className="mt-1.5 h-4 w-4 shrink-0 text-brand" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {product.applications.length ? (
              <div className="mt-8">
                <h3 className="text-[1.05rem] font-extrabold text-ink">کاربردها</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {product.applications.map((application) => (
                    <span
                      key={application}
                      className="rounded-full border border-line bg-card px-3 py-1.5 text-[0.75rem] text-ink-soft"
                    >
                      {application}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            <p className="mt-8 rounded-2xl border border-dashed border-line bg-card p-4 text-[0.78rem] leading-7 text-ink-soft">
              اطلاعات فنی تکمیلی، شرایط گارانتی و قیمت این محصول به‌صورت استعلامی ارائه می‌شود. برای
              دریافت جزئیات دقیق، فرم استعلام را تکمیل کنید یا با کارشناسان فروش تماس بگیرید.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={80}>
            <div id="inquiry" className="scroll-mt-28">
              <InquiryForm
                source={`product:${product.slug}`}
                productInterest={product.name}
                subject="استعلام قیمت محصول"
                title="استعلام قیمت و دریافت مشاوره"
                description="برای دریافت قیمت، شرایط تأمین و اطلاعات فنی تکمیلی این محصول، فرم زیر را تکمیل کنید."
                compact
              />
            </div>
          </Reveal>
        </div>
      </section>

      {related.length ? (
        <section className="py-12 lg:py-16">
          <div className="shell">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="eyebrow mb-3">پیشنهاد مرتبط</span>
                <h2 className="text-[1.35rem] text-ink sm:text-[1.6rem]">
                  محصولات مرتبط در {category?.title}
                </h2>
              </div>
              <Link
                href={`/products?category=${product.categorySlug}`}
                className="btn btn-ghost"
              >
                مشاهده همه
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {related.map((item, index) => (
                <Reveal key={item.slug} delay={index * 70}>
                  <ProductCard
                    product={item}
                    category={categories.find((entry) => entry.slug === item.categorySlug)}
                    brand={item.brandSlug ? brands.find((entry) => entry.slug === item.brandSlug) : undefined}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-t border-line bg-card py-12">
        <div className="shell">
          <h2 className="text-[1.15rem] text-ink">دسته‌بندی‌های دیگر پیشتاز</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {relatedCategories.map((item) => (
              <Link
                key={item.slug}
                href={`/categories/${item.slug}`}
                className="card group flex flex-col gap-2 p-5 transition-colors hover:border-sky"
              >
                <h3 className="text-[0.95rem] font-extrabold text-ink group-hover:text-brand">
                  {item.title}
                </h3>
                <p className="text-[0.8rem] leading-7 text-ink-soft">{item.description}</p>
                <span className="link-arrow mt-1 text-[0.78rem]">
                  مشاهده
                  <ArrowLeftIcon className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-[0.78rem] text-muted">
            کد محصول در سامانه: {toFa(product.id)} — بیش از {toFa(related.length)} محصول مرتبط در این
            حوزه.
          </p>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
    </>
  );
}
