"use client";

import { useState } from "react";
import { Check, Link2, MessageCircle, Send, Share2 } from "lucide-react";

export default function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const url = () => (typeof window !== "undefined" ? window.location.href : "");

  const btn =
    "grid size-10 place-items-center rounded-xl border border-line bg-white text-ink-soft transition hover:border-brand hover:text-brand";

  return (
    <div className="flex items-center gap-2" role="group" aria-label="اشتراک‌گذاری مقاله">
      <span className="me-1 flex items-center gap-1.5 text-sm font-bold text-ink-soft">
        <Share2 className="size-4" /> اشتراک‌گذاری
      </span>
      <a
        className={btn}
        aria-label="اشتراک در واتساپ"
        href="#"
        onClick={(e) => {
          e.preventDefault();
          window.open(`https://wa.me/?text=${encodeURIComponent(`${title} ${url()}`)}`, "_blank", "noopener");
        }}
      >
        <MessageCircle className="size-4" />
      </a>
      <a
        className={btn}
        aria-label="اشتراک در تلگرام"
        href="#"
        onClick={(e) => {
          e.preventDefault();
          window.open(
            `https://t.me/share/url?url=${encodeURIComponent(url())}&text=${encodeURIComponent(title)}`,
            "_blank",
            "noopener",
          );
        }}
      >
        <Send className="size-4" />
      </a>
      <button
        className={btn}
        aria-label={copied ? "لینک کپی شد" : "کپی لینک"}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url());
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {
            /* ignore */
          }
        }}
      >
        {copied ? <Check className="size-4 text-brand" /> : <Link2 className="size-4" />}
      </button>
      <span role="status" className="text-xs text-brand">
        {copied ? "لینک کپی شد" : ""}
      </span>
    </div>
  );
}
