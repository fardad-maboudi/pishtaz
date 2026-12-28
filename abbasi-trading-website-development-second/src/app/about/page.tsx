import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { ArrowLeftIcon, CheckIcon, PhoneIcon, ShieldIcon } from "@/components/Icons";
import { getCategories } from "@/lib/data";
import { phoneDisplay, phoneHref, toFa } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "درباره ما",
  description:
    "بازرگانی پیشتاز (بازرگانی عباسی) با بیش از دو دهه تجربه، تأمین‌کننده تجهیزات تعمیرگاهی، ماشین‌آلات نظافت صنعتی، ابزار صافکاری PDR و محصولات حرفه‌ای دیتیلینگ خودرو است.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    title: "دانش فنی پیش از فروش",
    text: "هر پیشنهاد تجهیز، بر اساس نوع فعالیت، حجم کار و زیرساخت مجموعه مشتری ارائه می‌شود؛ نه بر اساس پرفروش‌ترین گزینه.",
  },
  {
    title: "کیفیت و اصالت کالا",
    text: "تأمین محصولات از برندهای معتبر ایرانی و بین‌المللی با پایش کیفیت و هماهنگی با نیاز واقعی بازار.",
  },
  {
    title: "شفافیت در اطلاعات",
    text: "برای تجهیزات استعلامی، قیمت و شرایط تأمین به‌صورت شفاف و بدون اطلاعات ساختگی ارائه می‌شود.",
  },
  {
    title: "همراهی بلندمدت",
    text: "ارتباط با مشتری پس از خرید، در نصب، راه‌اندازی، تأمین قطعات یدکی و نگهداری دوره‌ای ادامه پیدا می‌کند.",
  },
  {
    title: "آموزش و انتقال دانش",
    text: "برای حوزه دیتیلینگ، آموزش حرفه‌ای و پشتیبانی پس از دوره در قالب آکادمی پیشتاز ارائه می‌شود.",
  },
  {
    title: "تعهد به رشد مشتری",
    text: "هدف ما نه فقط فروش تجهیزات، بلکه کمک به رشد و توسعه تعمیرگاه‌ها، کارواش‌ها و مراکز دیتیلینگ است.",
  },
];

const milestones = [
  {
    title: "آغاز فعالیت در تأمین تجهیزات خودرو",
    text: "ورود به بازار تجهیزات تعمیرگاهی و شکل‌گیری سبد تأمین بازرگانی عباسی.",
  },
  {
    title: "توسعه ماشین‌آلات نظافت صنعتی و کارواش",
    text: "افزایش تنوع پمپ‌های فشار قوی، جاروبرقی‌های صنعتی و تجهیزات مکمل کارواش.",
  },
  {
    title: "افزایش حوزه صافکاری بدون رنگ",
    text: "تأمین ابزارهای تخصصی PDR برای مراکز ترمیم بدنه و تکنسین‌های حرفه‌ای.",
  },
  {
    title: "راه‌اندازی آکادمی دیتیلینگ",
    text: "انتقال دانش فنی و عملی دیتیلینگ همراه با مدرک بین‌المللی مفرا ایتالیا.",
  },
];

