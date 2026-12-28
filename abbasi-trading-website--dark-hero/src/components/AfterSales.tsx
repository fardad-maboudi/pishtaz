import {
  CalendarCheck,
  MessagesSquare,
  PackageCheck,
  Wrench,
} from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const SERVICES = [
  {
    icon: Wrench,
    title: "نصب و راه‌اندازی تخصصی",
    description:
      "اعزام تکنسین‌های مجرب برای نصب تجهیزات در محل شما؛ بدون دغدغه و با تحویل آماده به کار.",
  },
  {
    icon: PackageCheck,
    title: "تأمین قطعات اورجینال",
    description:
      "تضمین تأمین قطعات یدکی اصلی در کوتاه‌ترین زمان ممکن، برای سال‌ها کار بی‌وقفه.",
  },
  {
    icon: CalendarCheck,
    title: "سرویس دوره‌ای و نگهداری",
    description:
      "افزایش طول عمر دستگاه‌ها با سرویس‌های منظم و تضمین سرمایه شما در بلندمدت.",
  },
  {
    icon: MessagesSquare,
    title: "مشاوره رایگان تجهیز",
    description:
      "راهنمایی جهت انتخاب بهترین تجهیزات متناسب با بودجه و فضای مجموعه شما.",
  },
];

export default function AfterSales() {
  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="خدمات پس از فروش"
          title="چرا پیشتاز؟"
          description="خرید تجهیزات صنعتی فقط آغاز همکاری ماست؛ ما تا سال‌ها پس از خرید کنار شما هستیم."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.08}>
              <div className="group h-full rounded-3xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-500/40 hover:shadow-xl hover:shadow-accent-500/10">
                <span className="grid size-12 place-items-center rounded-2xl bg-accent-500/10 text-accent-600 transition-colors duration-300 group-hover:bg-accent-500 group-hover:text-ink-950">
                  <service.icon className="size-6" />
                </span>
                <h3 className="mt-5 text-lg font-extrabold text-ink-950">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-7 text-slate-500">
                  {service.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
