import Link from "next/link";
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ClipboardList,
  Cog,
  Headset,
  LifeBuoy,
  Monitor,
  Phone,
  Search,
  Users,
  Wrench,
  Clock,
} from "lucide-react";
import HeroVisual from "@/components/HeroVisual";
import Reveal from "@/components/Reveal";
import BrandTile from "@/components/BrandTile";
import {
  ButtonLink,
  Container,
  Eyebrow,
  Img,
  ProductCard,
  SectionHeading,
} from "@/components/ui";
import {
  getBrands,
  getCategories,
  getFeaturedProducts,
  getProductCount,
  listArticles,
} from "@/lib/data";
import { SITE } from "@/lib/site";
import { formatDate, toFa } from "@/lib/utils";

export default async function HomePage() {
  const [cats, featured, brands, articles, productCount] = await Promise.all([
    getCategories(),
    getFeaturedProducts(8),
    getBrands(),
    listArticles(),
    getProductCount(),
  ]);
  const mainBrands = brands.filter((b) => b.featured);
  const [firstArticle, ...otherArticles] = articles;

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-bg to-bg">
        <div className="blueprint pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_20%,black,transparent_70%)]" />
        <Container className="relative grid items-center gap-8 pb-24 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-x-12 lg:gap-y-0 lg:pb-28 lg:pt-16">
          <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
            <span
              className="animate-rise mb-6 inline-flex items-center gap-2.5 rounded-full border border-brand/20 bg-white px-4 py-1.5 text-[13px] font-bold text-brand"
            >
              <span className="size-2 rounded-full bg-brand" />
              بازرگانی عباسی · تأمین‌کننده تخصصی تجهیزات
            </span>
            <h1
              className="animate-rise text-[38px] font-black leading-[1.45] text-ink sm:text-[52px] lg:text-[60px] lg:leading-[1.4]"
              style={{ animationDelay: "120ms" }}
            >
              تجهیزات حرفه‌ای،
              <br />
              <span className="relative text-brand">
                استانداردی فراتر
                <svg
                  className="absolute -bottom-2 start-0 h-3 w-full text-brand-soft"
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M2 8 C 50 2, 150 2, 198 8" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                </svg>
              </span>{" "}
              از انتظار
            </h1>
          </div>

          <div
            className="animate-rise px-1 sm:px-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:px-0"
            style={{ animationDelay: "200ms" }}
          >
            <HeroVisual />
          </div>

          <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
            <p
              className="animate-rise max-w-xl text-base leading-9 text-ink-soft sm:text-lg lg:mt-7"
              style={{ animationDelay: "240ms" }}
            >
              تأمین تخصصی تجهیزات تعمیرگاهی، ماشین‌آلات نظافت صنعتی و محصولات حرفه‌ای
              دیتیلینگ خودرو با بیش از دو دهه تجربه.
            </p>
            <div
              className="animate-rise mt-9 flex flex-wrap gap-3"
              style={{ animationDelay: "360ms" }}
            >
              <ButtonLink href="/products">
                مشاهده محصولات
                <ArrowLeft className="size-4 transition group-hover:-translate-x-1" />
              </ButtonLink>
              <ButtonLink href="/contact?subject=consult" variant="secondary">
                دریافت مشاوره تخصصی
              </ButtonLink>
            </div>

            <div
              className="animate-rise mt-12 grid max-w-xl gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2"
              style={{ animationDelay: "480ms" }}
            >
              <Link href="/products" className="group flex items-start gap-3 bg-white p-4 transition hover:bg-brand-tint/50">
                <Search className="mt-1 size-5 shrink-0 text-brand" />
                <span>
                  <span className="block text-sm font-extrabold">می‌دانم چه دستگاهی می‌خواهم</span>
                  <span className="text-xs text-ink-soft">جستجو و استعلام سریع محصول</span>
                </span>
              </Link>
              <Link href="/services" className="group flex items-start gap-3 bg-white p-4 transition hover:bg-brand-tint/50">
                <ClipboardList className="mt-1 size-5 shrink-0 text-brand" />
                <span>
                  <span className="block text-sm font-extrabold">می‌خواهم کسب‌وکار راه بیندازم</span>
                  <span className="text-xs text-ink-soft">مشاوره انتخاب تجهیزات و راه‌اندازی</span>
                </span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ============ STATS ============ */}
      <section aria-label="اعتبار پیشتاز" className="relative z-10 -mt-10 sm:-mt-12">
        <Container>
          <Reveal>
            <div className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-[0_30px_60px_-40px_rgba(32,42,53,0.3)] sm:grid-cols-2 lg:grid-cols-4">
              {[
                { n: "۲۰+", t: "سال تجربه", d: "بیش از دو دهه فعالیت در تأمین تجهیزات تخصصی خودرو و صنعت" },
                { n: toFa(4), t: "حوزه تخصصی", d: "تعمیرگاهی، نظافت و کارواش، صافکاری PDR و دیتیلینگ" },
                { n: `${toFa(mainBrands.length)}+`, t: "برند معتبر", d: "همکاری با برندهای معتبر ایرانی و بین‌المللی" },
                { n: "۳", t: "گام پشتیبانی", d: "نصب، راه‌اندازی و پشتیبانی پس از فروش" },
              ].map((s, i) => (
                <div key={i} className="border-b border-line px-7 py-8 last:border-b-0 sm:odd:border-e sm:max-lg:nth-last-2:border-b-0 lg:border-b-0 lg:border-e lg:last:border-e-0">
                  <p className="text-[44px] font-black leading-none text-brand">{s.n}</p>
                  <p className="mt-3 text-lg font-extrabold">{s.t}</p>
                  <p className="mt-1.5 text-[13.5px] leading-7 text-ink-soft">{s.d}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ============ CATEGORIES ============ */}
      <section className="py-24 lg:py-28">
        <Container>
          <Reveal>
            <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading
                eyebrow="حوزه‌های تخصصی"
                title="چهار مسیر برای تجهیز کسب‌وکار شما"
                text="از سالن تعمیرگاه تا استودیوی دیتیلینگ؛ هر حوزه مجموعه‌ای دقیق از تجهیزات و راهنمایی تخصصی دارد."
              />
              <ButtonLink href="/products" variant="ghost" className="px-0">
                کاتالوگ کامل محصولات
                <ArrowLeft className="size-4" />
              </ButtonLink>
            </div>
          </Reveal>

          <div className="grid gap-5 lg:grid-cols-12">
            {cats.map((c, i) => {
              const span = [7, 5, 5, 7][i] ?? 6;
              const tall = i === 0 || i === 3;
              return (
                <Reveal
                  key={c.slug}
                  delay={(i % 2) * 120}
                  className={span === 7 ? "lg:col-span-7" : "lg:col-span-5"}
                >
                  <Link
                    href={`/categories/${c.slug}`}
                    className="img-zoom group relative block h-full overflow-hidden rounded-3xl border border-line bg-white"
                  >
                    <div className={`relative overflow-hidden ${tall ? "aspect-[4/3] lg:aspect-auto lg:h-[500px]" : "aspect-[4/3] lg:aspect-auto lg:h-[500px]"}`}>
                      <Img
                        src={c.image}
                        alt={`${c.title} - ${c.summary}`}
                        className="size-full object-cover"
                      />
                      <span className="absolute start-5 top-5 rounded-full bg-white/95 px-3.5 py-1.5 text-sm font-black text-brand shadow-sm">
                        {toFa(String(i + 1).padStart(2, "0"))}
                      </span>
                    </div>
                    <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-line/70 bg-white/95 p-5 backdrop-blur transition duration-500 group-hover:-translate-y-1 sm:inset-x-5 sm:bottom-5 sm:p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-xl font-black leading-8 sm:text-2xl">{c.title}</h3>
                          <p className="mt-1.5 max-w-md text-[13.5px] leading-7 text-ink-soft sm:text-sm">
                            {c.summary}
                          </p>
                        </div>
                        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand text-white transition duration-300 group-hover:-translate-x-1.5 group-hover:bg-brand-dark">
                          <ArrowLeft className="size-5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ============ FEATURED PRODUCTS ============ */}
      <section className="bg-bg-alt py-24 lg:py-28">
        <Container>
          <Reveal>
            <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading
                eyebrow="محصولات منتخب"
                title="نمونه‌ای از تجهیزات موجود در کاتالوگ"
                text={`برای هر محصول می‌توانید استعلام قیمت ثبت کنید یا با کارشناسان تماس بگیرید. ${toFa(productCount)} محصول در کاتالوگ آنلاین ثبت شده است.`}
              />
              <ButtonLink href="/products" variant="secondary">
                مشاهده همه محصولات
                <ArrowLeft className="size-4 transition group-hover:-translate-x-1" />
              </ButtonLink>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 90}>
                <ProductCard p={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ============ BRANDS ============ */}
      <section className="bg-white py-20" aria-labelledby="brands-title">
        <Container>
          <Reveal>
            <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <Eyebrow>برندها</Eyebrow>
                <h2 id="brands-title" className="text-3xl font-black leading-[1.5] sm:text-4xl">
                  برندهای حاضر در مجموعه پیشتاز
                </h2>
              </div>
              <ButtonLink href="/brands" variant="ghost" className="px-0">
                مشاهده همه برندها
                <ArrowLeft className="size-4" />
              </ButtonLink>
            </div>
            <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line md:grid-cols-4 [&>*]:border-b [&>*]:border-e [&>*]:border-line">
              {mainBrands.map((b) => (
                <BrandTile key={b.slug} slug={b.slug} name={b.name} nameFa={b.nameFa} />
              ))}
            </div>
            <p className="mt-4 text-xs text-ink-soft">
              نمایش نام برندها صرفاً جنبه معرفی دارد و به معنای نمایندگی رسمی یا انحصاری نیست.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ============ WHY PISHTAZ ============ */}
      <section className="py-24 lg:py-32">
        <Container className="grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="relative mx-auto max-w-lg pb-10 lg:mx-0">
              <div className="absolute -start-4 -top-4 size-full rounded-[32px] bg-brand-tint" />
              <Img
                src="/img/workshop-hall.jpg"
                alt="سالن تعمیرگاهی مجهز و روشن"
                className="relative aspect-[4/5] w-full rounded-[28px] object-cover shadow-[0_40px_70px_-40px_rgba(32,42,53,0.5)]"
              />
              <Img
                src="/img/lift-suv.jpg"
                alt="خودرو روی جک دو ستون در تعمیرگاه"
                className="absolute bottom-0 -end-2 w-[58%] sm:-end-6 rounded-2xl border-[6px] border-bg object-cover shadow-xl aspect-[4/3]"
              />
              <div className="absolute start-6 top-6 rounded-2xl bg-white px-5 py-3 shadow-lg">
                <p className="text-3xl font-black leading-none text-brand">۲۰+</p>
                <p className="mt-1 text-xs font-bold text-ink-soft">سال تجربه</p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <SectionHeading
                eyebrow="چرا پیشتاز؟"
                title="فراتر از تأمین تجهیزات؛ همراه حرفه‌ای کسب‌وکار شما"
              />
            </Reveal>
            <ol className="mt-10 divide-y divide-line border-y border-line">
              {[
                { i: Award, t: "بیش از ۲۰ سال تجربه", d: "بیش از دو دهه فعالیت در زمینه تأمین تجهیزات تخصصی خودرو و صنعت." },
                { i: Headset, t: "مشاوره تخصصی", d: "مشاوره تخصصی برای انتخاب تجهیزات متناسب با نیاز و بودجه مشتریان." },
                { i: Wrench, t: "نصب و راه‌اندازی", d: "خدمات نصب و راه‌اندازی تجهیزات توسط تکنسین‌های متخصص." },
                { i: Cog, t: "قطعات یدکی اصلی", d: "تأمین قطعات یدکی و ارائه خدمات تعمیر و نگهداری." },
                { i: LifeBuoy, t: "پشتیبانی پس از فروش", d: "پشتیبانی و همراهی مشتریان پس از خرید تجهیزات." },
              ].map((a, i) => (
                <Reveal key={a.t} delay={i * 70}>
                  <li className="group flex items-start gap-5 py-6 transition hover:bg-white/60 sm:px-3">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-line bg-white text-brand transition group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                      <a.i className="size-[22px]" />
                    </span>
                    <div className="flex-1">
                      <h3 className="text-lg font-extrabold">{a.t}</h3>
                      <p className="mt-1 text-[14.5px] leading-8 text-ink-soft">{a.d}</p>
                    </div>
                    <span className="text-sm font-black text-accent">{toFa(String(i + 1).padStart(2, "0"))}</span>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* ============ ACADEMY ============ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-tint via-[#f1f6fd] to-white py-24 lg:py-28">
        <div className="blueprint pointer-events-none absolute inset-0 opacity-60" />
        <Container className="relative grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <Eyebrow>آکادمی دیتیلینگ پیشتاز</Eyebrow>
              <h2 className="text-3xl font-black leading-[1.55] sm:text-4xl lg:text-[42px] lg:leading-[1.5]">
                مهارت حرفه‌ای، آینده‌ای درخشان در دنیای دیتیلینگ
              </h2>
              <p className="mt-5 text-base leading-9 text-ink-soft sm:text-lg">
                با شرکت در دوره‌های تخصصی دیتیلینگ خودرو، دانش فنی و مهارت عملی خود را ارتقا
                دهید و با دریافت مدرک بین‌المللی مفرا ایتالیا، مسیر حرفه‌ای خود را آغاز کنید.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {[
                  "شناخت ساختار رنگ خودرو",
                  "متریال‌شناسی پولیش، پد و پوشش‌های محافظ",
                  "آموزش کار با دستگاه‌های پولیش",
                  "پولیش و احیای چندمرحله‌ای رنگ",
                  "صفرشویی موتور و کابین",
                  "اجرای پوشش نانو سرامیک",
                  "ترمیم و شفاف‌سازی چراغ خودرو",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-[15px] font-medium leading-7">
                    <CheckCircle2 className="mt-1 size-[18px] shrink-0 text-brand" />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-4 py-2 text-sm font-bold text-brand">
                  <Monitor className="size-4" /> پشتیبانی آنلاین پس از دوره
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-4 py-2 text-sm font-bold text-brand">
                  <Users className="size-4" /> پشتیبانی حضوری پس از دوره
                </span>
              </div>
              <div className="mt-9">
                <ButtonLink href="/academy">
                  اطلاعات بیشتر درباره دوره‌ها
                  <ArrowLeft className="size-4 transition group-hover:-translate-x-1" />
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <div className="relative mx-auto max-w-xl">
              <div className="grid grid-cols-5 grid-rows-5 gap-3">
                <Img
                  src="/img/polish-a.jpg"
                  alt="آموزش پولیش بدنه خودرو با دستگاه پولیش"
                  className="col-span-3 row-span-5 size-full min-h-[420px] rounded-3xl object-cover shadow-[0_30px_60px_-30px_rgba(32,42,53,0.45)]"
                />
                <Img
                  src="/img/ceramic.jpg"
                  alt="اجرای پوشش نانو سرامیک روی بدنه خودرو"
                  className="col-span-2 row-span-2 size-full rounded-2xl object-cover"
                />
                <Img
                  src="/img/polish-orange.jpg"
                  alt="کار با دستگاه پولیش اوربیتال"
                  className="col-span-2 row-span-3 size-full rounded-2xl object-cover"
                />
              </div>
              <div className="absolute -bottom-5 start-6 flex items-center gap-3 rounded-2xl border border-line bg-white px-5 py-3.5 shadow-xl">
                <Award className="size-8 text-brand" />
                <div>
                  <p className="text-sm font-black">مدرک بین‌المللی مفرا ایتالیا</p>
                  <p className="text-xs text-ink-soft">پس از پایان دوره</p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="py-24 lg:py-28">
        <Container>
          <Reveal>
            <div className="mx-auto mb-16 max-w-3xl text-center">
              <Eyebrow>خدمات و پشتیبانی</Eyebrow>
              <h2 className="text-3xl font-black leading-[1.5] sm:text-4xl">
                پیشتاز فقط محصول نمی‌فروشد؛ مسیر را تا پایان همراهی می‌کند
              </h2>
            </div>
          </Reveal>
          <div className="relative">
            <div className="absolute inset-x-[10%] top-8 hidden h-px bg-gradient-to-l from-transparent via-brand/40 to-transparent lg:block" />
            <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
              {[
                { i: Headset, t: "مشاوره تخصصی پیش از خرید", d: "بررسی نیاز و بودجه و پیشنهاد مجموعه تجهیزات مناسب." },
                { i: Wrench, t: "نصب و راه‌اندازی تجهیزات", d: "نصب توسط تکنسین‌های متخصص و تحویل آماده کار." },
                { i: Cog, t: "تأمین قطعات یدکی", d: "دسترسی به قطعات یدکی برای تداوم کار مجموعه." },
                { i: Clock, t: "سرویس و نگهداری دوره‌ای", d: "نگهداری منظم برای حفظ کارایی دستگاه‌ها." },
                { i: LifeBuoy, t: "پشتیبانی پس از فروش", d: "همراهی شما پس از خرید و پاسخ به پرسش‌های فنی." },
              ].map((s, i) => (
                <Reveal key={s.t} delay={i * 90}>
                  <li className="relative text-center lg:text-start">
                    <span className="relative z-10 mx-auto grid size-16 place-items-center rounded-2xl border border-brand/20 bg-white text-brand shadow-[0_14px_30px_-16px_rgba(40,104,215,0.6)] lg:mx-0">
                      <s.i className="size-7" />
                      <span className="absolute -end-2 -top-2 grid size-6 place-items-center rounded-full bg-brand text-[11px] font-black text-white">
                        {toFa(i + 1)}
                      </span>
                    </span>
                    <h3 className="mt-5 text-[17px] font-extrabold leading-8">{s.t}</h3>
                    <p className="mt-1.5 text-sm leading-7 text-ink-soft">{s.d}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal>
            <div className="mt-14 text-center">
              <ButtonLink href="/services" variant="secondary">
                آشنایی با همه خدمات
                <ArrowLeft className="size-4 transition group-hover:-translate-x-1" />
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ============ ARTICLES ============ */}
      <section className="border-y border-line bg-white py-24 lg:py-28">
        <Container>
          <Reveal>
            <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading
                eyebrow="مرکز دانش پیشتاز"
                title="راهنماها و مقالات تخصصی"
                text="نکات فنی و راهنمای انتخاب تجهیزات برای صاحبان تعمیرگاه، کارواش و استودیوهای دیتیلینگ."
              />
              <ButtonLink href="/blog" variant="ghost" className="px-0">
                همه مقالات
                <ArrowLeft className="size-4" />
              </ButtonLink>
            </div>
          </Reveal>
          {firstArticle && (
            <div className="grid gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-6">
                <Link href={`/blog/${firstArticle.slug}`} className="group block">
                  <div className="img-zoom overflow-hidden rounded-3xl">
                    <Img src={firstArticle.image} alt={firstArticle.title} className="aspect-[16/11] w-full object-cover" />
                  </div>
                  <div className="mt-6 flex items-center gap-3 text-[13px] text-ink-soft">
                    <span className="rounded-full bg-brand-tint px-3 py-1 font-bold text-brand">{firstArticle.category}</span>
                    <span>{formatDate(firstArticle.publishedAt)}</span>
                    <span>· {toFa(firstArticle.readingMinutes)} دقیقه مطالعه</span>
                  </div>
                  <h3 className="mt-3 text-2xl font-black leading-[1.7] transition group-hover:text-brand sm:text-[28px]">
                    {firstArticle.title}
                  </h3>
                  <p className="mt-2 leading-8 text-ink-soft">{firstArticle.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand">
                    ادامه مطلب <ArrowLeft className="size-4 transition group-hover:-translate-x-1.5" />
                  </span>
                </Link>
              </Reveal>
              <div className="divide-y divide-line lg:col-span-6">
                {otherArticles.slice(0, 5).map((a, i) => (
                  <Reveal key={a.id} delay={i * 70}>
                    <Link href={`/blog/${a.slug}`} className="group flex gap-5 py-5 first:pt-0">
                      <div className="img-zoom size-24 shrink-0 overflow-hidden rounded-2xl sm:size-28">
                        <Img src={a.image} alt={a.title} className="size-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="mb-1.5 flex flex-wrap items-center gap-x-3 text-xs text-ink-soft">
                          <span className="font-bold text-brand">{a.category}</span>
                          <span>{formatDate(a.publishedAt)}</span>
                          <span>{toFa(a.readingMinutes)} دقیقه</span>
                        </div>
                        <h3 className="text-[16.5px] font-extrabold leading-8 transition group-hover:text-brand">
                          {a.title}
                        </h3>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="pb-4 pt-24">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-[32px] border border-brand/15 bg-gradient-to-br from-brand-tint via-white to-[#f1f6fd]">
              <div className="blueprint pointer-events-none absolute inset-0 opacity-70" />
              <div className="relative grid items-center lg:grid-cols-[1.1fr_0.9fr]">
                <div className="p-8 sm:p-12 lg:p-16">
                  <Eyebrow>شروع همکاری</Eyebrow>
                  <h2 className="text-3xl font-black leading-[1.55] sm:text-4xl lg:text-[42px]">
                    برای تجهیز حرفه‌ای کسب‌وکارتان آماده‌اید؟
                  </h2>
                  <p className="mt-5 max-w-xl leading-9 text-ink-soft sm:text-lg">
                    برای انتخاب بهترین تجهیزات، دریافت مشاوره تخصصی و اطلاع از قیمت محصولات با
                    کارشناسان بازرگانی پیشتاز در ارتباط باشید.
                  </p>
                  <a
                    href={`tel:${SITE.phone}`}
                    dir="ltr"
                    className="mt-7 inline-block text-start text-3xl font-black tracking-wide text-brand sm:text-4xl"
                  >
                    {SITE.phoneDisplay}
                  </a>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <ButtonLink href={`tel:${SITE.phone}`}>
                      <Phone className="size-4" />
                      تماس با کارشناسان فروش
                    </ButtonLink>
                    <ButtonLink href="/products" variant="secondary">
                      مشاهده کاتالوگ محصولات
                    </ButtonLink>
                  </div>
                </div>
                <div className="relative h-72 lg:h-full lg:min-h-[480px]">
                  <Img
                    src="/img/lift-white.jpg"
                    alt="خودرو روی جک در تعمیرگاه مجهز"
                    className="absolute inset-0 size-full object-cover lg:[clip-path:polygon(0_0,100%_0,86%_100%,0_100%)]"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
