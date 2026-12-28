import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import InquiryForm from "@/components/InquiryForm";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import {
  ArrowLeftIcon,
  CheckIcon,
  GraduationIcon,
  PhoneIcon,
  SparkIcon,
  SupportIcon,
  WrenchIcon,
} from "@/components/Icons";
import { phoneDisplay, phoneHref, toFa } from "@/lib/format";

export const metadata: Metadata = {
  title: "آکادمی آموزش دیتیلینگ",
  description:
    "دوره‌های تخصصی دیتیلینگ خودرو در آکادمی پیشتاز؛ آموزش تئوری و کارگاه عملی پولیش، احیا و اجرای پوشش نانو سرامیک همراه با مدرک بین‌المللی مفرا ایتالیا.",
  alternates: { canonical: "/academy" },
};

const modules = [
  {
    title: "شناخت ساختار رنگ خودرو",
    text: "آشنایی با لایه‌های رنگ، پوشش‌های کارخانه‌ای و عوامل آسیب‌رسان به سطح.",
  },
  {
    title: "متریال‌شناسی پولیش، پد و پوشش‌های محافظ",
    text: "شناخت تفاوت پولیش‌ها، پدها و پوشش‌های محافظ و انتخاب ترکیب درست در هر مرحله.",
  },
  {
    title: "آموزش کار با دستگاه‌های پولیش",
    text: "کنترل سرعت، فشار و زاویه دستگاه؛ تفاوت کار با روتاری و اوربیتال.",
  },
  {
    title: "پولیش و احیای چندمرحله‌ای رنگ",
    text: "ترتیب مراحل زبر، نرم و نهایی و ارزیابی نتیجه در هر گام.",
  },
  {
    title: "صفرشویی موتور و کابین",
    text: "فرآیند ایمن شستشوی موتور، تمیزکاری نقاط حساس و نظافت کامل کابین.",
  },
  {
    title: "اجرای پوشش نانو سرامیک",
    text: "آماده‌سازی سطح، اجرای پوشش و مدیریت شرایط محیطی و زمان پخت.",
  },
  {
    title: "ترمیم و شفاف‌سازی چراغ خودرو",
    text: "فرآیند چندمرحله‌ای رفع ماتی و زردی چراغ و محافظت نهایی.",
  },
];

const benefits = [
  "آموزش ترکیبی تئوری و عمل روی خودروهای واقعی",
  "دسترسی به متریال و تجهیزات حرفه‌ای در حین دوره",
  "دریافت مدرک بین‌المللی مفرا ایتالیا پس از پایان دوره",
  "پشتیبانی آنلاین پس از دوره برای رفع پرسش‌های فنی",
  "همراهی حضوری در مراحل ابتدایی فعالیت حرفه‌ای",
  "معرفی به بازار کار و شبکه مشتریان پیشتاز",
];

const faqs = [
  {
    q: "این دوره برای چه کسانی مناسب است؟",
    a: "افرادی که قصد ورود حرفه‌ای به حوزه دیتیلینگ خودرو دارند، تکنسین‌های تعمیرگاه بدنه که می‌خواهند خدمت دیتیلینگ را به مجموعه خود اضافه کنند و فعالان کارواش که به دنبال ارتقای سطح خدمات هستند.",
  },
  {
    q: "ساختار دوره به چه شکل است؟",
    a: "دوره شامل بخش تئوری (شناخت رنگ و متریال) و بخش عملی (کار با دستگاه پولیش و اجرای پوشش) است. سرفصل‌ها در بخش بالای همین صفحه فهرست شده‌اند.",
  },
  {
    q: "پس از پایان دوره چه پشتیبانی دریافت می‌کنم؟",
        a: "پشتیبانی آنلاین و حضوری برای رفع پرسش‌های فنی و همراهی در پروژه‌های واقعی در دسترس دانشجویان قرار می‌گیرد.",
  },
  {
    q: "شرایط ثبت‌نام و هزینه دوره چگونه اعلام می‌شود؟",
    a: "شرایط، زمان‌بندی و هزینه دوره‌ها به‌صورت استعلامی و از طریق کارشناسان آموزش پیشتاز اعلام می‌شود.",
  },
];

