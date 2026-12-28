"use client";

import { motion } from "framer-motion";
import { ArrowLeft, CarFront, Droplets, Sparkles, Wrench } from "lucide-react";
import type { TabId } from "@/data/catalog";
import { gotoProductsTab } from "@/lib/utils";
import SectionHeader from "./SectionHeader";

const CATEGORIES: Array<{
  id: TabId;
  index: string;
  title: string;
  description: string;
  items: string[];
  image: string;
  icon: typeof CarFront;
  span: string;
}> = [
  {
    id: "garage",
    index: "۰۱",
    title: "تجهیزات تعمیرگاهی",
    description: "قلب تپنده هر تعمیرگاه حرفه‌ای؛ از بالابرهای سنگین تا تجهیزات دقیق تشخیصی.",
    items: [
      "بالابر دوستون، چهارستون، قیچی و سوسماری",
      "لاستیک‌درآر و بالانس",
      "دیاگ و انژکتورشور",
      "کمپرسور اسکرو",
      "میزان فرمان",
    ],
    image: "/images/cat-garage.jpg",
    icon: CarFront,
    span: "lg:col-span-7",
  },
  {
    id: "carwash",
    index: "۰۲",
    title: "تجهیزات نظافتی و کارواش صنعتی",
    description: "قدرت ایتالیایی برای شست‌وشوی صنعتی بی‌رقیب.",
    items: [
      "پمپ فشار قوی ۱۱۰ و ۲۰۷ بار (کومت و آنوویی)",
      "جاروبرقی سه‌موتوره آب و خاک",
      "موکت‌شوی صنعتی",
      "واکس‌زن کفش اتوماتیک",
    ],
    image: "/images/cat-carwash.jpg",
    icon: Droplets,
    span: "lg:col-span-5",
  },
  {
    id: "pdr",
    index: "۰۳",
    title: "ابزارآلات صافکاری PDR (بدون رنگ)",
    description: "ترمیم دقیق فرورفتگی‌ها بدون نیاز به رنگ‌کاری.",
    items: [
      "تکنوصاف ۱۹۰۰۰ و Hot Box",
      "میله‌های تخصصی PDR",
      "قری‌کش ۵۰ تا ۱۵۰ عددی",
      "چکش نیش‌خوابان",
    ],
    image: "/images/cat-pdr.jpg",
    icon: Wrench,
    span: "lg:col-span-5",
  },
  {
    id: "detailing",
    index: "۰۴",
    title: "تجهیزات و مواد دیتیلینگ خودرو",
    description: "درخشش حرفه‌ای با پوشش‌های نانو و مواد مصرفی برتر جهان.",
    items: [
      "نانو سرامیک SAM، بلیندو و HPC",
      "پولیش و فینیشینگ کوکمی",
      "تورنادو گان و فوم‌پاش بادی",
      "چراغ UV تشخیص رنگ",
    ],
    image: "/images/cat-detailing.jpg",
    icon: Sparkles,
    span: "lg:col-span-7",
  },
];

export default function Categories() {
  return (
    <section id="categories" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="دسته‌بندی‌های تخصصی"
          title="هر آنچه مرکز خودرویی شما نیاز دارد"
          description="چهار حوزه تخصصی، یک تأمین‌کننده معتبر — از تجهیزات سنگین صنعتی تا ابزار دقیق دیتیلینگ."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {CATEGORIES.map((cat, i) => (
            <motion.article
              key={cat.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1, ease: "easeOut" }}
              onClick={() => gotoProductsTab(cat.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  gotoProductsTab(cat.id);
                }
              }}
              className={`group relative h-[420px] cursor-pointer overflow-hidden rounded-3xl text-white transition-shadow duration-500 hover:shadow-2xl hover:shadow-slate-900/20 md:col-span-1 ${cat.span}`}
            >
              <img
                src={cat.image}
                alt={cat.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/55 to-ink-950/5 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-ink-950/0 transition-colors duration-500 group-hover:bg-ink-950/10" />

              <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
                <div className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl border border-white/20 bg-white/10 text-accent-300 backdrop-blur-md transition-colors duration-300 group-hover:border-accent-400/50 group-hover:bg-accent-500/20">
                    <cat.icon className="size-6" />
                  </span>
                  <span className="text-5xl font-black leading-none text-white/10 transition-colors duration-300 group-hover:text-white/20">
                    {cat.index}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-black text-white sm:text-[28px]">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    {cat.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-slate-200 backdrop-blur-sm transition-colors duration-300 group-hover:border-white/25"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-accent-400">
                    مشاهده محصولات
                    <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
                  </span>
                </div>
              </div>

              <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10 transition duration-500 group-hover:ring-accent-500/40" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
