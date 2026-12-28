import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import InquiryForm from "@/components/InquiryForm";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { ArrowLeftIcon, CheckIcon, PhoneIcon, WrenchIcon } from "@/components/Icons";
import { getBrands, getCategories, getCategory, getProductsByCategory } from "@/lib/data";
import { phoneDisplay, phoneHref, toFa } from "@/lib/format";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

const guidance: Record<string, { title: string; points: string[]; note: string }> = {
  "workshop-equipment": {
    title: "آنچه در تجهیز تعمیرگاه باید در نظر بگیرید",
    points: [
      "تخمین واقعی حجم کار روزانه و تعداد ایستگاه‌های هم‌زمان",
      "زیرساخت برق مجموعه (تک فاز یا سه فاز) پیش از انتخاب تجهیزات",
      "ارتفاع سقف، کف‌سازی و فاصله ایمن بین ایستگاه‌ها",
      "اولویت خرید: زیرساخت، سپس تجهیزات اصلی و در نهایت تجهیزات مکمل",
      "دسترسی به قطعات یدکی و خدمات نگهداری دوره‌ای",
    ],
    note: "مشاوره پیش از خرید در تعمیرگاه‌ها معمولاً بیش از یک مورد انتخاب را اصلاح می‌کند؛ از ظرفیت جک تا توان کمپرسور.",
  },
  "cleaning-carwash": {
    title: "آنچه در انتخاب ماشین‌آلات شستشو باید در نظر بگیرید",
    points: [
      "تفکیک فشار و دبی؛ فشار بالاتر همیشه به معنی کیفیت بهتر نیست",
      "سازگاری پمپ با فاز برق مجموعه و نوع کوپلاژ",
      "قابلیت جمع‌آوری آب و خاک در جاروبرقی صنعتی",
      "ظرفیت مخزن کفپاش و توان مکش موکت و مبل‌شوی",
      "برنامه نگهداری پیشگیرانه برای کاهش توقف خط شستشو",
    ],
    note: "برای کارواش‌های با حجم کار بالا، ترکیب پمپ ۱۱۰ بار با تجهیزات مکمل، تعادل بهتری میان سرعت و مصرف ایجاد می‌کند.",
  },
  pdr: {
    title: "آنچه در انتخاب ابزار صافکاری باید در نظر بگیرید",
    points: [
      "تنوع قطعات ست قری‌کش بر اساس خودروهای رایج مجموعه شما",
      "کیفیت فولاد و انعطاف میله و چوبک",
      "دقت کنترل حرارت در دستگاه‌های صافکاری",
      "سازماندهی ابزار با میز تخصصی PDR",
      "آموزش و تمرین به‌عنوان مکمل ضروری ابزار",
    ],
    note: "ابزار دقیق بدون مهارت کافی نتیجه مطلوب نمی‌دهد؛ مسیر حرفه‌ای از ترکیب ابزار درست و تمرین مستمر ساخته می‌شود.",
  },
  detailing: {
    title: "آنچه در تأمین متریال دیتیلینگ باید در نظر بگیرید",
    points: [
      "هماهنگی پولیش، پد و دستگاه در هر مرحله از پرداخت",
      "تفکیک مراحل زبر، نرم و نهایی در فرآیند احیا",
      "آماده‌سازی سطح پیش از اجرای پوشش سرامیک",
      "شرایط محیطی اجرا: دما، رطوبت و گرد و غبار",
      "تجهیزات تشخیص مانند چراغ UV برای ارزیابی دقیق",
    ],
    note: "کیفیت نهایی دیتیلینگ، حاصل ترتیب درست مراحل است؛ نه فقط کیفیت یک محصول منفرد.",
  },
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategory(slug).catch(() => undefined);
  if (!category) return { title: "دسته‌بندی یافت نشد" };
  return {
    title: category.title,
    description: category.description,
    alternates: { canonical: `/categories/${category.slug}` },
  };
}

