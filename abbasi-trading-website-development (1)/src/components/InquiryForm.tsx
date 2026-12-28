"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Phone, TriangleAlert } from "lucide-react";
import { SITE } from "@/lib/site";
import { isValidIranMobile } from "@/lib/utils";

export const SUBJECTS = [
  { value: "product", label: "استعلام قیمت محصول" },
  { value: "consult", label: "درخواست مشاوره تخصصی" },
  { value: "service", label: "خدمات نصب و پس از فروش" },
  { value: "academy", label: "ثبت‌نام / اطلاعات دوره‌ها" },
  { value: "contact", label: "سایر موارد" },
];

type Props = {
  type?: "contact" | "product" | "service" | "academy" | "consult";
  defaultSubject?: string;
  defaultInterest?: string;
  source?: string;
  showSubject?: boolean;
  interestLabel?: string;
  interestOptions?: string[];
  messageLabel?: string;
  submitLabel?: string;
  id?: string;
};

const field =
  "w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-ink-soft/60 focus:border-brand focus:ring-4 focus:ring-brand/10";

export default function InquiryForm({
  type = "contact",
  defaultSubject,
  defaultInterest = "",
  source,
  showSubject = true,
  interestLabel = "محصول یا خدمت مورد نظر",
  interestOptions,
  messageLabel = "پیام شما",
  submitLabel = "ارسال درخواست",
  id,
}: Props) {
  const initialSubject =
    SUBJECTS.find((s) => s.value === defaultSubject)?.value ??
    (type === "contact" ? "product" : type);
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverMsg, setServerMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    const errs: Record<string, string> = {};
    if ((data.name ?? "").trim().length < 3) errs.name = "نام و نام خانوادگی را وارد کنید.";
    if (!isValidIranMobile(data.phone ?? ""))
      errs.phone = "شماره موبایل معتبر وارد کنید (مثال: ۰۹۱۲۳۴۵۶۷۸۹).";
    if ((data.message ?? "").trim() && data.message.trim().length < 5)
      errs.message = "پیام شما بسیار کوتاه است.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }

    setState("loading");
    setServerMsg("");
    try {
      const subjectLabel =
        SUBJECTS.find((s) => s.value === data.subject)?.label ?? data.subject;
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          name: data.name,
          phone: data.phone,
          subject: subjectLabel,
          interest: data.interest,
          message: data.message,
          source: source ?? (typeof window !== "undefined" ? window.location.pathname : ""),
        }),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setState("success");
        form.reset();
      } else {
        if (json.errors) setErrors(json.errors);
        setServerMsg(json.message ?? "لطفاً اطلاعات واردشده را بررسی کنید.");
        setState("error");
      }
    } catch {
      setServerMsg("ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.");
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div
        id={id}
        role="status"
        className="rounded-2xl border border-brand/20 bg-brand-tint p-8 text-center"
      >
        <CheckCircle2 className="mx-auto mb-4 size-12 text-brand" />
        <h3 className="mb-2 text-xl font-extrabold">درخواست شما ثبت شد</h3>
        <p className="mb-5 text-sm leading-7 text-ink-soft">
          کارشناسان پیشتاز در اولین فرصت با شما تماس می‌گیرند. برای موارد فوری می‌توانید
          مستقیم تماس بگیرید.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href={`tel:${SITE.phone}`}
            className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white"
          >
            <Phone className="size-4" />
            <span dir="ltr">{SITE.phoneDisplay}</span>
          </a>
          <button
            onClick={() => setState("idle")}
            className="rounded-xl border border-line bg-white px-5 py-2.5 text-sm font-bold"
          >
            ثبت درخواست جدید
          </button>
        </div>
      </div>
    );
  }

  const err = (n: string) => (errors[n] ? "border-red-400" : "border-line");

  return (
    <form id={id} onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2" aria-busy={state === "loading"}>
      <div>
        <label htmlFor={`${id}-name`} className="mb-1.5 block text-sm font-bold">
          نام و نام خانوادگی <span className="text-red-500">*</span>
        </label>
        <input
          id={`${id}-name`}
          name="name"
          autoComplete="name"
          className={`${field} ${err("name")}`}
          placeholder="مثلاً: علی رضایی"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? `${id}-name-err` : undefined}
        />
        {errors.name && (
          <p id={`${id}-name-err`} className="mt-1.5 text-xs font-medium text-red-600">
            {errors.name}
          </p>
        )}
      </div>
      <div>
        <label htmlFor={`${id}-phone`} className="mb-1.5 block text-sm font-bold">
          شماره موبایل <span className="text-red-500">*</span>
        </label>
        <input
          id={`${id}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          dir="ltr"
          autoComplete="tel"
          className={`${field} ${err("phone")} text-start`}
          placeholder="09123456789"
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? `${id}-phone-err` : undefined}
        />
        {errors.phone && (
          <p id={`${id}-phone-err`} className="mt-1.5 text-xs font-medium text-red-600">
            {errors.phone}
          </p>
        )}
      </div>
      {showSubject && (
        <div>
          <label htmlFor={`${id}-subject`} className="mb-1.5 block text-sm font-bold">
            موضوع درخواست
          </label>
          <select
            id={`${id}-subject`}
            name="subject"
            defaultValue={initialSubject}
            className={`${field} border-line`}
          >
            {SUBJECTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      )}
      <div className={showSubject ? "" : "sm:col-span-2"}>
        <label htmlFor={`${id}-interest`} className="mb-1.5 block text-sm font-bold">
          {interestLabel}
        </label>
        {interestOptions ? (
          <select
            id={`${id}-interest`}
            name="interest"
            defaultValue={defaultInterest}
            className={`${field} border-line`}
          >
            <option value="">انتخاب کنید…</option>
            {interestOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        ) : (
          <input
            id={`${id}-interest`}
            name="interest"
            defaultValue={defaultInterest}
            className={`${field} border-line`}
            placeholder="نام محصول یا خدمت"
          />
        )}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-message`} className="mb-1.5 block text-sm font-bold">
          {messageLabel}
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={4}
          className={`${field} ${err("message")} resize-y`}
          placeholder="توضیحات، تعداد، نوع کاربرد یا هر نکته‌ای که لازم است بدانیم…"
          aria-invalid={!!errors.message}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs font-medium text-red-600">{errors.message}</p>
        )}
      </div>

      {state === "error" && serverMsg && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 sm:col-span-2"
        >
          <TriangleAlert className="mt-0.5 size-4 shrink-0" />
          {serverMsg}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={state === "loading"}
          className="inline-flex h-12 min-w-44 items-center justify-center gap-2 rounded-xl bg-brand px-7 font-bold text-white shadow-[0_10px_24px_-10px_rgba(40,104,215,0.8)] transition hover:bg-brand-dark disabled:opacity-70"
        >
          {state === "loading" ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              در حال ارسال…
            </>
          ) : (
            submitLabel
          )}
        </button>
        <p className="text-xs text-ink-soft">
          اطلاعات شما فقط برای پاسخ به این درخواست استفاده می‌شود.
        </p>
      </div>
    </form>
  );
}
