import Link from "next/link";
import { ArrowLeftIcon, SearchIcon } from "@/components/Icons";
import { phoneDisplay, phoneHref } from "@/lib/format";

export default function NotFound() {
  return (
    <section className="bg-card">
      <div className="shell flex min-h-[70vh] flex-col items-center justify-center gap-6 py-16 text-center">
        <span className="text-[4.5rem] font-extrabold text-mist numeral">۴۰۴</span>
        <h1 className="text-[1.5rem] text-ink sm:text-[1.9rem]">صفحه مورد نظر پیدا نشد</h1>
        <p className="max-w-lg text-[0.9rem] leading-9 text-ink-soft">
          نشانی واردشده معتبر نیست یا این صفحه جابه‌جا شده است. می‌توانید از کاتالوگ محصولات شروع کنید
          یا با کارشناسان پیشتاز تماس بگیرید.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            بازگشت به صفحه اصلی
          </Link>
          <Link href="/products" className="btn btn-ghost">
            <SearchIcon className="h-4 w-4" />
            کاتالوگ محصولات
            <ArrowLeftIcon className="h-4 w-4" />
          </Link>
          <a href={phoneHref} className="btn btn-ghost" dir="ltr">
            {phoneDisplay}
          </a>
        </div>
        <nav className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[0.8rem] text-ink-soft">
          {[
            { label: "درباره ما", href: "/about" },
            { label: "خدمات", href: "/services" },
            { label: "آکادمی دیتیلینگ", href: "/academy" },
            { label: "برندها", href: "/brands" },
            { label: "مقالات", href: "/blog" },
            { label: "تماس با ما", href: "/contact" },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-brand">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
