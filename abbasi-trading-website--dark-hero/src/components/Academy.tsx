import {
  ArrowLeft,
  BookOpen,
  Check,
  GraduationCap,
  Infinity as InfinityIcon,
  Wrench,
} from "lucide-react";
import { PHONE } from "@/lib/utils";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const THEORY_ITEMS = [
  "شناخت علمی ساختار رنگ بدنه خودرو",
  "متریال‌شناسی (پولیش‌ها، پدها و پوشش‌ها)",
  "اصول کار با دستگاه‌های پولیش (روتاری و اوربیتال)",
];

const PRACTICAL_ITEMS = [
  "اجرای پولیش و احیای رنگ چندمرحله‌ای",
  "آموزش صفرشویی موتور و کابین",
  "اجرای نانو سرامیک بدنه",
  "ترمیم و شفاف‌سازی چراغ",
];

export default function Academy() {
  return (
    <section
      id="academy"
      className="relative overflow-hidden bg-ink-950 py-20 text-white sm:py-24"
    >
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-32 end-0 h-96 w-96 rounded-full bg-accent-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 start-0 h-80 w-80 rounded-full bg-crimson-500/5 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <div>
            <SectionHeader
              dark
              align="start"
              eyebrow="آکادمی آموزش پیشتاز"
              title="دوره تخصصی آموزش دیتیلینگ و مراقبت خودرو"
              description="با شرکت در دوره‌های تخصصی ما، به یک متخصص دیتیلینگ تبدیل شوید و مدرک بین‌المللی شرکت مفرا (Mafra) ایتالیا را دریافت کنید."
            />

            {/* Curriculum */}
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <Reveal delay={0.05}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-colors hover:border-accent-500/30">
                  <div className="flex items-center gap-2.5 text-accent-400">
                    <span className="grid size-9 place-items-center rounded-xl bg-accent-500/15">
                      <BookOpen className="size-5" />
                    </span>
                    <h3 className="text-base font-extrabold">بخش تئوری</h3>
                  </div>
                  <ul className="mt-5 space-y-3.5">
                    {THEORY_ITEMS.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-7 text-slate-300"
                      >
                        <span className="mt-1.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-500/15 text-accent-400">
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-colors hover:border-accent-500/30">
                  <div className="flex items-center gap-2.5 text-accent-400">
                    <span className="grid size-9 place-items-center rounded-xl bg-accent-500/15">
                      <Wrench className="size-5" />
                    </span>
                    <h3 className="text-base font-extrabold">
                      بخش عملی (Workshops)
                    </h3>
                  </div>
                  <ul className="mt-5 space-y-3.5">
                    {PRACTICAL_ITEMS.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-7 text-slate-300"
                      >
                        <span className="mt-1.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-500/15 text-accent-400">
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-accent-500/30 bg-accent-500/10 px-4 py-2 text-sm font-bold text-accent-300">
                  <InfinityIcon className="size-4" />
                  پشتیبانی آنلاین و حضوری نامحدود پس از پایان دوره
                </span>
                <a
                  href={`tel:${PHONE}`}
                  className="group inline-flex items-center gap-2 rounded-2xl bg-accent-500 px-6 py-3.5 text-base font-extrabold text-ink-950 shadow-xl shadow-accent-500/25 transition-all hover:-translate-y-0.5 hover:bg-accent-400"
                >
                  ثبت‌نام و مشاوره دوره
                  <ArrowLeft className="size-5 transition-transform group-hover:-translate-x-1" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Image */}
          <Reveal delay={0.1}>
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div className="overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/40">
                <img
                  src="/images/academy.jpg"
                  alt="کلاس آموزش دیتیلینگ آکادمی پیشتاز"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-ink-950/50 to-transparent" />
              </div>

              <div className="absolute -bottom-6 start-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-900/95 px-5 py-4 shadow-2xl shadow-black/50 backdrop-blur-md sm:start-8">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-500 text-ink-950">
                  <GraduationCap className="size-6" />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-extrabold text-white">
                    مدرک بین‌المللی
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold text-slate-400">
                    شرکت مفرا (Mafra) ایتالیا
                  </span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
