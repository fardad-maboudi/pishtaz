import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import InquiryForm from "@/components/InquiryForm";
import {
  ArrowLeftIcon,
  ChartIcon,
  CheckIcon,
  GearIcon,
  GraduationIcon,
  PhoneIcon,
  SearchIcon,
  ShieldIcon,
  SupportIcon,
  TruckIcon,
  WrenchIcon,
} from "@/components/Icons";
import {
  getArticles,
  getBrands,
  getCatalogStats,
  getCategories,
  getFeaturedProducts,
} from "@/lib/data";
import { faDate, phoneDisplay, phoneHref, readingTime, toFa } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "بازرگانی پیشتاز | تجهیزات حرفه‌ای، استانداردی فراتر از انتظار",
  description:
    "تأمین تخصصی تجهیزات تعمیرگاهی، ماشین‌آلات نظافت صنعتی و محصولات حرفه‌ای دیتیلینگ خودرو با بیش از دو دهه تجربه؛ همراه با مشاوره، نصب، راه‌اندازی و پشتیبانی.",
  alternates: { canonical: "/" },
};

const advantages = [
  {
    icon: ChartIcon,
    title: "بیش از دو دهه تجربه",
    text: "فعالیت مستمر در زمینه تأمین تجهیزات تخصصی خودرو و صنعت و شناخت دقیق نیاز بازار.",
  },
  {
    icon: SupportIcon,
    title: "مشاوره تخصصی",
    text: "انتخاب تجهیزات متناسب با نوع فعالیت، حجم کار و بودجه مشتریان؛ پیش از ثبت سفارش.",
  },
  {
    icon: WrenchIcon,
    title: "نصب و راه‌اندازی",
    text: "نصب و راه‌اندازی تجهیزات توسط تکنسین‌های متخصص و آموزش‌دیده.",
  },
  {
    icon: GearIcon,
    title: "قطعات یدکی اصل",
    text: "تأمین قطعات یدکی و ارائه خدمات تعمیر و نگهداری تجهیزات.",
  },
  {
    icon: ShieldIcon,
    title: "پشتیبانی پس از فروش",
    text: "همراهی مشتریان پس از خرید و پاسخگویی فنی در طول دوره استفاده از تجهیزات.",
  },
];

const services = [
  {
    title: "مشاوره تخصصی پیش از خرید",
    text: "بررسی نوع فعالیت، حجم کار و زیرساخت مجموعه برای انتخاب تجهیزات درست.",
  },
  {
    title: "نصب و راه‌اندازی تجهیزات",
    text: "نصب، تنظیم و تحویل تجهیزات آماده به کار توسط تکنسین متخصص.",
  },
  {
    title: "تأمین قطعات یدکی",
    text: "دسترسی به قطعات یدکی تجهیزات عرضه‌شده برای تداوم کار مجموعه شما.",
  },
  {
    title: "سرویس و نگهداری دوره‌ای",
    text: "برنامه نگهداری پیشگیرانه برای کاهش توقف ناخواسته خط کار.",
  },
  {
    title: "پشتیبانی پس از فروش",
    text: "پیگیری فنی و پاسخگویی به پرسش‌های کاربردی در دوره استفاده از تجهیزات.",
  },
];

const academyModules = [
  "شناخت ساختار رنگ خودرو",
  "متریال‌شناسی پولیش، پد و پوشش‌های محافظ",
  "آموزش کار با دستگاه‌های پولیش",
  "پولیش و احیای چندمرحله‌ای رنگ",
  "صفرشویی موتور و کابین",
  "اجرای پوشش نانو سرامیک",
  "ترمیم و شفاف‌سازی چراغ خودرو",
];

const statItems = [
  { value: "۲۰+", suffix: "سال", label: "تجربه در تأمین تجهیزات تخصصی خودرو و صنعت" },
  { value: "۴", suffix: "دسته", label: "دسته‌بندی اصلی محصولات تخصصی" },
  { value: null, suffix: "برند", label: "برند معتبر ایرانی و بین‌المللی در سبد تأمین" },
  { value: null, suffix: "", label: "خدمات نصب، راه‌اندازی و پشتیبانی فنی تجهیزات" },
];