export default async function CategoryPage({ params }: { params: Params }) {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) notFound();

  const [products, categories, brands] = await Promise.all([
    getProductsByCategory(category.slug, 100),
    getCategories(),
    getBrands(),
  ]);

  const categoryMap = new Map(categories.map((item) => [item.slug, item]));
  const brandMap = new Map(brands.map((item) => [item.slug, item]));

  const groupCounts = new Map<string, number>();
  products.forEach((product) => {
    product.groups.forEach((group) => {
      groupCounts.set(group, (groupCounts.get(group) ?? 0) + 1);
    });
  });
  const groups = category.groups.map((group) => ({
    name: group,
    count: groupCounts.get(group) ?? 0,
  }));

  const categoryBrands = brands.filter((brand) =>
    products.some((product) => product.brandSlug === brand.slug),
  );

  const advice = guidance[category.slug] ?? {
    title: "راهنمای انتخاب تجهیزات",
    points: category.groups.map((group) => `بررسی نیاز واقعی در گروه «${group}»`),
    note: "برای انتخاب دقیق‌تر، با کارشناسان پیشتاز مشورت کنید.",
  };

  return (
    <>
      <section className="border-b border-line bg-card">
        <div className="shell grid items-center gap-10 py-10 lg:grid-cols-12 lg:py-16">
          <Reveal className="lg:col-span-6">
            <Breadcrumbs items={[{ label: "محصولات", href: "/products" }, { label: category.title }]} />
            <span className="eyebrow mt-5 mb-3">حوزه تخصصی</span>
            <h1 className="text-[1.7rem] leading-[1.5] text-ink sm:text-[2.15rem]">{category.title}</h1>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-9 text-ink-soft">{category.intro}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href={`/products?category=${category.slug}`} className="btn btn-primary">
                مشاهده {toFa(products.length)} محصول این حوزه
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
              <a href={phoneHref} className="btn btn-ghost" dir="ltr">
                <PhoneIcon className="h-4 w-4 text-brand" />
                {phoneDisplay}
              </a>
            </div>
            <dl className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-5">
              <div>
                <dt className="text-[0.72rem] text-ink-soft">محصول فعال</dt>
                <dd className="text-[1.2rem] font-extrabold text-ink numeral">{toFa(products.length)}</dd>
              </div>
              <div>
                <dt className="text-[0.72rem] text-ink-soft">گروه محصولی</dt>
                <dd className="text-[1.2rem] font-extrabold text-ink numeral">{toFa(groups.length)}</dd>
              </div>
              <div>
                <dt className="text-[0.72rem] text-ink-soft">برند</dt>
                <dd className="text-[1.2rem] font-extrabold text-ink numeral">
                  {toFa(categoryBrands.length)}
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={100} blur>
            <div className="media relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-line shadow-soft">
              <Image
                src={category.image ?? "/images/cat-workshop.jpg"}
                alt={category.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="shell">
          <SectionHeading
            eyebrow="گروه‌های محصولی"
            title="ساختار دسته‌بندی"
            description="هر گروه، مجموعه‌ای از تجهیزات با کاربرد مشابه را پوشش می‌دهد. با انتخاب گروه، فهرست محصولات همان گروه نمایش داده می‌شود."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {groups.map((group, index) => (
              <Reveal key={group.name} delay={(index % 3) * 70}>
                <Link
                  href={`/products?category=${category.slug}&group=${encodeURIComponent(group.name)}`}
                  className="card group flex h-full items-center justify-between gap-3 p-4 transition-colors hover:border-sky"
                >
                  <span className="flex flex-col gap-1">
                    <span className="text-[0.88rem] font-bold text-ink group-hover:text-brand">
                      {group.name}
                    </span>
                    <span className="text-[0.7rem] text-ink-soft">
                      {toFa(group.count)} محصول در این گروه
                    </span>
                  </span>
                  <ArrowLeftIcon className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-brand" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-mist/50 py-12 lg:py-16">
        <div className="shell">
          <SectionHeading
            eyebrow="محصولات"
            title={`فهرست ${category.title}`}
            action={
              <Link href={`/products?category=${category.slug}`} className="btn btn-ghost">
                فیلتر پیشرفته در کاتالوگ
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
            }
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.slice(0, 12).map((product, index) => (
              <Reveal key={product.slug} delay={(index % 4) * 70}>
                <ProductCard
                  product={product}
                  category={categoryMap.get(product.categorySlug)}
                  brand={product.brandSlug ? brandMap.get(product.brandSlug) : undefined}
                />
              </Reveal>
            ))}
          </div>
          {products.length > 12 ? (
            <div className="mt-8 flex justify-center">
              <Link href={`/products?category=${category.slug}`} className="btn btn-primary">
                نمایش همه {toFa(products.length)} محصول
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
            </div>
          ) : null}
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <SectionHeading eyebrow="راهنمای انتخاب" title={advice.title} />
            <ul className="mt-6 flex flex-col gap-3">
              {advice.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-[0.88rem] leading-8 text-ink-soft">
                  <CheckIcon className="mt-2 h-4 w-4 shrink-0 text-brand" />
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-start gap-2.5 rounded-2xl border border-dashed border-line bg-card p-4 text-[0.82rem] leading-8 text-ink-soft">
              <WrenchIcon className="mt-1.5 h-4 w-4 shrink-0 text-brand" />
              {advice.note}
            </p>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={100}>
            <InquiryForm
              source={`category:${category.slug}`}
              subject={`مشاوره ${category.title}`}
              productInterest={category.title}
              title={`مشاوره تجهیز ${category.title}`}
              description="برای دریافت لیست تجهیزات پیشنهادی متناسب با فعالیت و بودجه مجموعه شما، فرم زیر را تکمیل کنید."
            />
          </Reveal>
        </div>
      </section>

      {categoryBrands.length ? (
        <section className="border-t border-line bg-card py-12 lg:py-16">
          <div className="shell">
            <SectionHeading
              eyebrow="برندهای مرتبط"
              title="برندهای این حوزه در سبد تأمین پیشتاز"
              action={
                <Link href="/brands" className="link-arrow text-[0.85rem]">
                  فهرست برندها
                  <ArrowLeftIcon className="h-4 w-4" />
                </Link>
              }
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {categoryBrands.map((brand) => (
                <Link
                  key={brand.slug}
                  href={`/brands/${brand.slug}`}
                  className="card flex flex-col gap-2 p-5 transition-colors hover:border-sky"
                >
                  <span className="brand-mark text-[1.05rem] text-ink">{brand.name}</span>
                  <span className="text-[0.78rem] text-ink-soft">{brand.field}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
