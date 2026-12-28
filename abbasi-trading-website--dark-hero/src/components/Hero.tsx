"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  GraduationCap,
  Phone,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { PHONE, scrollToId } from "@/lib/utils";

const STATS = [
  { icon: Award, title: "+۲۰", sub: "سال سابقه موفق" },
  { icon: ShieldCheck, title: "تضمین اصالت", sub: "و گارانتی معتبر" },
  { icon: Truck, title: "نصب و راه‌اندازی", sub: "در محل شما" },
  { icon: GraduationCap, title: "مدرک بین‌المللی", sub: "مفرا ایتالیا" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-svh flex-col overflow-hidden bg-ink-950 text-white"
    >
      {/* Background */}
      <img
        src="/images/hero-garage.jpg"
        alt="استودیو دیتیلینگ و تجهیزات حرفه‌ای پیشتاز"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/85 via-ink-950/60 to-ink-950" />
      <div className="hero-grid absolute inset-0" />
      <div className="absolute -top-40 left-1/2 h-[28rem] w-[46rem] -translate-x-1/2 rounded-full bg-accent-500/15 blur-[130px]" />

      {/* Content */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-4 pb-14 pt-36 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-accent-100 backdrop-blur-md sm:text-sm"
        >
          <BadgeCheck className="size-4 shrink-0 text-accent-400" />
          بیش از دو دهه تجربه و پیشگامی در صنعت خدمات خودرویی ایران
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
          className="mt-7 max-w-4xl text-balance text-4xl font-black leading-[1.2] sm:text-5xl lg:text-6xl"
        >
          تجهیز{" "}
          <span className="bg-gradient-to-l from-accent-300 to-accent-500 bg-clip-text text-transparent">
            صفر تا صد
          </span>{" "}
          تعمیرگاه، کارواش و مراکز دیتیلینگ با{" "}
          <span className="relative whitespace-nowrap">
            استانداردهای جهانی
            <span className="absolute inset-x-0 -bottom-1 h-1 rounded-full bg-accent-500/60" />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: "easeOut" }}
          className="mt-6 max-w-2xl text-pretty text-base leading-8 text-slate-300 sm:text-lg sm:leading-9"
        >
          تأمین مستقیم برترین برندهای بین‌المللی، آموزش تخصصی با مدرک مفرا
          ایتالیا و خدمات پس از فروش واقعی در سراسر کشور.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32, ease: "easeOut" }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <button
            onClick={() => scrollToId("categories")}
            className="group inline-flex items-center gap-2.5 rounded-2xl bg-accent-500 px-7 py-4 text-base font-extrabold text-ink-950 shadow-xl shadow-accent-500/30 transition-all hover:-translate-y-0.5 hover:bg-accent-400 hover:shadow-accent-500/40"
          >
            مشاهده دسته‌بندی تجهیزات
            <ArrowLeft className="size-5 transition-transform group-hover:-translate-x-1" />
          </button>
          <a
            href={`tel:${PHONE}`}
            className="inline-flex items-center gap-2.5 rounded-2xl border border-white/25 bg-white/10 px-7 py-4 text-base font-bold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white/15"
          >
            <Phone className="size-5 text-accent-400" />
            دریافت مشاوره رایگان راه‌اندازی
          </a>
        </motion.div>

        {/* Trust stats */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" }}
          className="mt-14 w-full max-w-5xl"
        >
          <div className="grid grid-cols-2 gap-3 rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-5 md:grid-cols-4">
            {STATS.map((stat, i) => (
              <div
                key={stat.title}
                className={
                  "flex items-center gap-3.5 rounded-2xl p-3.5 transition-colors hover:bg-white/5 " +
                  (i % 2 === 0 ? "" : "")
                }
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-accent-500/30 bg-accent-500/15 text-accent-400">
                  <stat.icon className="size-5" />
                </span>
                <span className="text-start leading-tight">
                  <span className="block text-sm font-extrabold text-white sm:text-base">
                    {stat.title}
                  </span>
                  <span className="mt-0.5 block text-[11px] font-semibold text-slate-400">
                    {stat.sub}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink-950 to-transparent" />
    </section>
  );
}
