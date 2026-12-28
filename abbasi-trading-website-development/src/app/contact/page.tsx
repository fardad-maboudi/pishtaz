import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import InquiryForm from "@/components/InquiryForm";
import Reveal from "@/components/Reveal";
import { ArrowLeftIcon, ClockIcon, PhoneIcon, PinIcon, WhatsappIcon } from "@/components/Icons";
import { getCategories } from "@/lib/data";
import { phoneDisplay, phoneHref } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "تماس با ما",
  description:
    "تماس با بازرگانی پیشتاز؛ شماره تماس فروش، فرم درخواست مشاوره و استعلام قیمت تجهیزات تعمیرگاهی، کارواش، صافکاری و دیتیلینگ.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const categories = await getCategories();

  return (
    <>
      <section className="relative border-b border-line bg-card">
        <div className="grid-lines pointer-events-none absolute inset-0 h-48 opacity-30" aria-hidden="true" />
        <div className="shell relative py-10 lg:py-14">
          <Breadcrumbs items={[{ label: "تماس با ما" }]} />
          <h1 className="mt-4 text-[1.7rem] leading-[1.5] text-ink sm:text-[2.1rem]">
            با کارشناسان بازرگانی پیشتاز در ارتباط باشید
          </h1>
          <p className="mt-4 max-w-2xl text-[0.95rem] leading-9 text-ink-soft">
            برای انتخاب بهترین تجهیزات، دریافت مشاوره تخصصی و اطلاع از قیمت محصولات، با تیم فروش
            پیشتاز تماس بگیرید یا فرم درخواست را تکمیل کنید. درخواست‌های ثبت‌شده در اولین فرصت
            پیگیری می‌شوند.
          </p>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal className="card flex flex-col gap-5 p-6 sm:p-7">
              <a
                href={phoneHref}
                className="flex items-center justify-between gap-4 rounded-2xl bg-brand p-5 text-white transition-colors hover:bg-brand-600"
                dir="ltr"
              >
                <span className="flex flex-col items-end">
                  <span className="text-[0.72rem] opacity-90">شماره تماس فروش</span>
                  <span className="text-[1.25rem] font-extrabold">{phoneDisplay}</span>
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                  <PhoneIcon className="h-5 w-5" />
                </span>
              </a>

              <a
                href={`https://wa.me/98${"9116532415"}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost w-full"
              >
                <WhatsappIcon className="h-4.5 w-4.5 text-brand" />
                گفتگو در واتس‌اپ
              </a>

              <div className="flex flex-col divide-y divide-line border-t border-line pt-2">
                <div className="flex items-start gap-3 py-3">
                  <ClockIcon className="mt-1 h-4.5 w-4.5 shrink-0 text-brand" />
                  <div className="flex flex-col gap-1">
                    <span className="text-[0.85rem] font-bold text-ink">ساعات پاسخگویی</span>
                    <span className="text-[0.78rem] leading-7 text-ink-soft">
                      ساعات کاری مجموعه را کارشناسان فروش در نخستین تماس اعلام می‌کنند؛ درخواست‌های
                      ثبت‌شده در سایت نیز در اولین فرصت پیگیری می‌شوند.
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3 py-3">
                  <PinIcon className="mt-1 h-4.5 w-4.5 shrink-0 text-brand" />
                  <div className="flex flex-col gap-1">
                    <span className="text-[0.85rem] font-bold text-ink">آدرس و اطلاعات حضوری</span>
                    <span className="text-[0.78rem] leading-7 text-ink-soft">
                      نشانی دقیق مجموعه و امکان مراجعه حضوری، در تماس تلفنی یا پیام واتس‌اپ اعلام
                      می‌شود.
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-dashed border-line bg-canvas p-4">
                <p className="text-[0.78rem] leading-7 text-ink-soft">
                  نقشه موقعیت مکانی پس از تأیید نشانی رسمی مجموعه در این صفحه قرار می‌گیرد.
                </p>
              </div>
            </Reveal>

            <Reveal className="mt-6 card p-6" delay={80}>
              <h2 className="text-[0.95rem] font-extrabold text-ink">دسترسی سریع به حوزه‌ها</h2>
              <ul className="mt-4 flex flex-col divide-y divide-line">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={`/categories/${category.slug}`}
                      className="flex items-center justify-between gap-3 py-3 text-[0.85rem] font-bold text-ink transition-colors hover:text-brand"
                    >
                      {category.title}
                      <ArrowLeftIcon className="h-4 w-4 text-muted" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7" delay={60}>
            <InquiryForm
              source="contact"
              title="فرم تماس و درخواست مشاوره"
              description="اطلاعات خود را وارد کنید تا کارشناسان بازرگانی پیشتاز برای مشاوره تجهیزات، استعلام قیمت یا خدمات پس از فروش با شما تماس بگیرند."
            />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-mist/50 py-10">
        <div className="shell grid gap-6 sm:grid-cols-3">
          {[
            {
              title: "مشاوره پیش از خرید",
              text: "بررسی نیاز مجموعه و پیشنهاد تجهیزات متناسب با فعالیت و بودجه.",
            },
            {
              title: "استعلام قیمت محصولات",
              text: "اعلام شفاف قیمت و شرایط تأمین تجهیزات مورد نظر شما.",
            },
            {
              title: "خدمات و پشتیبانی",
              text: "پیگیری نصب، راه‌اندازی، قطعات یدکی و نگهداری دوره‌ای.",
            },
          ].map((item) => (
            <div key={item.title} className="card flex flex-col gap-2 p-5">
              <h2 className="text-[0.92rem] font-extrabold text-ink">{item.title}</h2>
              <p className="text-[0.8rem] leading-7 text-ink-soft">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
