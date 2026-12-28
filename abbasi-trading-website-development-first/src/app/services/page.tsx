import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import InquiryForm from "@/components/InquiryForm";
import { Container, Img, PageHero, SectionHeading } from "@/components/ui";
import { INTEREST_OPTIONS, SERVICES } from "@/lib/site";
import { toFa } from "@/lib/utils";

export const metadata: Metadata = {
  title: "خدمات و پشتیبانی پس از فروش",
  description:
    "مشاوره پیش از خرید، انتخاب تجهیزات، نصب و راه‌اندازی، تأمین قطعات یدکی، سرویس دوره‌ای، تعمیر و پشتیبانی پس از فروش در بازرگانی پیشتاز.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="خدمات و پشتیبانی"
        title="پیشتاز فقط تأمین‌کننده نیست؛ همراه شما پس از خرید هم هست"
        text="از انتخاب تجهیزات تا نصب، قطعات یدکی، سرویس و پشتیبانی؛ مسیر کامل راه‌اندازی و نگهداری تجهیزات در یک مجموعه."
        crumbs={[{ label: "خانه", href: "/" }, { label: "خدمات" }]}
      >
        <div className="flex flex-wrap gap-2">
          {SERVICES.map((s, i) => (
            <a
              key={s.key}
              href={`#${s.key}`}
              className="rounded-full border border-line bg-white px-4 py-2 text-sm font-bold transition hover:border-brand hover:text-brand"
            >
              {toFa(i + 1)}. {s.title}
            </a>
          ))}
        </div>
      </PageHero>

      <div className="py-8">
        {SERVICES.map((s, i) => (
          <section key={s.key} id={s.key} className={`scroll-mt-40 py-14 ${i % 2 ? "bg-white" : ""}`}>
            <Container className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-20`}>
              <Reveal className={i % 2 ? "lg:order-2" : ""}>
                <div className="relative">
                  <div className={`absolute -top-4 size-full rounded-3xl bg-brand-tint ${i % 2 ? "-end-4" : "-start-4"}`} />
                  <Img
                    src={s.image}
                    alt={s.title}
                    className="relative aspect-[4/3] w-full rounded-3xl object-cover"
                  />
                </div>
              </Reveal>
              <Reveal delay={100}>
                <span className="text-6xl font-black text-brand/15">{toFa(String(i + 1).padStart(2, "0"))}</span>
                <h2 className="-mt-2 text-2xl font-black leading-[1.6] sm:text-3xl">{s.title}</h2>
                <p className="mt-4 text-[17px] leading-9 text-ink-soft">{s.text}</p>
              </Reveal>
            </Container>
          </section>
        ))}
      </div>

      <section id="inquiry" className="scroll-mt-40 border-t border-line bg-white py-20">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="درخواست خدمات"
            title="درخواست مشاوره یا خدمات فنی"
            text="نوع نیاز خود را بنویسید؛ کارشناسان پیشتاز برای هماهنگی با شما تماس می‌گیرند."
          />
          <div className="rounded-3xl border border-line bg-bg p-6 sm:p-8">
            <InquiryForm
              id="service-form"
              type="service"
              defaultSubject="service"
              interestLabel="نوع خدمت یا تجهیزات"
              interestOptions={INTEREST_OPTIONS}
              source="/services"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
