"use client";

import Link from "next/link";
import { ArrowLeftIcon } from "@/components/Icons";
import { phoneDisplay, phoneHref } from "@/lib/format";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="bg-card">
      <div className="shell flex min-h-[70vh] flex-col items-center justify-center gap-6 py-16 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mist text-ink-soft">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden="true">
            <path
              d="M12 8v5m0 3h.01M10.3 3.9 2.5 18a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h1 className="text-[1.4rem] text-ink sm:text-[1.8rem]">خطایی در نمایش این صفحه رخ داد</h1>
        <p className="max-w-lg text-[0.9rem] leading-9 text-ink-soft">
          نمایش این بخش با مشکل مواجه شد. می‌توانید صفحه را دوباره بارگذاری کنید یا در صورت ادامه
          مشکل، با کارشناسان بازرگانی پیشتاز تماس بگیرید.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={reset} className="btn btn-primary">
            تلاش مجدد
          </button>
          <Link href="/" className="btn btn-ghost">
            صفحه اصلی
            <ArrowLeftIcon className="h-4 w-4" />
          </Link>
          <a href={phoneHref} className="btn btn-ghost" dir="ltr">
            {phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
