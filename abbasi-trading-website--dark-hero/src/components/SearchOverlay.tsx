"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Search, X } from "lucide-react";
import { PRODUCTS, PRODUCT_TABS } from "@/data/catalog";
import { gotoProductsTab } from "@/lib/utils";

export default function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      const t = setTimeout(() => inputRef.current?.focus(), 100);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const results = useMemo(() => {
    const q = query.trim();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.title.includes(q) || p.brand.toLowerCase().includes(q.toLowerCase())
    ).slice(0, 8);
  }, [query]);

  const tabLabel = (tab: string) =>
    PRODUCT_TABS.find((t) => t.id === tab)?.label ?? "";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="جستجوی محصولات"
        >
          <div className="absolute inset-0 bg-ink-950/80 backdrop-blur-md" />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative mx-auto mt-24 w-[min(92vw,620px)] overflow-hidden rounded-3xl border border-white/10 bg-ink-900 shadow-2xl"
          >
            {/* Input */}
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <Search className="size-5 shrink-0 text-accent-400" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="text"
                placeholder="جستجو در محصولات… (مثلاً: پمپ کارواش، سرامیک، تکنوصاف)"
                className="w-full bg-transparent text-sm font-semibold text-white outline-none placeholder:text-slate-500"
              />
              <button
                onClick={onClose}
                aria-label="بستن جستجو"
                className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/15 text-slate-400 transition-colors hover:border-white/40 hover:text-white"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[52vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <p className="px-4 py-10 text-center text-sm font-semibold text-slate-400">
                  محصولی با این عبارت پیدا نشد.
                  <br />
                  <span className="text-xs text-slate-500">
                    با کارشناسان ما تماس بگیرید تا کالای مورد نظر را تأمین کنیم.
                  </span>
                </p>
              ) : (
                results.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      gotoProductsTab(p.tab);
                      onClose();
                    }}
                    className="group flex w-full items-center gap-4 rounded-2xl p-3 text-start transition-colors hover:bg-white/5"
                  >
                    <span className="relative size-14 shrink-0 overflow-hidden rounded-xl">
                      <img
                        src={p.image}
                        alt=""
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold text-white">
                        {p.title}
                      </span>
                      <span className="mt-1 block text-[11px] font-semibold text-slate-400">
                        {p.brand} · {tabLabel(p.tab)}
                      </span>
                    </span>
                    <ArrowLeft className="size-4 shrink-0 text-slate-500 transition-all group-hover:-translate-x-1 group-hover:text-accent-400" />
                  </button>
                ))
              )}
            </div>

            <div className="border-t border-white/10 px-5 py-3">
              <p className="text-[11px] font-semibold text-slate-500">
                برای بستن، کلید Esc را فشار دهید یا بیرون پنل کلیک کنید.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
