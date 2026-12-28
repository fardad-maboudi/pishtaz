"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon, TelegramIcon, WhatsappIcon } from "@/components/Icons";

export default function ShareBar({ title, path }: { title: string; path: string }) {
  const [copied, setCopied] = useState(false);
  const url =
    typeof window !== "undefined" ? `${window.location.origin}${path}` : `https://pishtaz.co${path}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const share = async () => {
    if (typeof navigator !== "undefined" && "share" in navigator) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        /* cancelled */
      }
    }
    void copy();
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-[0.78rem] font-bold text-ink-soft">اشتراک‌گذاری:</span>
      <button
        type="button"
        onClick={share}
        className="btn btn-ghost !py-2 !px-3 !text-[0.78rem]"
      >
        اشتراک‌گذاری
      </button>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="اشتراک‌گذاری در واتس‌اپ"
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-line text-ink-soft transition-colors hover:border-sky hover:text-brand"
      >
        <WhatsappIcon className="h-4 w-4" />
      </a>
      <a
        href={`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="اشتراک‌گذاری در تلگرام"
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-line text-ink-soft transition-colors hover:border-sky hover:text-brand"
      >
        <TelegramIcon className="h-4 w-4" />
      </a>
      <button
        type="button"
        onClick={copy}
        className="flex h-9 items-center gap-1.5 rounded-xl border border-line px-3 text-[0.75rem] text-ink-soft transition-colors hover:border-sky hover:text-brand"
      >
        {copied ? <CheckIcon className="h-4 w-4 text-brand" /> : <CopyIcon className="h-4 w-4" />}
        {copied ? "کپی شد" : "کپی لینک"}
      </button>
    </div>
  );
}
