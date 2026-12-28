"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function SortSelect({ value }: { value: string }) {
  const router = useRouter();
  const sp = useSearchParams();
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="text-ink-soft">مرتب‌سازی:</span>
      <select
        value={value}
        onChange={(e) => {
          const params = new URLSearchParams(sp.toString());
          if (e.target.value === "default") params.delete("sort");
          else params.set("sort", e.target.value);
          params.delete("page");
          router.push(`/products?${params.toString()}`);
        }}
        className="h-10 rounded-lg border border-line bg-white px-3 text-sm font-medium outline-none focus:border-brand"
      >
        <option value="default">پیش‌فرض</option>
        <option value="newest">جدیدترین</option>
        <option value="name">نام محصول</option>
        <option value="brand">برند</option>
      </select>
    </label>
  );
}
