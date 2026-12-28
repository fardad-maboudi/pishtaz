"use client";

import { useState } from "react";
import { CheckIcon, PhoneIcon, SparkIcon } from "@/components/Icons";
import { phoneDisplay, phoneHref } from "@/lib/format";

type InquiryFormProps = {
  source: string;
  productInterest?: string;
  subject?: string;
  title?: string;
  description?: string;
  compact?: boolean;
  showProductField?: boolean;
};

export default function InquiryForm({
  source,
  productInterest,
  subject,
  title = "فرم استعلام قیمت و دریافت مشاوره",
  description = "فرم زیر را تکمیل کنید؛ کارشناسان بازرگانی پیشتاز در اولین فرصت با شما تماس می‌گیرند.",
  compact = false,
  showProductField = true,
}: InquiryFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    subject: subject ?? "",
    productInterest: productInterest ?? "",
    message: "",
  });

  const update = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((previous) => ({ ...previous, [key]: event.target.value }));
    setErrors((previous) => ({ ...previous, [key]: "" }));
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (form.fullName.trim().length < 3) nextErrors.fullName = "نام و نام خانوادگی را کامل وارد کنید.";
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10) nextErrors.phone = "شماره تماس معتبر وارد کنید (مثال: ۰۹۱۲۳۴۵۶۷۸۹).";
    if (form.message.trim().length < 10) nextErrors.message = "توضیح درخواست حداقل ۱۰ نویسه باشد.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setStatus("loading");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source }),
      });
      if (!response.ok) throw new Error("request failed");
      setStatus("success");
      setForm({ fullName: "", phone: "", subject: "", productInterest: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="card flex flex-col items-center gap-4 p-8 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand">
          <CheckIcon className="h-7 w-7" />
        </span>
        <h3 className="text-[1.15rem] text-ink">درخواست شما ثبت شد</h3>
        <p className="max-w-md text-[0.88rem] leading-8 text-ink-soft">
          از اعتماد شما سپاسگزاریم. کارشناسان بازرگانی پیشتاز برای بررسی درخواست و ارائه اطلاعات
          قیمت‌گذاری با شما تماس می‌گیرند.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a href={phoneHref} className="btn btn-primary" dir="ltr">
            <PhoneIcon className="h-4 w-4" />
            {phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="btn btn-ghost"
          >
            ثبت درخواست جدید
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card flex flex-col gap-4 p-5 sm:p-7" noValidate>
      <div className="flex flex-col gap-1.5">
        <h3 className="flex items-center gap-2 text-[1.1rem] text-ink">
          <SparkIcon className="h-5 w-5 text-brand" />
          {title}
        </h3>
        <p className="text-[0.85rem] leading-7 text-ink-soft">{description}</p>
      </div>

      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <label className="flex flex-col gap-1.5">
          <span className="text-[0.8rem] font-bold text-ink">نام و نام خانوادگی</span>
          <input
            type="text"
            value={form.fullName}
            onChange={update("fullName")}
            required
            aria-invalid={Boolean(errors.fullName)}
            placeholder="مثال: محمد رضایی"
            className="rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-[0.88rem] outline-none transition-colors focus:border-sky focus:bg-card"
          />
          {errors.fullName ? (
            <span className="text-[0.72rem] font-bold text-brand-700">{errors.fullName}</span>
          ) : null}
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-[0.8rem] font-bold text-ink">شماره تماس</span>
          <input
            type="tel"
            inputMode="tel"
            value={form.phone}
            onChange={update("phone")}
            required
            aria-invalid={Boolean(errors.phone)}
            placeholder="۰۹۱۲۳۴۵۶۷۸۹"
            className="rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-[0.88rem] outline-none transition-colors focus:border-sky focus:bg-card"
          />
          {errors.phone ? (
            <span className="text-[0.72rem] font-bold text-brand-700">{errors.phone}</span>
          ) : null}
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-[0.8rem] font-bold text-ink">موضوع درخواست</span>
          <select
            value={form.subject}
            onChange={update("subject")}
            className="rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-[0.88rem] text-ink outline-none transition-colors focus:border-sky focus:bg-card"
          >
            <option value="">انتخاب کنید</option>
            <option value="استعلام قیمت محصول">استعلام قیمت محصول</option>
            <option value="مشاوره تجهیز تعمیرگاه">مشاوره تجهیز تعمیرگاه</option>
            <option value="مشاوره تجهیز کارواش">مشاوره تجهیز کارواش</option>
            <option value="مشاوره راه‌اندازی استودیو دیتیلینگ">مشاوره راه‌اندازی استودیو دیتیلینگ</option>
            <option value="خدمات نصب و راه‌اندازی">خدمات نصب و راه‌اندازی</option>
            <option value="قطعات یدکی و تعمیرات">قطعات یدکی و تعمیرات</option>
            <option value="دوره‌های آموزشی دیتیلینگ">دوره‌های آموزشی دیتیلینگ</option>
          </select>
        </label>

        {showProductField ? (
          <label className="flex flex-col gap-1.5">
            <span className="text-[0.8rem] font-bold text-ink">محصول یا خدمت مورد نظر</span>
            <input
              type="text"
              value={form.productInterest}
              onChange={update("productInterest")}
              placeholder="مثال: جک دو ستون، پمپ کارواش ۱۱۰ بار"
              className="rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-[0.88rem] outline-none transition-colors focus:border-sky focus:bg-card"
            />
          </label>
        ) : null}
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="text-[0.8rem] font-bold text-ink">توضیحات درخواست</span>
        <textarea
          value={form.message}
          onChange={update("message")}
          required
          rows={4}
          aria-invalid={Boolean(errors.message)}
          placeholder="نوع کسب‌وکار، تعداد ایستگاه‌ها، زیرساخت برق و هر نکته‌ای که به پیشنهاد دقیق‌تر کمک می‌کند."
          className="resize-y rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-[0.88rem] leading-7 outline-none transition-colors focus:border-sky focus:bg-card"
        />
        {errors.message ? (
          <span className="text-[0.72rem] font-bold text-brand-700">{errors.message}</span>
        ) : null}
      </label>

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="btn btn-primary" disabled={status === "loading"}>
          {status === "loading" ? "در حال ارسال…" : "ارسال درخواست"}
        </button>
        <a href={phoneHref} className="btn btn-ghost" dir="ltr">
          <PhoneIcon className="h-4 w-4 text-brand" />
          {phoneDisplay}
        </a>
        <span className="text-[0.72rem] text-muted">
          اطلاعات شما فقط برای پیگیری درخواست استفاده می‌شود.
        </span>
      </div>

      {status === "error" ? (
        <p className="rounded-xl border border-line bg-mist px-3.5 py-2.5 text-[0.8rem] text-ink-soft">
          ارسال درخواست با خطا مواجه شد. لطفاً دوباره تلاش کنید یا با شماره {phoneDisplay} تماس بگیرید.
        </p>
      ) : null}
    </form>
  );
}
