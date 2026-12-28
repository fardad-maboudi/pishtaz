import type { Metadata } from "next";
import { Clock, Globe, MapPin, MessageCircle, Phone } from "lucide-react";
import InquiryForm from "@/components/InquiryForm";
import { Container, PageHero } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "تماس با ما",
  description:
    "تماس با کارشناسان فروش بازرگانی پیشتاز، ثبت درخواست مشاوره و استعلام قیمت تجهیزات تعمیرگاهی، کارواش، PDR و دیتیلینگ. تلفن: ۰۹۱۱۶۵۳۲۴۱۵",
  alternates: { canonical: "/contact" },
};

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function ContactPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const subject = one(sp.subject);
  const interest = one(sp.interest)?.slice(0, 150) ?? "";

  return (
    <>
      <PageHero
        eyebrow="تماس با پیشتاز"
        title="با کارشناسان فروش پیشتاز در ارتباط باشید"
        text="برای استعلام قیمت، انتخاب تجهیزات یا دریافت مشاوره راه‌اندازی کسب‌وکار، تماس بگیرید یا فرم زیر را تکمیل کنید."
        crumbs={[{ label: "خانه", href: "/" }, { label: "تماس با ما" }]}
      />
      <Container className="grid gap-10 py-16 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-4">
          <a
            href={`tel:${SITE.phone}`}
            className="group flex items-center gap-5 rounded-3xl border border-brand/20 bg-brand-tint p-6 transition hover:border-brand"
          >
            <span className="grid size-14 place-items-center rounded-2xl bg-brand text-white">
              <Phone className="size-6" />
            </span>
            <span>
              <span className="block text-sm text-ink-soft">تلفن فروش و مشاوره</span>
              <span dir="ltr" className="block text-start text-2xl font-black tracking-wide text-brand">
                {SITE.phoneDisplay}
              </span>
            </span>
          </a>

          <div className="rounded-3xl border border-line bg-white p-6">
            <ul className="space-y-5">
              <li className="flex gap-4">
                <MessageCircle className="mt-1 size-5 shrink-0 text-brand" />
                <div>
                  <p className="font-bold">پیام‌رسان</p>
                  <a
                    href={SITE.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-brand hover:underline"
                  >
                    ارسال پیام در واتساپ
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <MapPin className="mt-1 size-5 shrink-0 text-brand" />
                <div>
                  <p className="font-bold">آدرس</p>
                  <p className="text-sm leading-7 text-ink-soft">
                    آدرس رسمی پس از تأیید نهایی در این بخش درج می‌شود.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-1 size-5 shrink-0 text-brand" />
                <div>
                  <p className="font-bold">ساعات کاری</p>
                  <p className="text-sm leading-7 text-ink-soft">پس از تأیید نهایی اعلام می‌شود.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Globe className="mt-1 size-5 shrink-0 text-brand" />
                <div>
                  <p className="font-bold">وب‌سایت</p>
                  <a href="https://pishtaz.co" target="_blank" rel="noopener noreferrer" dir="ltr" className="text-sm text-brand hover:underline">
                    pishtaz.co
                  </a>
                </div>
              </li>
            </ul>
          </div>

          <div className="grid h-44 place-items-center rounded-3xl border border-dashed border-line bg-white p-6 text-center">
            <div>
              <MapPin className="mx-auto mb-2 size-7 text-accent" />
              <p className="text-sm leading-7 text-ink-soft">
                نقشه پس از تأیید موقعیت دقیق کسب‌وکار در این بخش نمایش داده می‌شود.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-line bg-white p-6 shadow-[0_30px_60px_-45px_rgba(32,42,53,0.35)] sm:p-10">
          <h2 className="text-2xl font-black">فرم درخواست مشاوره و استعلام</h2>
          <p className="mb-7 mt-2 text-sm leading-7 text-ink-soft">
            فیلدهای ستاره‌دار الزامی هستند. معمولاً در اولین فرصت با شما تماس گرفته می‌شود.
          </p>
          <InquiryForm
            id="contact-form"
            type="contact"
            defaultSubject={subject}
            defaultInterest={interest}
            source="/contact"
          />
        </div>
      </Container>
    </>
  );
}
