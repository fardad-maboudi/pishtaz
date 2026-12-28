import type { Metadata } from "next";
import { Award, BookOpen, CheckCircle2, Monitor, Users, Wrench } from "lucide-react";
import Reveal from "@/components/Reveal";
import InquiryForm from "@/components/InquiryForm";
import { ButtonLink, Container, Img, PageHero, SectionHeading } from "@/components/ui";
import { toFa } from "@/lib/utils";

export const metadata: Metadata = {
  title: "آکادمی دیتیلینگ خودرو",
  description:
    "دوره‌های تخصصی دیتیلینگ خودرو در آکادمی پیشتاز؛ آموزش نظری و عملی پولیش، نانو سرامیک و ترمیم چراغ همراه با مدرک بین‌المللی مفرا ایتالیا.",
  alternates: { canonical: "/academy" },
};

const MODULES = [
  { t: "شناخت ساختار رنگ خودرو", d: "لایه‌های رنگ، عیوب رایج و اصول ارزیابی سطح." },
  { t: "متریال‌شناسی پولیش، پد و پوشش‌های محافظ", d: "آشنایی با انواع پولیش، پد و پوشش و انتخاب درست متریال." },
  { t: "آموزش کار با دستگاه‌های پولیش", d: "کار با دستگاه‌های پولیش و تکنیک‌های صحیح استفاده." },
  { t: "پولیش و احیای چندمرحله‌ای رنگ", d: "اجرای عملی پولیش در مراحل زبر، نرم و نهایی." },
  { t: "صفرشویی موتور و کابین", d: "اصول شستشو و آماده‌سازی موتور و فضای داخلی خودرو." },
  { t: "اجرای پوشش نانو سرامیک", d: "آماده‌سازی سطح و اجرای پوشش نانو سرامیک روی بدنه." },
  { t: "ترمیم و شفاف‌سازی چراغ خودرو", d: "رفع ماتی و ترمیم چراغ با تجهیزات مخصوص." },
];

export default function AcademyPage() {
  return (
    <>
      <PageHero
        eyebrow="آکادمی دیتیلینگ پیشتاز"
        title="از علاقه تا تخصص؛ مسیر حرفه‌ای شدن در دیتیلینگ خودرو"
        text="با شرکت در دوره‌های تخصصی دیتیلینگ، دانش فنی و مهارت عملی خود را ارتقا دهید و با دریافت مدرک بین‌المللی مفرا ایتالیا، مسیر حرفه‌ای خود را آغاز کنید."
        image="/img/polish-a.jpg"
        crumbs={[{ label: "خانه", href: "/" }, { label: "آکادمی" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#register">ثبت‌نام و دریافت اطلاعات دوره</ButtonLink>
          <ButtonLink href="#modules" variant="secondary">سرفصل‌ها</ButtonLink>
        </div>
      </PageHero>

      <section className="py-20">
        <Container className="grid gap-6 md:grid-cols-3">
          {[
            { i: BookOpen, t: "آموزش نظری", d: "آشنایی با ساختار رنگ، متریال و اصول فنی پولیش و پوشش‌های محافظ." },
            { i: Wrench, t: "کارگاه عملی", d: "تمرین عملی با دستگاه‌های پولیش، نانو سرامیک و تجهیزات ترمیم چراغ." },
            { i: Award, t: "مدرک بین‌المللی", d: "امکان دریافت مدرک بین‌المللی مفرا ایتالیا پس از دوره." },
          ].map((x, i) => (
            <Reveal key={x.t} delay={i * 90}>
              <div className="h-full rounded-3xl border border-line bg-white p-8">
                <span className="grid size-14 place-items-center rounded-2xl bg-brand-tint text-brand">
                  <x.i className="size-7" />
                </span>
                <h2 className="mt-5 text-xl font-extrabold">{x.t}</h2>
                <p className="mt-2 leading-8 text-ink-soft">{x.d}</p>
              </div>
            </Reveal>
          ))}
        </Container>
      </section>

      <section id="modules" className="scroll-mt-40 border-y border-line bg-white py-20">
        <Container className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-40 lg:self-start">
            <SectionHeading
              eyebrow="سرفصل‌های آموزشی"
              title="هفت محور اصلی آموزش"
              text="سرفصل‌ها از شناخت رنگ تا اجرای پوشش و ترمیم چراغ، مسیر کامل کار در یک استودیوی دیتیلینگ را پوشش می‌دهند."
            />
            <Img src="/img/ceramic.jpg" alt="اجرای پوشش نانو سرامیک" className="mt-8 aspect-[4/3] w-full rounded-3xl object-cover" />
          </div>
          <ol className="divide-y divide-line border-y border-line">
            {MODULES.map((m, i) => (
              <Reveal key={m.t} delay={i * 50}>
                <li className="flex gap-5 py-6">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand text-sm font-black text-white">
                    {toFa(i + 1)}
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold">{m.t}</h3>
                    <p className="mt-1 text-sm leading-8 text-ink-soft">{m.d}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="مزایا برای هنرجویان"
              title="پشتیبانی پس از دوره، همراه شما می‌ماند"
            />
            <ul className="mt-8 space-y-4">
              {[
                "ترکیب آموزش نظری و تمرین عملی",
                "امکان دریافت مدرک بین‌المللی مفرا ایتالیا",
                "پشتیبانی آنلاین پس از پایان دوره",
                "پشتیبانی حضوری پس از پایان دوره",
                "آشنایی با تجهیزات و متریال حرفه‌ای دیتیلینگ",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-[17px] font-medium leading-8">
                  <CheckCircle2 className="mt-1.5 size-5 shrink-0 text-brand" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-tint px-4 py-2 text-sm font-bold text-brand">
                <Monitor className="size-4" /> آنلاین
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-tint px-4 py-2 text-sm font-bold text-brand">
                <Users className="size-4" /> حضوری
              </span>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="grid grid-cols-2 gap-4">
              <Img src="/img/polish-hands.jpg" alt="کار عملی با دستگاه پولیش" className="aspect-[3/4] w-full rounded-3xl object-cover" />
              <Img src="/img/polish-b.jpg" alt="پولیش بدنه خودرو" className="mt-10 aspect-[3/4] w-full rounded-3xl object-cover" />
            </div>
          </Reveal>
        </Container>
      </section>

      <section id="register" className="scroll-mt-40 border-t border-line bg-white py-20">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="ثبت‌نام و مشاوره"
            title="برای اطلاع از زمان‌بندی و شرایط دوره‌ها درخواست ثبت کنید"
            text="زمان‌بندی، هزینه و ظرفیت دوره‌ها توسط کارشناسان آکادمی اعلام می‌شود."
          />
          <div className="rounded-3xl border border-line bg-bg p-6 sm:p-8">
            <InquiryForm
              id="academy-form"
              type="academy"
              defaultSubject="academy"
              defaultInterest="دوره دیتیلینگ خودرو"
              interestLabel="دوره مورد نظر"
              source="/academy"
              submitLabel="ثبت درخواست"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