export default function AcademyPage() {
  return (
    <>
      <section className="border-b border-line bg-card">
        <div className="shell grid items-center gap-10 py-10 lg:grid-cols-12 lg:py-16">
          <Reveal className="lg:col-span-6">
            <Breadcrumbs items={[{ label: "آکادمی آموزش دیتیلینگ" }]} />
            <span className="eyebrow mt-5 mb-3">آکادمی دیتیلینگ پیشتاز</span>
            <h1 className="text-[1.7rem] leading-[1.5] text-ink sm:text-[2.15rem]">
              از علاقه تا تخصص؛ مسیر حرفه‌ای شدن در دیتیلینگ خودرو
            </h1>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-9 text-ink-soft">
              مهارت حرفه‌ای، آینده‌ای درخشان در دنیای دیتیلینگ. با شرکت در دوره‌های تخصصی دیتیلینگ
              خودرو، دانش فنی و مهارت عملی خود را ارتقا دهید و با دریافت مدرک بین‌المللی مفرا ایتالیا،
              مسیر حرفه‌ای خود را آغاز کنید.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="#register" className="btn btn-primary">
                ثبت درخواست شرکت در دوره
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
              <a href={phoneHref} className="btn btn-ghost" dir="ltr">
                <PhoneIcon className="h-4 w-4 text-brand" />
                {phoneDisplay}
              </a>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={100} blur>
            <div className="relative">
              <div className="media relative aspect-[16/11] w-full overflow-hidden rounded-3xl border border-line shadow-soft">
                <Image
                  src="/images/academy.jpg"
                  alt="استودیو آموزش حرفه‌ای دیتیلینگ خودرو"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="card absolute bottom-5 right-5 flex items-center gap-3 p-4 shadow-soft">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white">
                  <GraduationIcon className="h-5 w-5" />
                </span>
                <span className="flex flex-col">
                  <span className="text-[0.85rem] font-extrabold text-ink">مدرک بین‌المللی</span>
                  <span className="text-[0.7rem] text-ink-soft">مفرا ایتالیا</span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="shell grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="card flex h-full flex-col gap-4 p-6 sm:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand">
                <GraduationIcon className="h-6 w-6" />
              </span>
              <h2 className="text-[1.15rem] font-extrabold text-ink">بخش تئوری</h2>
              <p className="text-[0.88rem] leading-9 text-ink-soft">
                پایه یک کار حرفه‌ای، شناخت درست مواد و سطوح است. در بخش تئوری دوره، ساختار رنگ خودرو،
                متریال‌شناسی پولیش و پد، شناخت پوشش‌های محافظ و منطق انتخاب ترکیب مناسب در هر مرحله
                آموزش داده می‌شود.
              </p>
            </article>
          </Reveal>

          <Reveal delay={80}>
            <article className="card flex h-full flex-col gap-4 p-6 sm:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand">
                <WrenchIcon className="h-6 w-6" />
              </span>
              <h2 className="text-[1.15rem] font-extrabold text-ink">کارگاه عملی</h2>
              <p className="text-[0.88rem] leading-9 text-ink-soft">
                بخش عملی دوره روی خودروهای واقعی و با تجهیزات حرفه‌ای انجام می‌شود؛ از کار با دستگاه
                پولیش و کنترل فشار تا اجرای پوشش نانو سرامیک و ترمیم چراغ. هدف، خروج از کلاس با مهارت
                قابل ارائه به مشتری است.
              </p>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-mist/50 py-12 lg:py-16">
        <div className="shell">
          <SectionHeading
            eyebrow="سرفصل‌های آموزشی"
            title="ما در دوره یاد می‌گیرید"
            description="سرفصل‌ها به‌گونه‌ای تنظیم شده‌اند که از مبانی تا اجرای حرفه‌ای یک پروژه کامل را پوشش دهند."
          />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((module, index) => (
              <Reveal as="li" key={module.title} delay={(index % 3) * 70}>
                <div className="card flex h-full flex-col gap-3 p-6">
                  <span className="text-[1.5rem] font-extrabold text-mist numeral">
                    {toFa(index + 1).padStart(2, "۰")}
                  </span>
                  <h3 className="text-[0.98rem] font-extrabold text-ink">{module.title}</h3>
                  <p className="text-[0.82rem] leading-7 text-ink-soft">{module.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="مزیت‌های دوره"
              title="چرا آکادمی پیشتاز؟"
              description="ترکیب دانش فنی، تمرین عملی و پشتیبانی پس از دوره؛ همان چیزی که در بازار کار واقعی لازم است."
            />
            <div className="media relative mt-8 aspect-[4/3] w-full overflow-hidden rounded-3xl border border-line shadow-soft">
              <Image
                src="/images/cat-detailing.jpg"
                alt="اجرای عملی پولیش و پوشش در استودیو دیتیلینگ"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <ul className="grid gap-3 sm:grid-cols-2">
              {benefits.map((benefit, index) => (
                <Reveal as="li" key={benefit} delay={(index % 2) * 60}>
                  <div className="card flex h-full items-start gap-2.5 p-4">
                    <CheckIcon className="mt-1.5 h-4 w-4 shrink-0 text-brand" />
                    <span className="text-[0.82rem] leading-7 text-ink-soft">{benefit}</span>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal className="mt-6 card flex flex-col gap-3 p-6">
              <h3 className="flex items-center gap-2 text-[1rem] font-extrabold text-ink">
                <SupportIcon className="h-5 w-5 text-brand" />
                پشتیبانی پس از پایان دوره
              </h3>
              <p className="text-[0.85rem] leading-9 text-ink-soft">
                پایان دوره، پایان همراهی نیست. دانشجویان آکادمی پیشتاز برای رفع پرسش‌های فنی و بررسی
                پروژه‌های واقعی، از پشتیبانی آنلاین و در موارد لازم همراهی حضوری بهره‌مند می‌شوند.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="register" className="scroll-mt-28 border-y border-line bg-mist/50 py-12 lg:py-16">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="ثبت‌نام"
              title="درخواست شرکت در دوره‌های آموزشی"
              description="فرم را تکمیل کنید تا کارشناسان آکادمی پیشتاز برای اعلام زمان‌بندی، شرایط و هزینه دوره با شما تماس بگیرند."
            />
            <ul className="mt-6 flex flex-col gap-3">
              {faqs.map((faq) => (
                <li key={faq.q} className="card flex flex-col gap-2 p-5">
                  <h3 className="flex items-start gap-2 text-[0.9rem] font-extrabold text-ink">
                    <SparkIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    {faq.q}
                  </h3>
                  <p className="text-[0.8rem] leading-7 text-ink-soft">{faq.a}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={80}>
            <InquiryForm
              source="academy"
              subject="دوره‌های آموزشی دیتیلینگ"
              title="فرم ثبت‌نام و مشاوره دوره"
              description="سطح تجربه فعلی و هدف شما از شرکت در دوره را در توضیحات بنویسید."
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
