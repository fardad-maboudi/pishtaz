import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Info, Phone } from "lucide-react";
import InquiryForm from "@/components/InquiryForm";
import ProductGallery from "@/components/ProductGallery";
import {
  Breadcrumbs,
  ButtonLink,
  Container,
  ProductCard,
  SectionHeading,
} from "@/components/ui";
import { getCategories, getProduct, getRelatedProducts } from "@/lib/data";
import { SITE } from "@/lib/site";
import { safeDecode } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(safeDecode(slug));
  if (!p) return { title: "محصول پیدا نشد" };
  return {
    title: p.name,
    description: `${p.summary} استعلام قیمت و دریافت مشاوره از بازرگانی پیشتاز.`,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { images: [p.images[0]], title: p.name },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = await getProduct(safeDecode(slug));
  if (!p) notFound();

  const [related, cats] = await Promise.all([getRelatedProducts(p, 4), getCategories()]);
  const otherCats = cats.filter((c) => c.slug !== p.categorySlug);

  const specRows = [
    ...(p.brandName ? [{ label: "برند", value: p.brandName }] : []),
    { label: "دسته‌بندی", value: p.categoryTitle },
    { label: "نوع محصول", value: p.groupTitle },
    ...p.specs,
  ];

  const ld = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.summary,
    image: p.images.map((i) => `${SITE.url}${i}`),
    category: p.categoryTitle,
    ...(p.brandName ? { brand: { "@type": "Brand", name: p.brandName } } : {}),
    ...(p.price
      ? { offers: { "@type": "Offer", priceCurrency: "IRR", price: p.price * 10 } }
      : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="border-b border-line bg-white">
        <Container className="py-6">
          <Breadcrumbs
            items={[
              { label: "خانه", href: "/" },
              { label: "محصولات", href: "/products" },
              { label: p.categoryTitle, href: `/categories/${p.categorySlug}` },
              { label: p.name },
            ]}
          />
        </Container>
      </section>

      <Container className="grid gap-12 py-12 lg:grid-cols-2">
        <div className="lg:sticky lg:top-40 lg:self-start">
          <ProductGallery images={p.images} name={p.name} />
          <p className="mt-3 flex items-start gap-2 text-xs leading-6 text-ink-soft">
            <Info className="mt-0.5 size-4 shrink-0 text-accent" />
            تصویر نمایش‌داده‌شده جنبه معرفی و نمونه دارد؛ تصویر اختصاصی محصول در صورت نیاز
            هنگام استعلام ارسال می‌شود.
          </p>
        </div>

        <div>
          <Link
            href={`/categories/${p.categorySlug}`}
            className="inline-flex rounded-full bg-brand-tint px-3.5 py-1 text-xs font-bold text-brand"
          >
            {p.categoryTitle}
          </Link>
          <h1 className="mt-4 text-[28px] font-black leading-[1.65] sm:text-[34px]">{p.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-ink-soft">
            {p.brandName && (
              <span>
                برند:{" "}
                <Link href={`/brands/${p.brandSlug}`} className="font-bold text-ink hover:text-brand">
                  {p.brandName}
                </Link>
              </span>
            )}
            <span>نوع محصول: <b className="text-ink">{p.groupTitle}</b></span>
          </div>

          <p className="mt-6 text-[17px] leading-9 text-ink-soft">{p.summary}</p>

          <div className="mt-6 rounded-2xl border border-line bg-white p-5">
            <p className="text-sm text-ink-soft">قیمت</p>
            <p className="mt-1 text-2xl font-black">استعلام قیمت</p>
            <p className="mt-1 text-[13px] leading-7 text-ink-soft">
              قیمت و موجودی این محصول از طریق کارشناسان فروش اعلام می‌شود.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <ButtonLink href="#inquiry">استعلام قیمت و دریافت مشاوره</ButtonLink>
              <ButtonLink href={`tel:${SITE.phone}`} variant="secondary">
                <Phone className="size-4" />
                <span dir="ltr">{SITE.phoneDisplay}</span>
              </ButtonLink>
            </div>
          </div>

          <section className="mt-10">
            <h2 className="mb-3 text-xl font-extrabold">معرفی محصول</h2>
            <p className="leading-9 text-ink-soft">{p.description}</p>
          </section>

          <section className="mt-10">
            <h2 className="mb-4 text-xl font-extrabold">مشخصات</h2>
            <dl className="overflow-hidden rounded-2xl border border-line bg-white">
              {specRows.map((r, i) => (
                <div
                  key={r.label}
                  className={`grid grid-cols-[130px_1fr] gap-4 px-5 py-3.5 text-sm ${
                    i % 2 === 0 ? "bg-white" : "bg-bg"
                  }`}
                >
                  <dt className="text-ink-soft">{r.label}</dt>
                  <dd className="font-bold">{r.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs leading-6 text-ink-soft">
              مشخصات فنی تکمیلی (توان، ابعاد، ظرفیت و …) در صورت درخواست از طرف کارشناسان
              ارائه می‌شود.
            </p>
          </section>

          {p.features.length > 0 && (
            <section className="mt-10">
              <h2 className="mb-4 text-xl font-extrabold">ویژگی‌ها و کاربردها</h2>
              <ul className="prose-fa">
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </Container>

      <section id="inquiry" className="scroll-mt-40 border-y border-line bg-white py-16">
        <Container className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="استعلام قیمت"
              title="درخواست قیمت و مشاوره برای این محصول"
              text="نام و شماره تماس خود را ثبت کنید؛ کارشناسان فروش پیشتاز قیمت، موجودی و جزئیات فنی را اعلام می‌کنند."
            />
            <a
              href={`tel:${SITE.phone}`}
              className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-line bg-bg px-5 py-3 font-bold transition hover:border-brand"
            >
              <Phone className="size-5 text-brand" />
              <span dir="ltr">{SITE.phoneDisplay}</span>
            </a>
          </div>
          <div className="rounded-3xl border border-line bg-bg p-6 sm:p-8">
            <InquiryForm
              id="product-inquiry"
              type="product"
              defaultSubject="product"
              defaultInterest={p.name}
              source={`/products/${p.slug}`}
              submitLabel="ثبت درخواست استعلام"
            />
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="py-20">
          <Container>
            <div className="mb-10 flex items-end justify-between">
              <h2 className="text-3xl font-black">محصولات مرتبط</h2>
              <Link
                href={`/products?category=${p.categorySlug}`}
                className="inline-flex items-center gap-2 text-sm font-bold text-brand"
              >
                همه محصولات این دسته <ArrowLeft className="size-4" />
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <ProductCard key={r.id} p={r} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="pb-4">
        <Container>
          <h2 className="mb-5 text-lg font-extrabold">سایر دسته‌بندی‌ها</h2>
          <div className="flex flex-wrap gap-3">
            {otherCats.map((c) => (
              <Link
                key={c.slug}
                href={`/categories/${c.slug}`}
                className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-bold transition hover:border-brand hover:text-brand"
              >
                {c.title}
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
