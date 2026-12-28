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
  GearIcon,
  PhoneIcon,
  SupportIcon,
  TruckIcon,
  WrenchIcon,
} from "@/components/Icons";
import { phoneDisplay, phoneHref, toFa } from "@/lib/format";

export const metadata: Metadata = {
  title: "خدمات و پشتیبانی پس از فروش",
  description:
    "خدمات بازرگانی پیشتاز شامل مشاوره تخصصی پیش از خرید، انتخاب تجهیزات، نصب و راه‌اندازی، تأمین قطعات یدکی، سرویس دوره‌ای و پشتیبانی پس از فروش.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    icon: SupportIcon,
    title: "مشاوره تخصصی پیش از خرید",
    summary:
      "بررسی نوع فعالیت، حجم کار روزانه، فضای موجود و زیرساخت برق مجموعه برای رسیدن به فهرست تجهیزات درست.",
    points: [
      "تحلیل نیاز واقعی به‌جای پیشنهاد مبتنی بر پرفروش‌ترین گزینه",
      "بررسی تک فاز یا سه فاز بودن برق مجموعه",
      "تخمین ظرفیت لازم برای جک، کمپرسور و پمپ شستشو",
    ],
  },
  {
    icon: GearIcon,
    title: "انتخاب تجهیزات متناسب با بودجه",
    summary:
      "ارائه چند سناریوی تجهیز با سطوح مختلف سرمایه‌گذاری، برای تعمیرگاه، کارواش، مرکز PDR یا استودیو دیتیلینگ.",
    points: [
      "تفکیک تجهیزات ضروری از تجهیزات مکمل",
      "برنامه خرید مرحله‌ای برای فاز رشد مجموعه",
      "تطبیق برند و کیفیت با انتظار کاربری مشتری",
    ],
  },
  {
    icon: WrenchIcon,
    title: "نصب و راه‌اندازی تجهیزات",
    summary:
      "نصب، تنظیم و تحویل تجهیزات آماده به کار توسط تکنسین‌های متخصص و آموزش‌دیده.",
    points: [
      "بررسی کف، فضا و شرایط نصب پیش از عملیات",
      "تنظیم و تست عملکرد پس از نصب",
      "آموزش نکات کاربردی به اپراتور مجموعه",
    ],
  },
  {
    icon: TruckIcon,
    title: "تأمین قطعات یدکی",
    summary:
      "دسترسی به قطعات یدکی تجهیزات عرضه‌شده برای تداوم کار مجموعه شما و کاهش زمان توقف.",
    points: [
      "شناسایی دقیق قطعه مورد نیاز بر اساس مدل تجهیزات",
      "اطلاع از شرایط و زمان تأمین پیش از سفارش",
      "هماهنگی تعمیر و تعویض قطعات",
    ],
  },
  {
    icon: CheckIcon,
    title: "سرویس و نگهداری دوره‌ای",
    summary:
      "برنامه نگهداری پیشگیرانه برای تجهیزات پرکارکرد و کاهش ریسک توقف ناخواسته خط کار.",
    points: [
      "بازرسی دوره‌ای تجهیزات پرکارکرد",
      "پاک‌سازی و تنظیم مجدد پس از دوره استفاده",
      "ثبت تاریخچه سرویس تجهیزات مجموعه",
    ],
  },
  {
    icon: SupportIcon,
    title: "پشتیبانی پس از فروش",
    summary:
      "پاسخگویی فنی و پیگیری مشکلات کاربردی در طول دوره استفاده از تجهیزات.",
    points: [
      "پشتیبانی تلفنی و پیگیری درخواست‌ها",
      "راهنمایی کاربردی برای بهره‌برداری بهینه",
      "هماهنگی سرویس در محل مجموعه مشتری",
    ],
  },
];

