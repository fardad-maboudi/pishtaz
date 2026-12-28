import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandWord } from "@/components/BrandTile";
import Reveal from "@/components/Reveal";
import { Container, CtaBand, PageHero } from "@/components/ui";
import { getBrandProductCounts, getBrands } from "@/lib/data";
import { toFa } from "@/lib/utils";

export const metadata: Metadata = {
  title: "برندها و تولیدکنندگان",
  description:
    "برندهای حاضر در مجموعه بازرگانی پیشتاز؛ Koch-Chemie، Mafra، Sonax، Comet، Annovi، Palinal، AEG و Motogen و دسترسی به محصولات هر برند.",
  alternates: { canonical: "/brands" },
};

export default async function BrandsPage() {
  const [brands, counts] = await Promise.all([getBrands(), getBrandProductCounts()]);
  const main = brands.filter((b) => b.featured);
  const others = brands.filter((b) => !b.featured);

  return (
    <>
      <PageHero
        eyebrow="برندها و تولیدکنندگان"
        title="برندهایی که در مسیر تأمین تجهیزات همراه ما هستند"
        text="مجموعه پیشتاز محصولات برندهای ایرانی و بین‌المللی را تأمین می‌کند. از اینجا می‌توانید از هر برند به محصولات مرتبط در کاتالوگ بروید."
        crumbs={[{ label: "خانه", href: "/" }, { label: "برندها" }]}
      />
      <Container className="py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {main.map((b, i) => {
            const n = counts.get(b.id) ?? 0;
            return (
              <Reveal key={b.slug} delay={(i % 4) * 80}>
                <Link
                  href={`/brands/${b.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_24px_40px_-26px_rgba(40,104,215,0.4)]"
                >
                  <div className="grid h-24 place-items-center rounded-xl border border-line/70 bg-bg">
                    <BrandWord slug={b.slug} name={b.name} />
                  </div>
                  <div className="mt-5 flex items-center justify-between">
                    <h2 className="text-lg font-extrabold">{b.nameFa}</h2>
                    <span className="rounded-full bg-brand-tint px-3 py-0.5 text-xs font-bold text-brand">
                      {b.focus}
                    </span>
                  </div>
                  <p className="mb-5 mt-2 flex-1 text-sm leading-7 text-ink-soft">{b.intro}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-brand">
                    {n > 0 ? `${toFa(n)} محصول در کاتالوگ` : "استعلام محصولات"}
                    <ArrowLeft className="size-4 transition group-hover:-translate-x-1.5" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-20">
            <h2 className="mb-2 text-2xl font-black">سایر برندهای موجود در کاتالوگ</h2>
            <p className="mb-6 text-ink-soft">برندهای دیگری که محصولات آن‌ها در فهرست محصولات پیشتاز ثبت شده است.</p>
            <div className="flex flex-wrap gap-3">
              {others.map((b) => (
                <Link
                  key={b.slug}
                  href={`/brands/${b.slug}`}
                  className="rounded-xl border border-line bg-white px-5 py-3 text-sm transition hover:border-brand hover:text-brand"
                >
                  <span dir="ltr" className="font-extrabold">{b.name}</span>
                  <span className="ms-2 text-ink-soft">{b.nameFa}</span>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
        <p className="mt-10 text-xs leading-6 text-ink-soft">
          نام برندها برای معرفی محصولات و تأمین‌کنندگان ذکر شده است و به معنای ادعای نمایندگی رسمی یا
          انحصاری نیست. نشان‌های رسمی برندها پس از دریافت مجوز استفاده جایگزین نمایش متنی خواهد شد.
        </p>
      </Container>
      <CtaBand />
    </>
  );
}