export default async function HomePage() {
  const [categories, featured, brands, stats, articlesResult] = await Promise.all([
    getCategories(),
    getFeaturedProducts(8),
    getBrands(),
    getCatalogStats(),
    getArticles({ perPage: 4 }),
  ]);

  const categoryMap = new Map(categories.map((category) => [category.slug, category]));
  const brandMap = new Map(brands.map((brand) => [brand.slug, brand]));
  const featuredBrands = brands.filter((brand) => brand.featured);
  const articles = articlesResult.items.slice(0, 3);
  const marqueeBrands = [...featuredBrands, ...featuredBrands];

  const updatedStats = statItems.map((item, index) =>
    index === 2 ? { ...item, value: toFa(stats.brands) } : item,
  );

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden border-b border-line bg-card">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-24 left-[-10%] h-72 w-72 rounded-full bg-sky/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="shell relative grid items-center gap-y-8 py-12 pb-16 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-0 lg:py-20">
          <Reveal className="lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:self-end">
            <span className="eyebrow mb-4">بازرگانی عباسی — پیشتاز</span>
            <h1 className="text-[1.65rem] leading-[1.55] font-extrabold text-ink sm:text-[2.4rem] lg:text-[2.7rem]">
              تجهیزات حرفه‌ای،
              <span className="block text-brand">استانداردی فراتر از انتظار</span>
            </h1>
          </Reveal>

          <Reveal className="pb-6 sm:pb-8 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:pb-0" delay={120} blur>
            <div className="relative">
              <div className="media relative aspect-[16/11] w-full overflow-hidden rounded-3xl border border-line shadow-soft lg:aspect-[16/10]">
                <Image
                  src="/images/hero-workshop.jpg"
                  alt="سالن تعمیرگاه حرفه‌ای با جک دو ستون و تجهیزات تشخیصی"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>

              <div className="card absolute -bottom-6 right-4 flex items-center gap-4 p-4 shadow-lift sm:-bottom-8 sm:right-8 sm:p-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white">
                  <ShieldIcon className="h-6 w-6" />
                </span>
                <span className="flex flex-col">
                  <span className="text-[1.05rem] font-extrabold text-ink">بیش از ۲۰ سال تجربه</span>
                  <span className="text-[0.72rem] text-ink-soft">
                    در تأمین تجهیزات تخصصی خودرو و صنعت
                  </span>
                </span>
              </div>

              <div className="card absolute -top-5 left-4 hidden items-center gap-3 p-3.5 shadow-soft sm:flex">
                <span className="text-[1.6rem] font-extrabold text-brand numeral">
                  {toFa(stats.products)}
                </span>
                <span className="max-w-[7rem] text-[0.7rem] leading-5 text-ink-soft">
                  محصول تخصصی در {toFa(stats.categories)} دسته‌بندی اصلی
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-start" delay={80}>
            <p className="max-w-lg text-[0.95rem] leading-9 text-ink-soft sm:text-[1rem] lg:mt-5">
              تأمین تخصصی تجهیزات تعمیرگاهی، ماشین‌آلات نظافت صنعتی و محصولات حرفه‌ای دیتیلینگ خودرو
              با بیش از دو دهه تجربه.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/products" className="btn btn-primary">
                مشاهده محصولات
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="btn btn-ghost">
                دریافت مشاوره تخصصی
              </Link>
            </div>

            <dl className="mt-9 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
              {[
                { term: "تأمین B2B", desc: "عرضه تخصصی به کسب‌وکارها" },
                { term: "مشاوره فنی", desc: "پیش از ثبت سفارش" },
                { term: "پشتیبانی", desc: "پس از فروش و نصب" },
              ].map((item) => (
                <div key={item.term} className="flex flex-col gap-1">
                  <dt className="text-[0.85rem] font-extrabold text-ink">{item.term}</dt>
                  <dd className="text-[0.72rem] leading-6 text-ink-soft">{item.desc}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Stats ---------------- */}
      <section className="border-b border-line bg-mist/60">
        <div className="shell grid gap-6 py-9 sm:grid-cols-2 lg:grid-cols-4 lg:py-10">
          {updatedStats.map((item, index) => (
            <Reveal
              key={item.label}
              delay={index * 90}
              className={`flex items-center gap-4 ${index > 0 ? "border-s border-line" : ""} ${
                index === 2 ? "sm:max-lg:border-s-0" : ""
              } ${index === 3 ? "sm:border-s" : ""}`}
            >
              {item.value ? (
                <div className="flex items-baseline gap-1.5 shrink-0">
                  <span className="text-[2rem] leading-none font-extrabold text-brand numeral">
                    {item.value}
                  </span>
                  {item.suffix ? (
                    <span className="text-[0.75rem] font-bold text-muted">{item.suffix}</span>
                  ) : null}
                </div>
              ) : (
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-card text-brand">
                  <WrenchIcon className="h-5 w-5" />
                </span>
              )}
              <span className="max-w-[14rem] text-[0.82rem] leading-7 font-bold text-ink">
                {item.label}
              </span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- Categories ---------------- */}
      <section className="py-14 lg:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="حوزه‌های تخصصی پیشتاز"
            title="چهار حوزه اصلی تأمین تجهیزات"
            description="از تجهیزات سنگین تعمیرگاهی تا ابزار دقیق صافکاری بدون رنگ و متریال حرفه‌ای دیتیلینگ؛ هر حوزه با یک مجموعه کامل از تجهیزات، خدمات و مشاوره تخصصی پشتیبانی می‌شود."
            action={
              <Link href="/products" className="btn btn-ghost">
                مشاهده کل کاتالوگ
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {categories.map((category, index) => {
              const large = index === 0 || index === 3;
              const flipped = index === 3;
              return (
                <Reveal
                  key={category.slug}
                  delay={index * 100}
                  className={`group ${large ? "lg:col-span-7" : "lg:col-span-5"}`}
                >
                  <article className="card flex h-full flex-col overflow-hidden transition-all duration-300 hover:border-sky hover:shadow-lift">
                    {large ? (
                      <div className="grid h-full sm:grid-cols-5">
                        <div
                          className={`media media-hover relative aspect-[16/10] sm:aspect-auto sm:col-span-3 ${
                            flipped ? "sm:order-1" : "sm:order-2"
                          }`}
                        >
                          <Image
                            src={category.image ?? "/images/cat-workshop.jpg"}
                            alt={category.title}
                            fill
                            sizes="(max-width: 640px) 100vw, 42vw"
                            className="object-cover"
                          />
                        </div>
                        <div
                          className={`flex flex-col justify-center gap-4 p-6 sm:col-span-2 sm:p-8 ${
                            flipped ? "sm:order-2" : "sm:order-1"
                          }`}
                        >
                          <CategoryContent category={category} index={index} />
                        </div>
                      </div>
                    ) : (
                      <div className="flex h-full flex-col">
                        <div className="media media-hover relative aspect-[16/9]">
                          <Image
                            src={category.image ?? "/images/cat-workshop.jpg"}
                            alt={category.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 32vw"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col gap-3 p-6">
                          <CategoryContent category={category} index={index} />
                        </div>
                      </div>
                    )}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- Featured products ---------------- */}
      <section className="border-y border-line bg-mist/50 py-14 lg:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="انتخاب کارشناسان"
            title="محصولات منتخب پیشتاز"
            description="نمونه‌ای از تجهیزات و محصولات پرکاربرد در چهار حوزه اصلی؛ برای مشاهده اطلاعات فنی و استعلام قیمت، صفحه محصول را ببینید."
            action={
              <Link href="/products" className="btn btn-ghost">
                مشاهده همه محصولات
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {featured.map((product, index) => (
              <Reveal key={product.slug} delay={(index % 4) * 80}>
                <ProductCard
                  product={product}
                  category={categoryMap.get(product.categorySlug)}
                  brand={product.brandSlug ? brandMap.get(product.brandSlug) : undefined}
                />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line bg-card/70 p-5 text-center sm:flex-row sm:justify-between sm:text-right">
            <p className="text-[0.85rem] leading-7 text-ink-soft">
              محصول مورد نظر خود را در کاتالوگ پیدا نکردید؟ فهرست کامل تجهیزات و برندها برای شما
              دسته‌بندی شده است و کارشناسان ما در موارد خاص نیز راهنمایی می‌کنند.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Link href="/products" className="btn btn-soft !py-2.5 !text-[0.82rem]">
                <SearchIcon className="h-4 w-4" />
                جستجو در کاتالوگ
              </Link>
              <Link href="/brands" className="btn btn-ghost !py-2.5 !text-[0.82rem]">
                برندها
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Brands ---------------- */}
      <section className="border-b border-line bg-card py-12 lg:py-16">
        <div className="shell">
          <SectionHeading
            eyebrow="سبد تأمین پیشتاز"
            title="برندهای حرفه‌ای در کنار شما"
            description="محصولات بازرگانی پیشتاز از برندهای ایرانی و بین‌المللی فعال در حوزه تجهیزات خودرو، ماشین‌آلات شستشو و شیمی دیتیلینگ تأمین می‌شود."
            action={
              <Link href="/brands" className="link-arrow text-[0.85rem]">
                فهرست کامل برندها
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
            }
          />
        </div>

        <div className="marquee mt-9">
          <div className="marquee__track">
            {marqueeBrands.map((brand, index) => (
              <Link
                key={`${brand.slug}-${index}`}
                href={`/brands/${brand.slug}`}
                className="card flex min-w-[11rem] flex-col items-center gap-1.5 px-6 py-5 transition-colors hover:border-sky"
              >
                <span className="brand-mark text-[1rem] text-ink">{brand.name}</span>
                <span className="text-[0.7rem] text-ink-soft">{brand.nameFa}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Why Pishtaz ---------------- */}
      <section className="py-14 lg:py-20">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5" blur>
            <div className="relative">
              <div className="media relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-line shadow-soft">
                <Image
                  src="/images/services.jpg"
                  alt="نصب و راه‌اندازی تجهیزات توسط تکنسین متخصص"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="card absolute bottom-5 left-5 right-5 flex items-center gap-3 p-4 shadow-soft">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand">
                  <TruckIcon className="h-5 w-5" />
                </span>
                <p className="text-[0.78rem] leading-6 text-ink-soft">
                  تأمین، نصب و راه‌اندازی تجهیزات در یک مسیر واحد؛ از مشاوره تا تحویل آماده به کار.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="چرا پیشتاز؟"
              title="فراتر از تأمین تجهیزات؛ همراه حرفه‌ای کسب‌وکار شما"
              description="خرید تجهیزات تنها بخشی از یک تصمیم درست است. آنچه نتیجه بلندمدت کار شما را می‌سازد، انتخاب درست، نصب اصولی و پشتیبانی مستمر است."
            />

            <ul className="mt-8 flex flex-col divide-y divide-line">
              {advantages.map((advantage, index) => {
                const Icon = advantage.icon;
                return (
                  <Reveal as="li" key={advantage.title} delay={index * 70}>
                    <div className="flex gap-4 py-5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="flex flex-col gap-1.5">
                        <h3 className="flex items-center gap-2 text-[0.98rem] font-extrabold text-ink">
                          <span className="text-[0.72rem] font-bold text-muted numeral">
                            {toFa(index + 1).padStart(2, "۰")}
                          </span>
                          {advantage.title}
                        </h3>
                        <p className="text-[0.85rem] leading-7 text-ink-soft">{advantage.text}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------------- Academy ---------------- */}
      <section className="border-y border-line bg-card py-14 lg:py-20">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="آکادمی دیتیلینگ پیشتاز"
              title="مهارت حرفه‌ای، آینده‌ای درخشان در دنیای دیتیلینگ"
              description="با شرکت در دوره‌های تخصصی دیتیلینگ خودرو، دانش فنی و مهارت عملی خود را ارتقا دهید و با دریافت مدرک بین‌المللی مفرا ایتالیا، مسیر حرفه‌ای خود را آغاز کنید."
              action={
                <Link href="/academy" className="btn btn-primary">
                  اطلاعات بیشتر درباره دوره‌ها
                  <ArrowLeftIcon className="h-4 w-4" />
                </Link>
              }
            />

            <Reveal className="mt-8 card p-6">
              <h3 className="text-[0.95rem] font-extrabold text-ink">سرفصل‌های آموزشی دوره</h3>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {academyModules.map((module) => (
                  <li key={module} className="flex items-start gap-2 text-[0.82rem] leading-7 text-ink-soft">
                    <CheckIcon className="mt-1.5 h-4 w-4 shrink-0 text-brand" />
                    {module}
                  </li>
                ))}
              </ul>
              <p className="mt-5 flex items-start gap-2 border-t border-line pt-4 text-[0.78rem] leading-7 text-ink-soft">
                <GraduationIcon className="mt-1 h-4 w-4 shrink-0 text-brand" />
                پس از پایان دوره، پشتیبانی آنلاین و حضوری برای رفع پرسش‌های فنی و همراهی در پروژه‌های
                واقعی در دسترس دانشجویان قرار می‌گیرد.
              </p>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-6" delay={120} blur>
            <div className="relative h-full">
              <div className="media relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-line shadow-soft lg:h-full lg:aspect-auto">
                <Image
                  src="/images/academy.jpg"
                  alt="استودیو آموزش دیتیلینگ با دستگاه‌های پولیش و متریال حرفه‌ای"
                  fill
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="object-cover"
                />
              </div>
              <div className="card absolute bottom-5 right-5 flex items-center gap-3 p-4 shadow-soft">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white">
                  <GraduationIcon className="h-5 w-5" />
                </span>
                <span className="flex flex-col">
                  <span className="text-[0.85rem] font-extrabold text-ink">
                    مدرک بین‌المللی مفرا ایتالیا
                  </span>
                  <span className="text-[0.7rem] text-ink-soft">پس از پایان دوره</span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Services ---------------- */}
      <section className="bg-mist/60 py-14 lg:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="اکوسیستم خدمات"
            title="پیشتاز فقط تجهیزات عرضه نمی‌کند"
            description="از نخستین مشاوره تا نگهداری دوره‌ای؛ مسیر کامل راه‌اندازی و تداوم کار مجموعه شما توسط یک تیم فنی همراهی می‌شود."
            action={
              <Link href="/services" className="btn btn-ghost">
                صفحه خدمات و پشتیبانی
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
            }
          />

          <div className="relative mt-10">
            <div
              className="absolute inset-x-0 top-6 hidden border-t border-dashed border-line lg:block"
              aria-hidden="true"
            />
            <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {services.map((service, index) => (
                <Reveal as="li" key={service.title} delay={index * 80} className="relative">
                  <div className="card flex h-full flex-col gap-3 p-5 transition-colors hover:border-sky">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-card text-[0.95rem] font-extrabold text-brand numeral">
                      {toFa(index + 1).padStart(2, "۰")}
                    </span>
                    <h3 className="text-[0.92rem] font-extrabold text-ink">{service.title}</h3>
                    <p className="text-[0.8rem] leading-7 text-ink-soft">{service.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------------- Knowledge center ---------------- */}
      <section className="py-14 lg:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="مرکز دانش پیشتاز"
            title="راهنماها و مقالات فنی"
            description="محتوای آموزشی برای انتخاب آگاهانه تجهیزات، شناخت فرآیندهای دیتیلینگ و کاهش هزینه‌های اشتباه در راه‌اندازی کسب‌وکار."
            action={
              <Link href="/blog" className="btn btn-ghost">
                همه مقالات
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {articles.map((article, index) => {
              const primary = index === 0;
              return (
                <Reveal
                  key={article.slug}
                  delay={index * 90}
                  className={primary ? "lg:col-span-7" : "lg:col-span-5"}
                >
                  <article className="group card flex h-full flex-col overflow-hidden transition-all duration-300 hover:border-sky hover:shadow-lift sm:flex-row lg:flex-col">
                    <div
                      className={`media media-hover relative shrink-0 ${
                        primary
                          ? "aspect-[16/10] lg:aspect-[16/9] lg:flex-1"
                          : "aspect-[16/10] sm:w-[42%] lg:w-full lg:aspect-[16/9]"
                      }`}
                    >
                      <Image
                        src={article.cover ?? "/images/editorial.jpg"}
                        alt={article.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
                      <div className="flex items-center gap-2.5 text-[0.7rem] text-ink-soft">
                        <span className="rounded-full bg-brand-50 px-2.5 py-1 font-bold text-brand-700">
                          {article.topic}
                        </span>
                        <span>{faDate(article.publishedAt)}</span>
                        <span className="text-muted">•</span>
                        <span>{readingTime(article.readingMinutes)}</span>
                      </div>
                      <h3
                        className={`font-extrabold text-ink ${
                          primary ? "text-[1.15rem] leading-8" : "text-[0.98rem] leading-7"
                        }`}
                      >
                        <Link href={`/blog/${article.slug}`} className="transition-colors hover:text-brand">
                          {article.title}
                        </Link>
                      </h3>
                      <p className="line-clamp-3 text-[0.83rem] leading-7 text-ink-soft">
                        {article.excerpt}
                      </p>
                      <Link
                        href={`/blog/${article.slug}`}
                        className="link-arrow mt-auto text-[0.8rem]"
                      >
                        ادامه مطلب
                        <ArrowLeftIcon className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- Final CTA ---------------- */}
      <section className="border-t border-line bg-gradient-to-bl from-brand-50 via-card to-mist py-14 lg:py-20">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <span className="eyebrow mb-4">گام بعدی</span>
            <h2 className="text-[1.6rem] leading-[1.55] text-ink sm:text-[2.05rem]">
              برای تجهیز حرفه‌ای کسب‌وکارتان آماده‌اید؟
            </h2>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-9 text-ink-soft">
              برای انتخاب بهترین تجهیزات، دریافت مشاوره تخصصی و اطلاع از قیمت محصولات با کارشناسان
              بازرگانی پیشتاز در ارتباط باشید.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href={phoneHref} className="btn btn-primary" dir="ltr">
                <PhoneIcon className="h-4 w-4" />
                {phoneDisplay}
              </a>
              <Link href="/products" className="btn btn-ghost">
                مشاهده کاتالوگ محصولات
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="card flex flex-col gap-2 p-5">
                <h3 className="flex items-center gap-2 text-[0.9rem] font-extrabold text-ink">
                  <SearchIcon className="h-4 w-4 text-brand" />
                  محصول مشخصی در ذهن دارید؟
                </h3>
                <p className="text-[0.8rem] leading-7 text-ink-soft">
                  با نام محصول یا برند در کاتالوگ جستجو کنید و درخواست استعلام قیمت ثبت نمایید.
                </p>
                <Link href="/products" className="link-arrow text-[0.8rem]">
                  جستجوی محصول
                  <ArrowLeftIcon className="h-4 w-4" />
                </Link>
              </div>
              <div className="card flex flex-col gap-2 p-5">
                <h3 className="flex items-center gap-2 text-[0.9rem] font-extrabold text-ink">
                  <WrenchIcon className="h-4 w-4 text-brand" />
                  راه‌اندازی کسب‌وکار جدید؟
                </h3>
                <p className="text-[0.8rem] leading-7 text-ink-soft">
                  از لیست تجهیزات پیشنهادی تا نصب و راه‌اندازی؛ مسیر کامل با مشاوره پیشتاز.
                </p>
                <Link href="/services" className="link-arrow text-[0.8rem]">
                  خدمات راه‌اندازی
                  <ArrowLeftIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={100}>
            <InquiryForm
              source="homepage"
              title="فرم دریافت مشاوره تخصصی"
              description="فرم زیر را تکمیل کنید تا کارشناسان پیشتاز برای انتخاب تجهیزات و ارائه اطلاعات قیمت با شما تماس بگیرند."
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}

function CategoryContent({
  category,
  index,
}: {
  category: Awaited<ReturnType<typeof getCategories>>[number];
  index: number;
}) {
  return (
    <>
      <span className="text-[2.6rem] leading-none font-extrabold text-mist numeral" aria-hidden="true">
        {toFa(index + 1).padStart(2, "۰")}
      </span>
      <h3 className="text-[1.15rem] font-extrabold text-ink sm:text-[1.3rem]">{category.title}</h3>
      <p className="text-[0.85rem] leading-7 text-ink-soft">{category.description}</p>
      <div className="mt-1 flex flex-wrap gap-2">
        {category.groups.slice(0, 4).map((group) => (
          <span
            key={group}
            className="rounded-full border border-line bg-canvas px-2.5 py-1 text-[0.7rem] text-ink-soft"
          >
            {group}
          </span>
        ))}
      </div>
      <Link
        href={`/categories/${category.slug}`}
        className="link-arrow mt-auto pt-3 text-[0.85rem]"
      >
        مشاهده محصولات این حوزه
        <ArrowLeftIcon className="h-4 w-4" />
      </Link>
    </>
  );
}