const steps = [
  { title: "ثبت درخواست", text: "تماس تلفنی یا ثبت فرم مشاوره در سایت." },
  { title: "بررسی نیاز", text: "ارزیابی نوع فعالیت، حجم کار و زیرساخت مجموعه." },
  { title: "پیشنهاد تجهیزات", text: "ارائه لیست پیشنهادی و شرایط تأمین." },
  { title: "تأمین و تحویل", text: "تأمین تجهیزات و هماهنگی تحویل." },
  { title: "نصب و راه‌اندازی", text: "نصب، تنظیم و آموزش نکات کاربردی." },
  { title: "پشتیبانی مستمر", text: "پیگیری پس از فروش و نگهداری دوره‌ای." },
];

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-line bg-card">
        <div className="shell grid items-center gap-10 py-10 lg:grid-cols-12 lg:py-16">
          <Reveal className="lg:col-span-6">
            <Breadcrumbs items={[{ label: "خدمات و پشتیبانی" }]} />
            <span className="eyebrow mt-5 mb-3">اکوسیستم خدمات پیشتاز</span>
            <h1 className="text-[1.7rem] leading-[1.5] text-ink sm:text-[2.1rem]">
              تجهیزات حرفه‌ای، همراه با خدمات حرفه‌ای
            </h1>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-9 text-ink-soft">
              بازرگانی پیشتاز تنها تجهیزات عرضه نمی‌کند. از نخستین مشاوره تا نصب، راه‌اندازی، تأمین
              قطعات یدکی و نگهداری دوره‌ای، یک تیم فنی در کنار مجموعه شما باقی می‌ماند.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href={phoneHref} className="btn btn-primary" dir="ltr">
                <PhoneIcon className="h-4 w-4" />
                {phoneDisplay}
              </a>
              <Link href="/contact" className="btn btn-ghost">
                ثبت درخواست خدمات
              </Link>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={100} blur>
            <div className="media relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-line shadow-soft">
              <Image
                src="/images/services.jpg"
                alt="خدمات نصب و راه‌اندازی تجهیزات صنعتی"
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
            eyebrow="خدمات"
            title="شش خدمت اصلی بازرگانی پیشتاز"
            description="هر خدمت، بخشی از مسیر تجهیز و تداوم کار مجموعه شما را پوشش می‌دهد."
          />
          <div className="mt-10 flex flex-col gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              const alternate = index % 2 === 1;
              return (
                <Reveal key={service.title} delay={60}>
                  <article className="card grid gap-6 overflow-hidden p-6 sm:p-8 lg:grid-cols-12">
                    <div className={`lg:col-span-7 ${alternate ? "lg:order-2" : ""}`}>
                      <div className="flex items-center gap-3">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand">
                          <Icon className="h-6 w-6" />
                        </span>
                        <h2 className="text-[1.05rem] font-extrabold text-ink sm:text-[1.2rem]">
                          {service.title}
                        </h2>
                      </div>
                      <p className="mt-4 text-[0.9rem] leading-9 text-ink-soft">{service.summary}</p>
                      <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                        {service.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-[0.82rem] leading-7 text-ink-soft"
                          >
                            <CheckIcon className="mt-1.5 h-4 w-4 shrink-0 text-brand" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div
                      className={`lg:col-span-5 ${alternate ? "lg:order-1" : ""}`}
                    >
                      <div className="media relative h-48 w-full overflow-hidden rounded-2xl border border-line lg:h-full lg:min-h-[15rem]">
                        <Image
                          src={
                            index % 3 === 0
                              ? "/images/services.jpg"
                              : index % 3 === 1
                                ? "/images/cat-workshop.jpg"
                                : "/images/cta.jpg"
                          }
                          alt={service.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 35vw"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-mist/50 py-12 lg:py-16">
        <div className="shell">
          <SectionHeading
            eyebrow="فرآیند همکاری"
            title="مسیر کار با پیشتاز"
            description="از نخستین تماس تا پشتیبانی مستمر؛ مسیری روشن و قابل پیگیری."
          />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal as="li" key={step.title} delay={(index % 3) * 70}>
                <div className="card flex h-full items-start gap-4 p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line text-[0.85rem] font-extrabold text-brand numeral">
                    {toFa(index + 1).padStart(2, "۰")}
                  </span>
                  <span className="flex flex-col gap-1.5">
                    <span className="text-[0.92rem] font-extrabold text-ink">{step.title}</span>
                    <span className="text-[0.8rem] leading-7 text-ink-soft">{step.text}</span>
                  </span>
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
              eyebrow="درخواست خدمات"
              title="برای دریافت خدمات با ما در ارتباط باشید"
              description="فرم روبه‌رو را تکمیل کنید تا کارشناسان پیشتاز برای هماهنگی مشاوره، نصب، قطعات یدکی یا سرویس با شما تماس بگیرند."
            />
            <div className="mt-6 card flex flex-col gap-3 p-5">
              <a href={phoneHref} className="btn btn-primary w-full" dir="ltr">
                <PhoneIcon className="h-4 w-4" />
                {phoneDisplay}
              </a>
              <p className="text-[0.78rem] leading-7 text-ink-soft">
                پاسخگویی تلفنی در ساعات کاری مجموعه انجام می‌شود؛ در غیر این صورت درخواست شما در فرم
                ثبت و پیگیری می‌شود.
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={80}>
            <InquiryForm
              source="services"
              subject="خدمات نصب و راه‌اندازی"
              title="فرم درخواست خدمات فنی"
              description="نوع خدمت مورد نیاز و تجهیزات مرتبط را در فرم زیر مشخص کنید."
            />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-card py-12">
        <div className="shell flex flex-wrap items-center justify-between gap-4">
          <p className="text-[0.85rem] leading-8 text-ink-soft">
            برای اطلاع از شرایط و هزینه هر خدمت، با کارشناسان فروش در ارتباط باشید؛ اطلاعات به‌صورت
            استعلامی و شفاف ارائه می‌شود.
          </p>
          <Link href="/products" className="btn btn-ghost">
            مشاهده تجهیزات
            <ArrowLeftIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
