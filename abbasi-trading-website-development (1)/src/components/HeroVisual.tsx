"use client";

import { useEffect, useState } from "react";
/* eslint-disable @next/next/no-img-element */

const SLIDES = [
  { src: "/img/workshop-hero.jpg", label: "تعمیرگاهی", alt: "سالن تعمیرگاهی روشن و مجهز با جک بالابر" },
  { src: "/img/wash-white.jpg", label: "کارواش و نظافت", alt: "شستشوی خودرو با واترجت صنعتی" },
  { src: "/img/pdr-puller.jpg", label: "صافکاری PDR", alt: "ترمیم فرورفتگی بدنه خودرو با ابزار PDR" },
  { src: "/img/polish-b.jpg", label: "دیتیلینگ", alt: "پولیش بدنه خودرو با دستگاه پولیش" },
];

export default function HeroVisual() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 5200);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* decorative blue plate */}
      <div className="absolute -start-6 -top-6 hidden h-[88%] w-[78%] rounded-[36px] bg-brand-tint sm:block" />
      <div className="absolute -bottom-5 -start-5 hidden size-40 blueprint rounded-3xl border border-brand/10 sm:block" />

      <div className="relative aspect-[5/5.4] overflow-hidden rounded-[28px] border border-white bg-bg-alt shadow-[0_40px_80px_-40px_rgba(32,42,53,0.45)] sm:aspect-[5/5]">
        {SLIDES.map((s, idx) => (
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            fetchPriority={idx === 0 ? "high" : "auto"}
            className={`absolute inset-0 size-full object-cover transition-all duration-[1400ms] ease-out ${
              idx === i ? "scale-100 opacity-100" : "scale-110 opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-white/90 via-white/50 to-transparent p-4 pt-14">
          <div className="flex gap-1.5" role="tablist" aria-label="تصاویر حوزه‌های فعالیت">
            {SLIDES.map((s, idx) => (
              <button
                key={s.label}
                role="tab"
                aria-selected={idx === i}
                onClick={() => setI(idx)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                  idx === i
                    ? "bg-brand text-white shadow-md"
                    : "bg-white/90 text-ink-soft hover:text-brand"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* floating small image */}
      <div className="absolute -bottom-8 end-4 hidden w-40 animate-float overflow-hidden rounded-2xl border-4 border-white shadow-[0_24px_40px_-20px_rgba(32,42,53,0.5)] sm:block lg:-end-8 lg:w-44">
        <img
          src="/img/tire.jpg"
          alt="تکنسین در حال کار با لاستیک و دستگاه لاستیک‌درآر"
          className="aspect-[4/3] w-full object-cover"
        />
      </div>

      {/* experience badge */}
      <div className="absolute -top-4 end-4 rounded-2xl border border-line bg-white px-5 py-3 shadow-[0_20px_40px_-20px_rgba(32,42,53,0.35)] sm:-end-4">
        <p className="text-3xl font-black leading-none text-brand">۲۰+</p>
        <p className="mt-1 text-xs font-bold text-ink-soft">سال تجربه تخصصی</p>
      </div>
    </div>
  );
}
