"use client";

import {
  ArrowUp,
  Camera,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { PRODUCT_TABS } from "@/data/catalog";
import { gotoProductsTab, PHONE, PHONE_DISPLAY, scrollToId, whatsappLink } from "@/lib/utils";

const QUICK_LINKS: Array<{ label: string; href: string }> = [
  { label: "صفحه اصلی", href: "home" },
  { label: "آکادمی آموزش", href: "academy" },
  { label: "خدمات پس از فروش", href: "services" },
  { label: "مشاوره رایگان", href: "consult" },
];

export default function Footer() {
  return (
    <footer id="about" className="relative overflow-hidden bg-ink-950 text-slate-300">
      <div className="pointer-events-none absolute -top-40 start-1/3 h-96 w-96 rounded-full bg-accent-500/8 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 pb-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("home");
              }}
              className="flex items-center gap-3"
            >
              <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-accent-400 to-accent-600 text-ink-950 shadow-lg shadow-accent-500/20">
                <Zap className="size-6" strokeWidth={2.5} />
              </span>
              <span className="leading-tight">
                <span className="block text-lg font-extrabold text-white">
                  بازرگانی <span className="text-accent-500">پیشتاز</span>
                </span>
                <span className="block text-[11px] font-medium text-slate-400">
                  عباسی — تأمین تجهیزات خودرویی
                </span>
              </span>
            </a>
            <p className="mt-5 text-sm leading-8 text-slate-400">
              با بیش از دو دهه تجربه و پیشگامی، پیشتاز مرجع تخصصی تأمین تجهیزات
              تعمیرگاهی، کارواش و نظافت صنعتی، ابزارآلات صافکاری PDR و مواد
              دیتیلینگ خودرو در ایران است؛ همراه با گارانتی، نصب و خدمات پس از
              فروش واقعی.
            </p>
            <div className="mt-6 flex gap-2.5">
              {[
                {
                  icon: Camera,
                  label: "اینستاگرام",
                  href: "https://instagram.com",
                },
                {
                  icon: Send,
                  label: "تلگرام",
                  href: "https://t.me",
                },
                {
                  icon: MessageCircle,
                  label: "واتساپ",
                  href: whatsappLink("سلام، از وب‌سایت پیشتاز پیام می‌دهم."),
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-accent-400/50 hover:text-accent-400"
                >
                  <social.icon className="size-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="دسترسی سریع">
            <h3 className="text-sm font-extrabold uppercase text-white">
              دسترسی سریع
            </h3>
            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToId(link.href)}
                    className="group flex items-center gap-2 text-sm font-semibold text-slate-400 transition-colors hover:text-accent-400"
                  >
                    <span className="h-px w-3 bg-slate-600 transition-all group-hover:w-5 group-hover:bg-accent-400" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Categories */}
          <nav aria-label="دسته‌بندی محصولات">
            <h3 className="text-sm font-extrabold uppercase text-white">
              دسته‌بندی محصولات
            </h3>
            <ul className="mt-5 space-y-3">
              {PRODUCT_TABS.map((tab) => (
                <li key={tab.id}>
                  <button
                    onClick={() => gotoProductsTab(tab.id)}
                    className="group flex items-center gap-2 text-sm font-semibold text-slate-400 transition-colors hover:text-accent-400"
                  >
                    <span className="h-px w-3 bg-slate-600 transition-all group-hover:w-5 group-hover:bg-accent-400" />
                    {tab.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-extrabold uppercase text-white">
              تماس با پیشتاز
            </h3>
            <ul className="mt-5 space-y-4 text-sm font-semibold text-slate-400">
              <li className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-accent-400">
                  <Phone className="size-4" />
                </span>
                <a
                  href={`tel:${PHONE}`}
                  className="transition-colors hover:text-accent-400"
                  dir="ltr"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-accent-400">
                  <MapPin className="size-4" />
                </span>
                خدمات و ارسال در سراسر کشور
              </li>
            </ul>

            {/* Trust seals */}
            <div className="mt-6 flex gap-3">
              <div className="flex size-24 flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-white/20 text-center">
                <ShieldCheck className="size-7 text-slate-500" />
                <span className="text-[9px] font-bold leading-4 text-slate-500">
                  نماد اعتماد الکترونیکی
                  <br />
                  (اینماد)
                </span>
              </div>
              <div className="flex size-24 flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-white/20 text-center">
                <ShieldCheck className="size-7 text-slate-500" />
                <span className="text-[9px] font-bold leading-4 text-slate-500">
                  ساماندهی رسانه‌های
                  <br />
                  دیجیتال
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 sm:flex-row">
          <p className="text-xs font-semibold text-slate-500">
            © ۱۴۰۴ بازرگانی عباسی (پیشتاز) — تمامی حقوق محفوظ است.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 text-xs font-bold text-slate-400 transition-colors hover:text-accent-400"
          >
            بازگشت به بالا
            <ArrowUp className="size-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
