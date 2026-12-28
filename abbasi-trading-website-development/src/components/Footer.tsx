import Link from "next/link";
import { ArrowLeftIcon, PhoneIcon, WhatsappIcon } from "@/components/Icons";
import { phoneDisplay, phoneHref, toFa } from "@/lib/format";
import type { Category } from "@/db/schema";

export default function Footer({ categories }: { categories: Category[] }) {
  const year = toFa(new Date().getFullYear());

  return (
    <footer className="border-t border-line bg-card">
      <div className="shell grid gap-10 py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
        <div className="flex flex-col gap-5 lg:col-span-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
                <path
                  d="M4 17.5 10.5 8l4 5 2-2.5L20 17.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="10.5" cy="8" r="1.6" fill="currentColor" />
              </svg>
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[1.2rem] font-extrabold text-ink">پیشتاز</span>
              <span className="text-[0.7rem] text-ink-soft">بازرگانی تجهیزات تخصصی خودرو</span>
            </span>
          </Link>
          <p className="max-w-sm text-[0.85rem] leading-8 text-ink-soft">
            بازرگانی پیشتاز با بیش از دو دهه تجربه، در زمینه تأمین تجهیزات تعمیرگاهی، ماشین‌آلات نظافت
            صنعتی، ابزار صافکاری PDR و محصولات حرفه‌ای دیتیلینگ خودرو فعالیت می‌کند و خدمات مشاوره،
            فروش، نصب، آموزش و پشتیبانی پس از فروش را ارائه می‌دهد.
          </p>
          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/98${"9116532415"}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="گفتگو در واتس‌اپ"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-ink-soft transition-colors hover:border-sky hover:text-brand"
            >
              <WhatsappIcon className="h-4.5 w-4.5" />
            </a>
            <a
              href={phoneHref}
              dir="ltr"
              className="flex items-center gap-2 rounded-xl border border-line px-3.5 py-2.5 text-[0.85rem] font-bold text-ink transition-colors hover:border-sky hover:text-brand"
            >
              <PhoneIcon className="h-4 w-4 text-brand" />
              {phoneDisplay}
            </a>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
          <nav className="flex flex-col gap-3" aria-label="دسترسی سریع">
            <h3 className="text-[0.9rem] font-extrabold text-ink">دسترسی سریع</h3>
            <ul className="flex flex-col gap-2 text-[0.82rem] text-ink-soft">
              {[
                { label: "صفحه اصلی", href: "/" },
                { label: "کاتالوگ محصولات", href: "/products" },
                { label: "برندها و سازندگان", href: "/brands" },
                { label: "خدمات و پشتیبانی", href: "/services" },
                { label: "آکادمی دیتیلینگ", href: "/academy" },
                { label: "مقالات و راهنماها", href: "/blog" },
                { label: "درباره ما", href: "/about" },
                { label: "تماس با ما", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-brand">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="flex flex-col gap-3" aria-label="دسته‌بندی محصولات">
            <h3 className="text-[0.9rem] font-extrabold text-ink">دسته‌بندی محصولات</h3>
            <ul className="flex flex-col gap-2 text-[0.82rem] text-ink-soft">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/categories/${category.slug}`}
                    className="transition-colors hover:text-brand"
                  >
                    {category.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/products?sort=name" className="transition-colors hover:text-brand">
                  فهرست الفبایی محصولات
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex flex-col gap-3">
            <h3 className="text-[0.9rem] font-extrabold text-ink">خدمات پیشتاز</h3>
            <ul className="flex flex-col gap-2 text-[0.82rem] text-ink-soft">
              <li>مشاوره تخصصی پیش از خرید</li>
              <li>انتخاب تجهیزات متناسب با بودجه</li>
              <li>نصب و راه‌اندازی تجهیزات</li>
              <li>تأمین قطعات یدکی</li>
              <li>سرویس و نگهداری دوره‌ای</li>
              <li>پشتیبانی پس از فروش</li>
            </ul>
            <Link href="/contact" className="link-arrow mt-1 text-[0.82rem]">
              دریافت مشاوره تخصصی
              <ArrowLeftIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-line bg-mist/50">
        <div className="shell flex flex-col items-center justify-between gap-3 py-5 text-[0.75rem] text-ink-soft sm:flex-row">
          <p>© {year} بازرگانی پیشتاز — تمامی حقوق محفوظ است.</p>
          <p className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand" />
            تأمین تجهیزات تخصصی خودرو و صنعت در سراسر ایران
          </p>
        </div>
      </div>
    </footer>
  );
}
