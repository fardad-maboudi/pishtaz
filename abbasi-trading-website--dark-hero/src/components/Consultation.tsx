"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  Check,
  ChevronDown,
  Clock,
  Headset,
  MessageCircle,
  Phone,
} from "lucide-react";
import { PHONE, whatsappLink } from "@/lib/utils";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const FIELDS = ["تعمیرگاه", "کارواش", "دیتیلینگ", "صافکاری PDR"];

type Status = "idle" | "loading" | "success" | "error";

export default function Consultation() {
  const [form, setForm] = useState({ name: "", phone: "", field: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) {
        setStatus("success");
      } else {
        setStatus("error");
        setError(data.error ?? "خطایی در ثبت درخواست رخ داد.");
      }
    } catch {
      setStatus("error");
      setError("ارتباط با سرور برقرار نشد؛ لطفاً تلفنی تماس بگیرید.");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-ink-950 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-accent-500 focus:ring-4 focus:ring-accent-500/15";

  return (
    <section id="consult" className="bg-mist py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="مشاوره رایگان"
          title="آماده ارتقای سطح خدمات مجموعه خود هستید؟"
          description="فرم درخواست تماس را تکمیل کنید؛ کارشناسان پیشتاز در اولین فرصت با شما تماس می‌گیرند."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          {/* Form */}
          <Reveal className="lg:col-span-3">
            <div className="h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              {status === "success" ? (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <span className="grid size-16 place-items-center rounded-full bg-emerald-500/10 text-emerald-600">
                    <Check className="size-8" strokeWidth={3} />
                  </span>
                  <h3 className="mt-5 text-xl font-black text-ink-950">
                    درخواست شما با موفقیت ثبت شد
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-7 text-slate-500">
                    متشکریم {form.name ? `${form.name} عزیز، ` : ""}
                    کارشناسان پیشتاز به‌زودی برای مشاوره رایگان با شما تماس
                    می‌گیرند.
                  </p>
                  <button
                    onClick={() => {
                      setStatus("idle");
                      setForm({ name: "", phone: "", field: "" });
                    }}
                    className="mt-6 text-sm font-bold text-accent-600 underline decoration-accent-300 underline-offset-4 transition-colors hover:text-accent-500"
                  >
                    ثبت درخواست جدید
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate={false}>
                  <h3 className="text-lg font-black text-ink-950">
                    درخواست تماس کارشناس
                  </h3>
                  <p className="mt-1.5 text-sm leading-7 text-slate-500">
                    اطلاعات زیر را تکمیل کنید تا در اسرع وقت با شما تماس بگیریم.
                  </p>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="consult-name"
                        className="mb-2 block text-sm font-bold text-ink-950"
                      >
                        نام و نام خانوادگی
                      </label>
                      <input
                        id="consult-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, name: e.target.value }))
                        }
                        placeholder="مثال: محمد عباسی"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="consult-phone"
                        className="mb-2 block text-sm font-bold text-ink-950"
                      >
                        شماره تماس
                      </label>
                      <input
                        id="consult-phone"
                        type="tel"
                        required
                        dir="ltr"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, phone: e.target.value }))
                        }
                        placeholder="0912 345 6789"
                        className={`${inputClass} text-left`}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="consult-field"
                        className="mb-2 block text-sm font-bold text-ink-950"
                      >
                        حوزه فعالیت
                      </label>
                      <div className="relative">
                        <select
                          id="consult-field"
                          required
                          value={form.field}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, field: e.target.value }))
                          }
                          className={`${inputClass} appearance-none pe-10 ${
                            form.field ? "" : "text-slate-400"
                          }`}
                        >
                          <option value="" disabled>
                            انتخاب کنید…
                          </option>
                          {FIELDS.map((f) => (
                            <option key={f} value={f}>
                              {f}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute end-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                      </div>
                    </div>
                  </div>

                  {status === "error" && error ? (
                    <p className="mt-5 rounded-xl bg-crimson-500/10 px-4 py-3 text-sm font-bold text-crimson-600">
                      {error}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-accent-500 px-6 py-4 text-base font-extrabold text-ink-950 shadow-lg shadow-accent-500/25 transition-all hover:-translate-y-0.5 hover:bg-accent-400 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                  >
                    <Phone className="size-5" />
                    {status === "loading"
                      ? "در حال ارسال درخواست…"
                      : "درخواست مشاوره رایگان"}
                  </button>

                  <p className="mt-4 text-center text-xs font-semibold text-slate-400">
                    اطلاعات شما فقط برای تماس کارشناسان پیشتاز استفاده می‌شود.
                  </p>
                </form>
              )}
            </div>
          </Reveal>

          {/* Direct contact card */}
          <Reveal delay={0.12} className="lg:col-span-2">
            <aside className="relative h-full overflow-hidden rounded-3xl bg-ink-950 p-6 text-white sm:p-8">
              <div className="pointer-events-none absolute -top-24 end-0 h-64 w-64 rounded-full bg-accent-500/20 blur-[90px]" />

              <span className="relative grid size-12 place-items-center rounded-2xl bg-accent-500 text-ink-950">
                <Headset className="size-6" />
              </span>
              <h3 className="relative mt-5 text-xl font-black">
                تماس مستقیم با کارشناس فروش
              </h3>
              <p className="relative mt-2 text-sm leading-7 text-slate-300">
                پاسخگویی فوری در ساعات کاری برای استعلام قیمت، موجودی و مشاوره
                تجهیز مجموعه شما.
              </p>

              <a
                href={`tel:${PHONE}`}
                dir="ltr"
                className="relative mt-6 block rounded-2xl border border-accent-500/30 bg-accent-500/10 py-4 text-center text-2xl font-black tracking-wider text-accent-400 transition-colors hover:bg-accent-500/15 sm:text-[26px]"
              >
                {PHONE}
              </a>

              <div className="relative mt-6 space-y-3">
                <p className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-400">
                  <Clock className="size-4 text-accent-400" />
                  شنبه تا پنجشنبه — ۹ صبح تا ۶ عصر
                </p>

                <a
                  href={whatsappLink(
                    "سلام، برای دریافت مشاوره و استعلام قیمت تجهیزات با شما در تماسم."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3.5 text-sm font-bold transition-all hover:-translate-y-0.5 hover:border-accent-400/50 hover:bg-white/15"
                >
                  <MessageCircle className="size-5 text-accent-400" />
                  گفتگوی فوری در واتساپ
                </a>
                <a
                  href={`tel:${PHONE}`}
                  className="flex items-center justify-center gap-2 rounded-xl bg-accent-500 px-4 py-3.5 text-sm font-extrabold text-ink-950 transition-all hover:-translate-y-0.5 hover:bg-accent-400"
                >
                  <Phone className="size-5" />
                  تماس تلفنی سریع
                </a>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
