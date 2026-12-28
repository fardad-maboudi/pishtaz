import Link from "next/link";
import { MapPin, MessageCircle, Phone, Clock, Globe } from "lucide-react";
import Logo from "./Logo";
import { SITE } from "@/lib/site";

type Cat = { slug: string; title: string };

export default function Footer({ categories }: { categories: Cat[] }) {
  return (
    <footer className="mt-24 border-t border-line bg-white pb-20 md:pb-0">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-8 text-ink-soft">
            بازرگانی عباسی (پیشتاز) تأمین‌کننده تخصصی تجهیزات تعمیرگاهی، ماشین‌آلات
            نظافت صنعتی، ابزار PDR و محصولات حرفه‌ای دیتیلینگ خودرو با بیش از دو دهه
            تجربه.
          </p>
          <div className="mt-6 flex gap-2.5">
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ارتباط در واتساپ"
              className="grid size-11 place-items-center rounded-xl border border-line text-ink-soft transition hover:border-brand hover:bg-brand-tint hover:text-brand"
            >
              <MessageCircle className="size-5" />
            </a>
            <a
              href={`tel:${SITE.phone}`}
              aria-label="تماس تلفنی"
              className="grid size-11 place-items-center rounded-xl border border-line text-ink-soft transition hover:border-brand hover:bg-brand-tint hover:text-brand"
            >
              <Phone className="size-5" />
            </a>
            <a
              href="https://pishtaz.co"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="وب‌سایت پیشتاز"
              className="grid size-11 place-items-center rounded-xl border border-line text-ink-soft transition hover:border-brand hover:bg-brand-tint hover:text-brand"
            >
              <Globe className="size-5" />
            </a>
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
          <FooterCol title="دسترسی سریع">
            <FL href="/">خانه</FL>
            <FL href="/products">کاتالوگ محصولات</FL>
            <FL href="/brands">برندها</FL>
            <FL href="/about">درباره ما</FL>
            <FL href="/blog">مقالات</FL>
            <FL href="/contact">تماس با ما</FL>
          </FooterCol>
          <FooterCol title="دسته‌بندی محصولات">
            {categories.map((c) => (
              <FL key={c.slug} href={`/categories/${c.slug}`}>
                {c.title}
              </FL>
            ))}
          </FooterCol>
          <FooterCol title="خدمات">
            <FL href="/services">مشاوره و انتخاب تجهیزات</FL>
            <FL href="/services">نصب و راه‌اندازی</FL>
            <FL href="/services">قطعات یدکی و سرویس</FL>
            <FL href="/academy">آکادمی دیتیلینگ</FL>
            <FL href="/contact?subject=product">استعلام قیمت</FL>
          </FooterCol>
        </div>
      </div>

      <div className="border-t border-line bg-bg">
        <div className="mx-auto grid max-w-[1320px] gap-4 px-4 py-6 text-sm text-ink-soft sm:px-6 md:grid-cols-3">
          <a href={`tel:${SITE.phone}`} className="flex items-center gap-3 hover:text-brand">
            <Phone className="size-4 text-brand" />
            <span>فروش:</span>
            <span dir="ltr" className="font-bold text-ink">{SITE.phoneDisplay}</span>
          </a>
          <p className="flex items-center gap-3">
            <MapPin className="size-4 text-brand" />
            آدرس: پس از تأیید نهایی اعلام می‌شود
          </p>
          <p className="flex items-center gap-3">
            <Clock className="size-4 text-brand" />
            ساعات کاری: پس از تأیید نهایی اعلام می‌شود
          </p>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-ink-soft sm:px-6 md:flex-row">
          <p>© {new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric" }).format(new Date())} بازرگانی عباسی (پیشتاز). تمامی حقوق محفوظ است.</p>
          <p>تصاویر معرفی، نمونه و تزئینی هستند و جایگزین عکس واقعی محصول نیستند.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-extrabold text-ink">{title}</h3>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}

function FL({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-ink-soft transition hover:text-brand">
        {children}
      </Link>
    </li>
  );
}
