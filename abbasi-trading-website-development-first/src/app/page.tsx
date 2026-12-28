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
        <Container className="relative grid items-center gap-6 pb-14 pt-6 sm:gap-8 sm:pb-16 sm:pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-x-12 lg:gap-y-0 lg:pb-28 lg:pt-16">
          <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
            <span
              className="animate-rise mb-4 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-3.5 py-1.5 text-[12px] font-bold text-brand sm:mb-5 sm:gap-2.5 sm:px-4 sm:text-[13px] lg:mb-6"
            >
              <span className="size-2 rounded-full bg-brand" />
              بازرگانی عباسی · تأمین‌کننده تخصصی تجهیزات
            </span>
            <h1
              className="animate-rise text-[32px] font-black leading-[1.35] text-ink [text-wrap:balance] sm:text-[52px] sm:leading-[1.4] lg:text-[60px] lg:leading-[1.4]"
              style={{ animationDelay: "120ms" }}
            >
              تجهیزات حرفه‌ای،
              <br />
              <span className="relative text-brand">
                استانداردی فراتر
                <svg
                  className="absolute -bottom-1.5 start-0 h-2.5 w-full text-brand-soft sm:-bottom-2 sm:h-3"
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
            className="animate-rise pt-2 sm:px-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:px-0 lg:pt-0"
            style={{ animationDelay: "200ms" }}
          >
            <HeroVisual />
          </div>

          <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
            <p
              className="animate-rise max-w-xl text-[15px] leading-8 text-ink-soft sm:text-lg sm:leading-9 lg:mt-7"
              style={{ animationDelay: "240ms" }}
            >
              تأمین تخصصی تجهیزات تعمیرگاهی، ماشین‌آلات نظافت صنعتی و محصولات حرفه‌ای
              دیتیلینگ خودرو با بیش از دو دهه تجربه.
            </p>
            <div
              className="animate-rise mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-3 lg:mt-9"
              style={{ animationDelay: "360ms" }}
            >
              <ButtonLink href="/products" className="w-full sm:w-auto">
                مشاهده محصولات
                <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
              </ButtonLink>
              <ButtonLink href="/contact?subject=consult" variant="secondary" className="w-full sm:w-auto">
                دریافت مشاوره تخصصی
              </ButtonLink>
            </div>

            <div
              className="animate-rise mt-6 grid max-w-xl gap-px overflow-hidden rounded-2xl border border-line bg-line sm:mt-9 sm:grid-cols-2 lg:mt-12"
              style={{ animationDelay: "480ms" }}
            >
              <Link href="/products" className="group flex items-start gap-3 bg-white p-3.5 transition-colors duration-150 active:bg-brand-tint/60 [@media(hover:hover)]:hover:bg-brand-tint/40 sm:p-4">
                <Search className="mt-1 size-5 shrink-0 text-brand" />
                <span>
                  <span className="block text-sm font-extrabold">می‌دانم چه دستگاهی می‌خواهم</span>
                  <span className="text-xs text-ink-soft">جستجو و استعلام سریع محصول</span>
                </span>
              </Link>
              <Link href="/services" className="group flex items-start gap-3 bg-white p-3.5 transition-colors duration-150 active:bg-brand-tint/60 [@media(hover:hover)]:hover:bg-brand-tint/40 sm:p-4">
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
      <section aria-label="اعتبار پیشتاز" className="relative z-10 -mt-7 sm:-mt-10 lg:-mt-12">
        <Container>
          <Reveal>
            <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_48px_-32px_rgba(32,42,53,0.28)] sm:rounded-3xl lg:grid-cols-4 lg:shadow-[0_30px_60px_-40px_rgba(32,42,53,0.3)]">
              {[
                { n: "۲۰+", t: "سال تجربه", d: "بیش از دو دهه فعالیت در تأمین تجهیزات تخصصی خودرو و صنعت" },
                { n: toFa(4), t: "حوزه تخصصی", d: "تعمیرگاهی، نظافت و کارواش، صافکاری PDR و دیتیلینگ" },
                { n: `${toFa(mainBrands.length)}+`, t: "برند معتبر", d: "همکاری با برندهای معتبر ایرانی و بین‌المللی" },
                { n: "۳", t: "گام پشتیبانی", d: "نصب، راه‌اندازی و پشتیبانی پس از فروش" },
              ].map((s, i) => (
                <div
                  key={i}
                  className={`border-line px-4 py-5 sm:px-6 sm:py-7 lg:px-7 lg:py-8 ${
                    i < 2 ? "border-b lg:border-b-0" : ""
                  } ${i % 2 === 0 ? "border-e" : "lg:border-e"} lg:last:border-e-0`}
                >
                  <p className="text-[32px] font-black leading-none tabular-nums text-brand sm:text-[40px] lg:text-[44px]">{s.n}</p>
                  <p className="mt-2 text-[15px] font-extrabold sm:mt-3 sm:text-lg">{s.t}</p>
                  <p className="mt-1 text-[12px] leading-6 text-ink-soft sm:mt-1.5 sm:text-[13.5px] sm:leading-7">{s.d}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ============ CATEGORIES ============ */}
      <section className="py-14 sm:py-20 lg:py-28">
        <Container>
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 lg:mb-12 lg:flex-row lg:items-end lg:gap-6">
              <SectionHeading
                eyebrow="حوزه‌های تخصصی"
                title="چهار مسیر برای تجهیز کسب‌وکار شما"
                text="از سالن تعمیرگاه تا استودیوی دیتیلینگ؛ هر حوزه مجموعه‌ای دقیق از تجهیزات و راهنمایی تخصصی دارد."
              />
              <ButtonLink href="/products" variant="ghost" className="w-fit px-0">
                کاتالوگ کامل محصولات
                <ArrowLeft className="size-4" />
              </ButtonLink>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:gap-5 lg:grid-cols-12">
            {cats.map((c, i) => {
              const span = [7, 5, 5, 7][i] ?? 6;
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
                    <div className="relative aspect-[4/3.4] overflow-hidden sm:aspect-[4/3] lg:aspect-auto lg:h-[500px]">
                      <Img
                        src={c.image}
                        alt={`${c.title} - ${c.summary}`}
                        className="size-full object-cover"
                      />
                      <span className="absolute start-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-black text-brand shadow-sm sm:start-5 sm:top-5 sm:px-3.5 sm:py-1.5 sm:text-sm">
                        {toFa(String(i + 1).padStart(2, "0"))}
                      </span>
                    </div>
                    <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-line/70 bg-white/95 p-4 backdrop-blur transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:-translate-y-1 sm:inset-x-5 sm:bottom-5 sm:p-5 lg:p-6">
                      <div className="flex items-start justify-between gap-3 sm:gap-4">
                        <div>
                          <h3 className="text-lg font-black leading-7 sm:text-xl lg:text-2xl">{c.title}</h3>
                          <p className="mt-1 line-clamp-2 max-w-md text-[13px] leading-6 text-ink-soft sm:mt-1.5 sm:text-sm sm:leading-7">
                            {c.summary}
                          </p>
                        </div>
                        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand text-white transition-[transform,background-color] duration-200 ease-out group-hover:bg-brand-dark [@media(hover:hover)]:group-hover:-translate-x-1 sm:size-11">
                          <ArrowLeft className="size-4 sm:size-5" />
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
      <section className="bg-bg-alt py-14 sm:py-20 lg:py-28">
        <Container>
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 lg:mb-12 lg:flex-row lg:items-end lg:gap-6">
              <SectionHeading
                eyebrow="محصولات منتخب"
                title="نمونه‌ای از تجهیزات موجود در کاتالوگ"
                text={`برای هر محصول می‌توانید استعلام قیمت ثبت کنید یا با کارشناسان تماس بگیرید. ${toFa(productCount)} محصول در کاتالوگ آنلاین ثبت شده است.`}
              />
              <ButtonLink href="/products" variant="secondary" className="w-fit">
                مشاهده همه محصولات
                <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
              </ButtonLink>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 60}>
                <ProductCard p={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ============ BRANDS ============ */}
      <section className="bg-white py-12 sm:py-16 lg:py-20" aria-labelledby="brands-title">
        <Container>
          <Reveal>
            <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:mb-10 sm:flex-row sm:items-end sm:gap-4">
              <div>
                <Eyebrow>برندها</Eyebrow>
                <h2 id="brands-title" className="text-2xl font-black leading-[1.45] sm:text-4xl">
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
            <p className="mt-3 text-xs text-ink-soft sm:mt-4">
              نمایش نام برندها صرفاً جنبه معرفی دارد و به معنای نمایندگی رسمی یا انحصاری نیست.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ============ WHY PISHTAZ ============ */}
      <section className="py-14 sm:py-20 lg:py-32">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="relative mx-auto max-w-lg pb-8 lg:mx-0 lg:pb-10">
              <div className="absolute -start-3 -top-3 size-full rounded-[28px] bg-brand-tint sm:-start-4 sm:-top-4 sm:rounded-[32px]" />
              <Img
                src="/img/workshop-hall.jpg"
                alt="سالن تعمیرگاهی مجهز و روشن"
                className="relative aspect-[4/4.2] w-full rounded-[24px] object-cover shadow-[0_32px_60px_-36px_rgba(32,42,53,0.45)] sm:aspect-[4/5] sm:rounded-[28px]"
              />
              <Img
                src="/img/lift-suv.jpg"
                alt="خودرو روی جک دو ستون در تعمیرگاه"
                className="absolute bottom-0 -end-1 w-[54%] rounded-2xl border-[5px] border-bg object-cover shadow-xl aspect-[4/3] sm:-end-6 sm:w-[58%] sm:border-[6px]"
              />
              <div className="absolute start-4 top-4 rounded-2xl bg-white px-4 py-2.5 shadow-lg sm:start-6 sm:top-6 sm:px-5 sm:py-3">
                <p className="text-2xl font-black leading-none tabular-nums text-brand sm:text-3xl">۲۰+</p>
                <p className="mt-0.5 text-[11px] font-bold text-ink-soft sm:mt-1 sm:text-xs">سال تجربه</p>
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
            <ol className="mt-7 divide-y divide-line border-y border-line lg:mt-10">
              {[
                { i: Award, t: "بیش از ۲۰ سال تجربه", d: "بیش از دو دهه فعالیت در زمینه تأمین تجهیزات تخصصی خودرو و صنعت." },
                { i: Headset, t: "مشاوره تخصصی", d: "مشاوره تخصصی برای انتخاب تجهیزات متناسب با نیاز و بودجه مشتریان." },
                { i: Wrench, t: "نصب و راه‌اندازی", d: "خدمات نصب و راه‌اندازی تجهیزات توسط تکنسین‌های متخصص." },
                { i: Cog, t: "قطعات یدکی اصلی", d: "تأمین قطعات یدکی و ارائه خدمات تعمیر و نگهداری." },
                { i: LifeBuoy, t: "پشتیبانی پس از فروش", d: "پشتیبانی و همراهی مشتریان پس از خرید تجهیزات." },
              ].map((a, i) => (
                <Reveal key={a.t} delay={i * 50}>
                  <li className="group flex items-start gap-4 py-4 transition-colors duration-200 [@media(hover:hover)]:hover:bg-white/60 sm:gap-5 sm:px-3 sm:py-5 lg:py-6">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-white text-brand transition-[border-color,background-color,color] duration-200 group-hover:border-brand group-hover:bg-brand group-hover:text-white sm:size-12">
                      <a.i className="size-5 sm:size-[22px]" />
                    </span>
                    <div className="flex-1">
                      <h3 className="text-[16px] font-extrabold sm:text-lg">{a.t}</h3>
                      <p className="mt-0.5 text-[13.5px] leading-7 text-ink-soft sm:mt-1 sm:text-[14.5px] sm:leading-8">{a.d}</p>
                    </div>
                    <span className="text-xs font-black tabular-nums text-accent sm:text-sm">{toFa(String(i + 1).padStart(2, "0"))}</span>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* ============ ACADEMY ============ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-tint via-[#f1f6fd] to-white py-14 sm:py-20 lg:py-28">
        <div className="blueprint pointer-events-none absolute inset-0 opacity-60" />
        <Container className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <Reveal>
              <Eyebrow>آکادمی دیتیلینگ پیشتاز</Eyebrow>
              <h2 className="text-2xl font-black leading-[1.45] [text-wrap:balance] sm:text-4xl lg:text-[42px] lg:leading-[1.5]">
                مهارت حرفه‌ای، آینده‌ای درخشان در دنیای دیتیلینگ
              </h2>
              <p className="mt-4 text-[15px] leading-8 text-ink-soft sm:mt-5 sm:text-lg sm:leading-9">
                با شرکت در دوره‌های تخصصی دیتیلینگ خودرو، دانش فنی و مهارت عملی خود را ارتقا
                دهید و با دریافت مدرک بین‌المللی مفرا ایتالیا، مسیر حرفه‌ای خود را آغاز کنید.
              </p>
            </Reveal>
            <Reveal delay={80}>
              <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:mt-8 sm:grid-cols-2 sm:gap-y-3">
                {[
                  "شناخت ساختار رنگ خودرو",
                  "متریال‌شناسی پولیش، پد و پوشش‌های محافظ",
                  "آموزش کار با دستگاه‌های پولیش",
                  "پولیش و احیای چندمرحله‌ای رنگ",
                  "صفرشویی موتور و کابین",
                  "اجرای پوشش نانو سرامیک",
                  "ترمیم و شفاف‌سازی چراغ خودرو",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-[14px] font-medium leading-7 sm:gap-3 sm:text-[15px]">
                    <CheckCircle2 className="mt-1 size-[18px] shrink-0 text-brand" />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-3.5 py-1.5 text-[13px] font-bold text-brand sm:px-4 sm:py-2 sm:text-sm">
                  <Monitor className="size-4" /> پشتیبانی آنلاین پس از دوره
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-3.5 py-1.5 text-[13px] font-bold text-brand sm:px-4 sm:py-2 sm:text-sm">
                  <Users className="size-4" /> پشتیبانی حضوری پس از دوره
                </span>
              </div>
              <div className="mt-7 sm:mt-9">
                <ButtonLink href="/academy" className="w-full sm:w-auto">
                  اطلاعات بیشتر درباره دوره‌ها
                  <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="relative mx-auto max-w-xl pb-4 sm:pb-6 lg:pb-0">
              <div className="grid grid-cols-5 grid-rows-5 gap-2.5 sm:gap-3">
                <Img
                  src="/img/polish-a.jpg"
                  alt="آموزش پولیش بدنه خودرو با دستگاه پولیش"
                  className="col-span-3 row-span-5 size-full min-h-[260px] rounded-2xl object-cover shadow-[0_24px_48px_-28px_rgba(32,42,53,0.45)] sm:min-h-[360px] sm:rounded-3xl lg:min-h-[420px]"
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
              <div className="mt-3 flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-lg sm:absolute sm:-bottom-5 sm:start-6 sm:mt-0 sm:px-5 sm:py-3.5 sm:shadow-xl">
                <Award className="size-7 shrink-0 text-brand sm:size-8" />
                <div>
                  <p className="text-[13.5px] font-black sm:text-sm">مدرک بین‌المللی مفرا ایتالیا</p>
                  <p className="text-xs text-ink-soft">پس از پایان دوره</p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="py-14 sm:py-20 lg:py-28">
        <Container>
          <Reveal>
            <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12 lg:mb-16">
              <Eyebrow>خدمات و پشتیبانی</Eyebrow>
              <h2 className="text-2xl font-black leading-[1.45] [text-wrap:balance] sm:text-4xl">
                پیشتاز فقط محصول نمی‌فروشد؛ مسیر را تا پایان همراهی می‌کند
              </h2>
            </div>
          </Reveal>
          <div className="relative">
            <div className="absolute inset-x-[10%] top-8 hidden h-px bg-gradient-to-l from-transparent via-brand/40 to-transparent lg:block" />
            <ol className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-6 sm:gap-y-9 lg:grid-cols-5 lg:gap-6">
              {[
                { i: Headset, t: "مشاوره تخصصی پیش از خرید", d: "بررسی نیاز و بودجه و پیشنهاد مجموعه تجهیزات مناسب." },
                { i: Wrench, t: "نصب و راه‌اندازی تجهیزات", d: "نصب توسط تکنسین‌های متخصص و تحویل آماده کار." },
                { i: Cog, t: "تأمین قطعات یدکی", d: "دسترسی به قطعات یدکی برای تداوم کار مجموعه." },
                { i: Clock, t: "سرویس و نگهداری دوره‌ای", d: "نگهداری منظم برای حفظ کارایی دستگاه‌ها." },
                { i: LifeBuoy, t: "پشتیبانی پس از فروش", d: "همراهی شما پس از خرید و پاسخ به پرسش‌های فنی." },
              ].map((s, i) => (
                <Reveal
                  key={s.t}
                  delay={i * 60}
                  className={i === 4 ? "col-span-2 lg:col-span-1" : ""}
                >
                  <li className="relative mx-auto max-w-[260px] text-center lg:mx-0 lg:max-w-none lg:text-start">
                    <span className="relative z-10 mx-auto grid size-14 place-items-center rounded-2xl border border-brand/20 bg-white text-brand shadow-[0_14px_30px_-16px_rgba(40,104,215,0.6)] sm:size-16 lg:mx-0">
                      <s.i className="size-6 sm:size-7" />
                      <span className="absolute -end-2 -top-2 grid size-6 place-items-center rounded-full bg-brand text-[11px] font-black text-white">
                        {toFa(i + 1)}
                      </span>
                    </span>
                    <h3 className="mt-3.5 text-[15px] font-extrabold leading-7 sm:mt-5 sm:text-[17px] sm:leading-8">{s.t}</h3>
                    <p className="mt-1 text-[12.5px] leading-6 text-ink-soft sm:mt-1.5 sm:text-sm sm:leading-7">{s.d}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal>
            <div className="mt-9 text-center sm:mt-12 lg:mt-14">
              <ButtonLink href="/services" variant="secondary">
                آشنایی با همه خدمات
                <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ============ ARTICLES ============ */}
      <section className="border-y border-line bg-white py-14 sm:py-20 lg:py-28">
        <Container>
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 lg:mb-12 lg:flex-row lg:items-end lg:gap-6">
              <SectionHeading
                eyebrow="مرکز دانش پیشتاز"
                title="راهنماها و مقالات تخصصی"
                text="نکات فنی و راهنمای انتخاب تجهیزات برای صاحبان تعمیرگاه، کارواش و استودیوهای دیتیلینگ."
              />
              <ButtonLink href="/blog" variant="ghost" className="w-fit px-0">
                همه مقالات
                <ArrowLeft className="size-4" />
              </ButtonLink>
            </div>
          </Reveal>
          {firstArticle && (
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <Reveal className="lg:col-span-6">
                <Link href={`/blog/${firstArticle.slug}`} className="group block">
                  <div className="img-zoom overflow-hidden rounded-3xl">
                    <Img src={firstArticle.image} alt={firstArticle.title} className="aspect-[16/10] w-full object-cover sm:aspect-[16/11]" />
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-2.5 text-[12.5px] text-ink-soft sm:mt-6 sm:gap-3 sm:text-[13px]">
                    <span className="rounded-full bg-brand-tint px-3 py-1 font-bold text-brand">{firstArticle.category}</span>
                    <span>{formatDate(firstArticle.publishedAt)}</span>
                    <span>· {toFa(firstArticle.readingMinutes)} دقیقه مطالعه</span>
                  </div>
                  <h3 className="mt-2.5 text-xl font-black leading-[1.55] transition-colors duration-200 group-hover:text-brand sm:mt-3 sm:text-[28px] sm:leading-[1.65]">
                    {firstArticle.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-7 text-ink-soft sm:text-base sm:leading-8">{firstArticle.excerpt}</p>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-brand sm:mt-4">
                    ادامه مطلب <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
                  </span>
                </Link>
              </Reveal>
              <div className="divide-y divide-line lg:col-span-6">
                {otherArticles.slice(0, 5).map((a, i) => (
                  <Reveal key={a.id} delay={i * 50}>
                    <Link href={`/blog/${a.slug}`} className="group flex gap-4 py-4 first:pt-0 sm:gap-5 sm:py-5">
                      <div className="img-zoom size-20 shrink-0 overflow-hidden rounded-2xl sm:size-28">
                        <Img src={a.image} alt={a.title} className="size-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="mb-1 flex flex-wrap items-center gap-x-2.5 text-[11.5px] text-ink-soft sm:mb-1.5 sm:gap-x-3 sm:text-xs">
                          <span className="font-bold text-brand">{a.category}</span>
                          <span>{formatDate(a.publishedAt)}</span>
                          <span>{toFa(a.readingMinutes)} دقیقه</span>
                        </div>
                        <h3 className="text-[15px] font-extrabold leading-7 transition-colors duration-200 group-hover:text-brand sm:text-[16.5px] sm:leading-8">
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
      <section className="pb-20 pt-14 sm:pb-4 sm:pt-20 lg:pt-24">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-brand/15 bg-gradient-to-br from-brand-tint via-white to-[#f1f6fd] sm:rounded-[32px]">
              <div className="blueprint pointer-events-none absolute inset-0 opacity-70" />
              <div className="relative grid items-center lg:grid-cols-[1.1fr_0.9fr]">
                <div className="p-6 sm:p-12 lg:p-16">
                  <Eyebrow>شروع همکاری</Eyebrow>
                  <h2 className="text-2xl font-black leading-[1.45] [text-wrap:balance] sm:text-4xl lg:text-[42px] lg:leading-[1.55]">
                    برای تجهیز حرفه‌ای کسب‌وکارتان آماده‌اید؟
                  </h2>
                  <p className="mt-3.5 max-w-xl text-[14.5px] leading-8 text-ink-soft sm:mt-5 sm:text-lg sm:leading-9">
                    برای انتخاب بهترین تجهیزات، دریافت مشاوره تخصصی و اطلاع از قیمت محصولات با
                    کارشناسان بازرگانی پیشتاز در ارتباط باشید.
                  </p>
                  <a
                    href={`tel:${SITE.phone}`}
                    dir="ltr"
                    className="mt-5 inline-block text-start text-2xl font-black tracking-wide text-brand sm:mt-7 sm:text-4xl"
                  >
                    {SITE.phoneDisplay}
                  </a>
                  <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3">
                    <ButtonLink href={`tel:${SITE.phone}`} className="w-full sm:w-auto">
                      <Phone className="size-4" />
                      تماس با کارشناسان فروش
                    </ButtonLink>
                    <ButtonLink href="/products" variant="secondary" className="w-full sm:w-auto">
                      مشاهده کاتالوگ محصولات
                    </ButtonLink>
                  </div>
                </div>
                <div className="relative h-56 sm:h-72 lg:h-full lg:min-h-[480px]">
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
