import type { Metadata } from "next";
import { Award, Handshake, Headset, ShieldCheck, Wrench, Users } from "lucide-react";
import Reveal from "@/components/Reveal";
import {
  ButtonLink,
  Container,
  CtaBand,
  Eyebrow,
  Img,
  PageHero,
  SectionHeading,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "درباره ما",
  description:
    "بازرگانی عباسی (پیشتاز)؛ بیش از دو دهه تجربه در تأمین تجهیزات تعمیرگاهی، ماشین‌آلات نظافت صنعتی، ابزار PDR و محصولات دیتیلینگ خودرو.",
  alternates: { canonical: "/about" },
};

const POINTS = [
  { i: Award, t: "بیش از ۲۰ سال تجربه", d: "بیش از دو دهه فعالیت در تأمین تجهیزات تخصصی خودرو و صنعت." },
  { i: Handshake, t: "همکاری با تولیدکنندگان معتبر", d: "همکاری با تولیدکنندگان و برندهای معتبر ایرانی و بین‌المللی." },
  { i: Headset, t: "مشاوره حرفه‌ای", d: "راهنمایی برای انتخاب تجهیزات متناسب با نیاز و بودجه هر مجموعه." },
  { i: ShieldCheck, t: "تخصص فنی", d: "شناخت فنی تجهیزات و کاربرد آن‌ها در تعمیرگاه، کارواش، PDR و دیتیلینگ." },
  { i: Wrench, t: "نصب و خدمات پس از فروش", d: "نصب، راه‌اندازی، تأمین قطعات یدکی، سرویس و پشتیبانی." },
  { i: Users, t: "تعهد به کیفیت و رضایت", d: "تعهد به کیفیت محصولات و رضایت مشتریان در همه مراحل همکاری." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="درباره پیشتاز"
        title="بیش از دو دهه تجربه در مسیر تأمین تجهیزات تخصصی"
        text="بازرگانی عباسی (پیشتاز) تأمین‌کننده تخصصی تجهیزات تعمیرگاهی، ماشین‌آلات نظافت صنعتی، ابزار صافکاری PDR و محصولات حرفه‌ای دیتیلینگ خودرو است."
        image="/img/workshop-hall.jpg"
        crumbs={[{ label: "خانه", href: "/" }, { label: "درباره ما" }]}
      />

      <section className="py-24">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <Eyebrow>داستان ما</Eyebrow>
            <h2 className="text-3xl font-black leading-[1.6] sm:text-4xl">
              همراه حرفه‌ای تعمیرگاه‌ها، کارواش‌ها و استودیوهای دیتیلینگ
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="space-y-5 text-[17px] leading-10 text-ink-soft">
              <p>
                پیشتاز با تکیه بر بیش از بیست سال تجربه، تجهیزات مورد نیاز کسب‌وکارهای خودرویی
                و صنعتی را از تولیدکنندگان معتبر ایرانی و بین‌المللی تأمین می‌کند. کار ما فقط
                عرضه دستگاه نیست؛ با مشاوره پیش از خرید شروع می‌شود و با نصب، راه‌اندازی و
                پشتیبانی ادامه پیدا می‌کند.
              </p>
              <p>
                مجموعه محصولات ما چهار حوزه اصلی را پوشش می‌دهد: تجهیزات تعمیرگاهی، تجهیزات
                نظافتی و کارواش، ابزار و دستگاه‌های صافکاری PDR و محصولات دیتیلینگ خودرو. در
                کنار آن، آکادمی دیتیلینگ پیشتاز مسیر آموزش حرفه‌ای این رشته را فراهم می‌کند.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="ارزش‌های ما" title="آنچه پیشتاز را متمایز می‌کند" />
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {POINTS.map((p, i) => (
              <Reveal key={p.t} delay={(i % 3) * 80}>
                <div className="h-full bg-white p-8 transition hover:bg-brand-tint/40">
                  <span className="grid size-12 place-items-center rounded-xl bg-brand-tint text-brand">
                    <p.i className="size-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold">{p.t}</h3>
                  <p className="mt-2 text-sm leading-8 text-ink-soft">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              <Img src="/img/lift-suv.jpg" alt="تجهیزات تعمیرگاهی" className="aspect-[3/4] w-full rounded-3xl object-cover" />
              <Img src="/img/wash-wheel.jpg" alt="تجهیزات کارواش" className="mt-10 aspect-[3/4] w-full rounded-3xl object-cover" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading
              eyebrow="حوزه‌های فعالیت"
              title="چهار حوزه تخصصی، یک شریک حرفه‌ای"
              text="در هر حوزه، کارشناسان پیشتاز به شما کمک می‌کنند تجهیزات را بر اساس نیاز واقعی کسب‌وکار انتخاب کنید."
            />
            <ul className="mt-8 space-y-3 font-bold">
              {["تجهیزات تعمیرگاهی", "تجهیزات نظافتی و کارواش", "ابزار و دستگاه‌های صافکاری PDR", "محصولات و تجهیزات دیتیلینگ خودرو"].map((t, i) => (
                <li key={t} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4">
                  <span className="grid size-9 place-items-center rounded-lg bg-brand text-sm font-black text-white">
                    {["۱", "۲", "۳", "۴"][i]}
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/products">مشاهده محصولات</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">تماس با ما</ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      <Container>
        <p className="rounded-2xl border border-dashed border-line bg-white p-5 text-sm leading-8 text-ink-soft">
          <b className="text-ink">یادداشت:</b> خط زمانی تاریخچه شرکت و تصاویر اختصاصی مجموعه پس
          از دریافت اطلاعات تأییدشده از بازرگانی پیشتاز به این صفحه اضافه خواهد شد؛ تصاویر فعلی
          نمونه و معرفی هستند.
        </p>
      </Container>
      <CtaBand />
    </>
  );
}
