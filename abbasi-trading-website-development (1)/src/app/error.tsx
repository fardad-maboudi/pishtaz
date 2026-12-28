"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto max-w-xl px-6 py-32 text-center">
      <h1 className="text-3xl font-black">مشکلی در بارگذاری صفحه پیش آمد</h1>
      <p className="mt-4 leading-8 text-ink-soft">
        لطفاً دوباره تلاش کنید. اگر مشکل ادامه داشت، با شماره ۰۹۱۱۶۵۳۲۴۱۵ تماس بگیرید.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <button
          onClick={() => reset()}
          className="h-12 rounded-xl bg-brand px-6 font-bold text-white hover:bg-brand-dark"
        >
          تلاش دوباره
        </button>
        <a href="/" className="inline-flex h-12 items-center rounded-xl border border-line bg-white px-6 font-bold">
          صفحه اصلی
        </a>
      </div>
    </div>
  );
}
