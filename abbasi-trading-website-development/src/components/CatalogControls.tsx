"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { ChevronDownIcon, CloseIcon, SearchIcon } from "@/components/Icons";
import { toFa } from "@/lib/format";

type Option = { value: string; label: string; count?: number };

export default function CatalogControls({
  categories,
  brands,
  groups,
  total,
  activeGroup,
}: {
  categories: Option[];
  brands: Option[];
  groups: Option[];
  total: number;
  activeGroup?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const [term, setTerm] = useState(searchParams.get("q") ?? "");

  const current = {
    q: searchParams.get("q") ?? "",
    category: searchParams.get("category") ?? "",
    brand: searchParams.get("brand") ?? "",
    group: searchParams.get("group") ?? "",
    sort: searchParams.get("sort") ?? "default",
  };

  const push = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (!value) params.delete(key);
      else params.set(key, value);
    });
    if (!("page" in updates)) params.delete("page");
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    push({ q: term.trim() || null });
  };

  const activeFilters = [
    current.q ? { key: "q", label: `جستجو: ${current.q}` } : null,
    current.category
      ? { key: "category", label: categories.find((c) => c.value === current.category)?.label ?? "" }
      : null,
    current.brand
      ? { key: "brand", label: brands.find((b) => b.value === current.brand)?.label ?? "" }
      : null,
    current.group ? { key: "group", label: current.group } : null,
  ].filter(Boolean) as { key: string; label: string }[];

  const filterPanel = (
    <div className="flex flex-col gap-6">
      <form onSubmit={submitSearch} className="relative">
        <SearchIcon className="pointer-events-none absolute right-3 top-3 h-4.5 w-4.5 text-muted" />
        <input
          type="search"
          value={term}
          onChange={(event) => setTerm(event.target.value)}
          placeholder="جستجو در نام محصول یا برند…"
          aria-label="جستجوی محصولات"
          className="w-full rounded-xl border border-line bg-canvas py-2.5 pr-10 pl-3 text-[0.85rem] outline-none transition-colors focus:border-sky focus:bg-card"
        />
      </form>

      <div>
        <h3 className="mb-3 text-[0.85rem] font-extrabold text-ink">دسته‌بندی محصولات</h3>
        <ul className="flex flex-col gap-1">
          <li>
            <button
              type="button"
              onClick={() => push({ category: null, group: null })}
              className={`w-full rounded-lg px-3 py-2 text-start text-[0.8rem] transition-colors ${
                !current.category ? "bg-brand-50 font-bold text-brand-700" : "text-ink-soft hover:bg-mist"
              }`}
            >
              همه دسته‌بندی‌ها
            </button>
          </li>
          {categories.map((category) => (
            <li key={category.value}>
              <button
                type="button"
                onClick={() => push({ category: category.value, group: null })}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-start text-[0.8rem] transition-colors ${
                  current.category === category.value
                    ? "bg-brand-50 font-bold text-brand-700"
                    : "text-ink-soft hover:bg-mist"
                }`}
              >
                {category.label}
                {typeof category.count === "number" ? (
                  <span className="text-[0.7rem] text-muted numeral">{toFa(category.count)}</span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="mb-3 text-[0.85rem] font-extrabold text-ink">برند</h3>
        <ul className="flex flex-col gap-1">
          <li>
            <button
              type="button"
              onClick={() => push({ brand: null })}
              className={`w-full rounded-lg px-3 py-2 text-start text-[0.8rem] transition-colors ${
                !current.brand ? "bg-brand-50 font-bold text-brand-700" : "text-ink-soft hover:bg-mist"
              }`}
            >
              همه برندها
            </button>
          </li>
          {brands.map((brand) => (
            <li key={brand.value}>
              <button
                type="button"
                onClick={() => push({ brand: brand.value })}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-start text-[0.8rem] transition-colors ${
                  current.brand === brand.value
                    ? "bg-brand-50 font-bold text-brand-700"
                    : "text-ink-soft hover:bg-mist"
                }`}
              >
                {brand.label}
                {typeof brand.count === "number" ? (
                  <span className="text-[0.7rem] text-muted numeral">{toFa(brand.count)}</span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {groups.length ? (
        <div>
          <h3 className="mb-3 text-[0.85rem] font-extrabold text-ink">نوع کاربرد</h3>
          <div className="flex flex-wrap gap-2">
            {groups.map((group) => (
              <button
                key={group.value}
                type="button"
                onClick={() => push({ group: group.value === activeGroup ? null : group.value })}
                className={`rounded-full border px-3 py-1.5 text-[0.75rem] transition-colors ${
                  group.value === activeGroup
                    ? "border-brand bg-brand-50 font-bold text-brand-700"
                    : "border-line text-ink-soft hover:border-sky hover:text-brand"
                }`}
              >
                {group.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div>
        <h3 className="mb-3 text-[0.85rem] font-extrabold text-ink">مرتب‌سازی</h3>
        <label className="flex flex-col gap-1.5">
          <span className="sr-only">مرتب‌سازی محصولات</span>
          <div className="relative">
            <select
              value={current.sort}
              onChange={(event) => push({ sort: event.target.value === "default" ? null : event.target.value })}
              className="w-full appearance-none rounded-xl border border-line bg-canvas px-3 py-2.5 pe-9 text-[0.82rem] text-ink outline-none transition-colors focus:border-sky focus:bg-card"
            >
              <option value="default">پیشنهاد پیشتاز</option>
              <option value="name">نام محصول (الفبایی)</option>
              <option value="brand">برند</option>
              <option value="newest">جدیدترین</option>
            </select>
            <ChevronDownIcon className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted" />
          </div>
        </label>
        <p className="mt-2 text-[0.72rem] leading-6 text-ink-soft">
          قیمت محصولات به‌صورت استعلامی است؛ برای دریافت قیمت، در صفحه محصول درخواست استعلام ثبت کنید.
        </p>
      </div>
    </div>
  );

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[0.85rem] text-ink-soft">
          <span className="font-extrabold text-ink numeral">{toFa(total)}</span> محصول در فهرست فعلی
        </p>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="btn btn-ghost !py-2.5 !text-[0.8rem] lg:hidden"
          aria-expanded={open}
        >
          {open ? "بستن فیلترها" : "فیلترها و مرتب‌سازی"}
        </button>
      </div>

      {activeFilters.length ? (
        <div className="mb-5 flex flex-wrap items-center gap-2">
          {activeFilters.map((filter) => (
            <button
              key={filter.key}
              type="button"
              onClick={() => push({ [filter.key]: null })}
              className="flex items-center gap-1.5 rounded-full border border-sky bg-brand-50 px-3 py-1.5 text-[0.75rem] font-bold text-brand-700 transition-colors hover:bg-brand-100"
            >
              {filter.label}
              <CloseIcon className="h-3.5 w-3.5" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => router.push(pathname, { scroll: false })}
            className="text-[0.75rem] font-bold text-ink-soft underline decoration-line underline-offset-4 transition-colors hover:text-brand"
          >
            حذف همه فیلترها
          </button>
        </div>
      ) : null}

      <div className="card hidden p-5 lg:sticky lg:top-32 lg:block">{filterPanel}</div>

      {open ? <div className="card mt-4 p-5 lg:hidden">{filterPanel}</div> : null}
    </>
  );
}