export default async function AboutPage() {
  const categories = await getCategories();

  return (
    <>
      <section className="border-b border-line bg-card">
        <div className="shell grid items-center gap-10 py-10 lg:grid-cols-12 lg:py-16">
          <Reveal className="lg:col-span-6">
            <Breadcrumbs items={[{ label: "درباره ما" }]} />
            <span className="eyebrow mt-5 mb-3">بازرگانی عباسی — پیشتاز</span>
            <h1 className="text-[1.7rem] leading-[1.5] text-ink sm:text-[2.15rem]">
              بیش از دو دهه تجربه در مسیر تأمین تجهیزات تخصصی
            </h1>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-9 text-ink-soft">
              بازرگانی پیشتاز، تأمین‌کننده تخصصی تجهیزات تعمیرگاه خودرو، ماشین‌آلات نظافت صنعتی،
              ابزار صافکاری بدون رنگ و محصولات حرفه‌ای دیتیلینگ است. ما با ارائه محصولات باکیفیت از
              برندهای معتبر ایرانی و بین‌المللی، خدمات مشاوره تخصصی، فروش، نصب، آموزش و خدمات پس از
              فروش را به مشتریان ارائه می‌دهیم.
            </p>
            <p className="mt-4 max-w-xl text-[0.9rem] leading-9 text-ink-soft">
              هدف ما ارائه راهکارهای کامل برای تجهیز و توسعه تعمیرگاه‌ها، کارواش‌ها و مراکز دیتیلینگ
              و کمک به مشتریان برای انتخاب بهترین تجهیزات متناسب با نیاز و بودجه آنهاست.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/contact" className="btn btn-primary">
                تماس با کارشناسان پیشتاز
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
              <a href={phoneHref} className="btn btn-ghost" dir="ltr">
                <PhoneIcon className="h-4 w-4 text-brand" />
                {phoneDisplay}
              </a>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={100} blur>
            <div className="media relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-line shadow-soft">
              <Image
                src="/images/about.jpg"
                alt="انبار و نمایشگاه تجهیزات بازرگانی پیشتاز"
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
            eyebrow="حوزه‌های فعالیت"
            title="چهار حوزه تخصصی در یک مجموعه"
            description="پوشش کامل نیاز تجهیزات خودرو و صنعت، از ماشین‌آلات سنگین تا متریال مصرفی حرفه‌ای."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {categories.map((category, index) => (
              <Reveal key={category.slug} delay={(index % 2) * 80}>
                <Link
                  href={`/categories/${category.slug}`}
                  className="card group flex h-full flex-col gap-3 p-6 transition-colors hover:border-sky"
                >
                  <span className="text-[0.7rem] font-bold text-muted numeral">
                    {toFa(index + 1).padStart(2, "۰")}
                  </span>
                  <h3 className="text-[1.05rem] font-extrabold text-ink group-hover:text-brand">
                    {category.title}
                  </h3>
                  <p className="text-[0.85rem] leading-8 text-ink-soft">{category.intro}</p>
                  <span className="link-arrow mt-auto text-[0.8rem]">
                    مشاهده محصولات
                    <ArrowLeftIcon className="h-4 w-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-mist/50 py-12 lg:py-16">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="ارزش‌های کاری"
              title="اصولی که مسیر ما را می‌سازند"
              description="این اصول، معیار تصمیم‌گیری در مشاوره، تأمین و پشتیبانی مجموعه پیشتاز هستند."
            />
            <div className="mt-8 card flex items-start gap-3 p-5">
              <ShieldIcon className="mt-1 h-5 w-5 shrink-0 text-brand" />
              <p className="text-[0.85rem] leading-8 text-ink-soft">
                «تخصص، کیفیت و پشتیبانی حرفه‌ای؛ همراه شما برای یک انتخاب مطمئن.»
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <ul className="grid gap-4 sm:grid-cols-2">
              {values.map((value, index) => (
                <Reveal as="li" key={value.title} delay={(index % 2) * 70}>
                  <div className="card flex h-full flex-col gap-2 p-5">
                    <h3 className="flex items-center gap-2 text-[0.92rem] font-extrabold text-ink">
                      <CheckIcon className="h-4 w-4 text-brand" />
                      {value.title}
                    </h3>
                    <p className="text-[0.8rem] leading-7 text-ink-soft">{value.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="shell">
          <SectionHeading
            eyebrow="مسیر رشد"
            title="از تأمین تجهیزات تا آموزش تخصصی"
            description="گسترش تدریجی حوزه‌های فعالیت پیشتاز، بر اساس نیاز واقعی مشتریان حرفه‌ای."
          />
          <ol className="mt-10 grid gap-6 lg:grid-cols-4">
            {milestones.map((milestone, index) => (
              <Reveal as="li" key={milestone.title} delay={index * 90} className="relative">
                <div className="card flex h-full flex-col gap-3 p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand text-[0.9rem] font-extrabold text-white numeral">
                    {toFa(index + 1).padStart(2, "۰")}
                  </span>
                  <h3 className="text-[0.95rem] font-extrabold text-ink">{milestone.title}</h3>
                  <p className="text-[0.8rem] leading-7 text-ink-soft">{milestone.text}</p>
                </div>
                {index < milestones.length - 1 ? (
                  <span
                    className="absolute top-1/2 -left-3 hidden h-px w-6 bg-line lg:block"
                    aria-hidden="true"
                  />
                ) : null}
              </Reveal>
            ))}
          </ol>
          <p className="mt-8 text-[0.78rem] leading-7 text-muted">
            اطلاعات این بخش بر اساس معرفی رسمی مجموعه تنظیم شده است. برای دریافت اطلاعات تکمیلی
            سازمانی، با کارشناسان پیشتاز در ارتباط باشید.
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-gradient-to-bl from-brand-50 via-card to-mist py-12 lg:py-16">
        <div className="shell flex flex-col items-center gap-5 text-center">
          <h2 className="text-[1.4rem] text-ink sm:text-[1.8rem]">
            همراه حرفه‌ای کسب‌وکار شما، از نخستین مشاوره
          </h2>
          <p className="max-w-2xl text-[0.9rem] leading-9 text-ink-soft">
            اگر در حال راه‌اندازی تعمیرگاه، کارواش یا استودیو دیتیلینگ هستید، مسیر انتخاب تجهیزات را
            با مشاوره تخصصی پیشتاز کوتاه‌تر و مطمئن‌تر کنید.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact" className="btn btn-primary">
              دریافت مشاوره تخصصی
            </Link>
            <Link href="/products" className="btn btn-ghost">
              مشاهده محصولات
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
