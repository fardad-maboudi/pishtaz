import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import InquiryForm from "@/components/InquiryForm";
import Reveal from "@/components/Reveal";
import {
  ButtonLink,
  Container,
  Img,
  PageHero,
  ProductCard,
  SectionHeading,
} from "@/components/ui";
import {
  getCategories,
  getCategory,
  getCategoryProducts,
  getGroupCounts,
} from "@/lib/data";
import { safeDecode, toFa } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = await getCategory(safeDecode(slug));
  if (!c) return { title: "دسته‌بندی پیدا نشد" };
  return {
    title: c.title,
    description: `${c.summary} ${c.intro.slice(0, 110)}…`,
    alternates: { canonical: `/categories/${c.slug}` },
    openGraph: { images: [c.image] },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const c = await getCategory(safeDecode(slug));
  if (!c) notFound();

  const [prods, counts, all] = await Promise.all([
    getCategoryProducts(c.id, 12),
    getGroupCounts(c.id),
    getCategories(),
  ]);

  const brandMap = new Map<string, string>();
  prods.forEach((p) => p.brandSlug && p.brandName && brandMap.set(p.brandSlug, p.brandName));

  return (
    <>
      <PageHero
        eyebrow="دسته‌بندی محصولات"
        title={c.title}
        text={c.intro}
        image={c.image}
        crumbs={[
          { label: "خانه", href: "/" },
          { label: "محصولات", href: "/products" },
          { label: c.title },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`/products?category=${c.slug}`}>
            مشاهده همه محصولات
            <ArrowLeft className="size-4 transition group-hover:-translate-x-1" />
          </ButtonLink>
          <ButtonLink href="#consult" variant="secondary">
            دریافت مشاوره
          </ButtonLink>
        </div>
      </PageHero>

      {/* product types */}
      <section className="py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="انواع محصولات"
              title={`گروه‌های محصول در ${c.shortTitle}`}
              text="هر گروه را انتخاب کنید تا محصولات موجود در کاتالوگ را ببینید؛ برای گروه‌هایی که هنوز محصول ثبت‌شده ندارند، می‌توانید مستقیم استعلام بگیرید."
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.groups.map((g, i) => {
              const n = counts.get(g.title) ?? 0;
              const href =
                n > 0
                  ? `/products?category=${c.slug}&type=${encodeURIComponent(g.title)}`
                  : `/contact?subject=product&interest=${encodeURIComponent(g.title)}`;
              const wide = i % 7 === 0;
              return (
                <Reveal key={g.title} delay={(i % 4) * 60} className={wide ? "sm:col-span-2" : ""}>
                  <Link
                    href={href}
                    className="img-zoom group relative flex h-full min-h-44 overflow-hidden rounded-2xl border border-line bg-white transition hover:border-brand/50"
                  >
                    <div className={`relative shrink-0 overflow-hidden ${wide ? "w-1/2" : "w-2/5"}`}>
                      <Img src={g.image ?? c.image} alt="" className="absolute inset-0 size-full object-cover" />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <h3 className="font-extrabold leading-7">{g.title}</h3>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-brand">
                        {n > 0 ? `${toFa(n)} محصول` : "استعلام قیمت"}
                        <ArrowLeft className="size-3.5 transition group-hover:-translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* products */}
      {prods.length > 0 && (
        <section className="bg-bg-alt py-20">
          <Container>
            <Reveal>
              <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <SectionHeading eyebrow="محصولات" title={`محصولات ${c.shortTitle}`} />
                <ButtonLink href={`/products?category=${c.slug}`} variant="secondary">
                  مشاهده همه
                  <ArrowLeft className="size-4" />
                </ButtonLink>
              </div>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {prods.map((p, i) => (
                <Reveal key={p.id} delay={(i % 4) * 70}>
                  <ProductCard p={p} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* info */}
      <section className="py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Img
              src={c.secondaryImage}
              alt={`${c.title} - تصویر معرفی`}
              className="aspect-[5/4] w-full rounded-3xl object-cover shadow-[0_30px_60px_-35px_rgba(32,42,53,0.45)]"
            />
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading eyebrow="راهنمای انتخاب" title={c.infoTitle} />
            <ul className="mt-8 space-y-4">
              {c.infoPoints.map((t) => (
                <li key={t} className="flex gap-3 leading-8 text-ink-soft">
                  <CheckCircle2 className="mt-1.5 size-5 shrink-0 text-brand" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* brands */}
      <section className="border-y border-line bg-white py-14">
        <Container className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-xl font-black">برندهای مرتبط</h2>
            <p className="mt-1 text-sm text-ink-soft">برندهای موجود در محصولات ثبت‌شده این دسته</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {brandMap.size === 0 ? (
              <span className="text-sm text-ink-soft">اطلاعات برند محصولات این دسته در حال تکمیل است.</span>
            ) : (
              [...brandMap.entries()].map(([s, n]) => (
                <Link
                  key={s}
                  href={`/brands/${s}`}
                  dir="ltr"
                  className="rounded-xl border border-line px-5 py-2.5 text-sm font-extrabold tracking-wide transition hover:border-brand hover:text-brand"
                >
                  {n}
                </Link>
              ))
            )}
            <Link href="/brands" className="rounded-xl bg-brand-tint px-5 py-2.5 text-sm font-bold text-brand">
              همه برندها
            </Link>
          </div>
        </Container>
      </section>

      {/* consult */}
      <section id="consult" className="scroll-mt-40 py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="مشاوره رایگان"
              title={`برای تجهیز ${c.shortTitle} راهنمایی می‌خواهید؟`}
              text="نیاز، فضا و بودجه خود را بنویسید تا کارشناسان پیشتاز مجموعه مناسب را پیشنهاد دهند."
            />
            <div className="mt-8 flex flex-wrap gap-2">
              {all
                .filter((x) => x.slug !== c.slug)
                .map((x) => (
                  <Link
                    key={x.slug}
                    href={`/categories/${x.slug}`}
                    className="rounded-full border border-line bg-white px-4 py-2 text-sm font-bold hover:border-brand hover:text-brand"
                  >
                    {x.title}
                  </Link>
                ))}
            </div>
          </div>
          <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
            <InquiryForm
              id="category-consult"
              type="consult"
              defaultSubject="consult"
              defaultInterest={c.title}
              source={`/categories/${c.slug}`}
              submitLabel="درخواست مشاوره"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
