"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeftIcon,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
  PhoneIcon,
  SearchIcon,
} from "@/components/Icons";
import { phoneDisplay, phoneHref } from "@/lib/format";
import type { Category } from "@/db/schema";

type Suggestion = {
  slug: string;
  name: string;
  categoryTitle: string;
  brandName: string | null;
};

export default function Header({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [mobileCategory, setMobileCategory] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const mainCategories = useMemo(
    () => [...categories].sort((a, b) => a.order - b.order).slice(0, 4),
    [categories],
  );

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
        setMegaOpen(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 60);
      document.body.style.overflow = "hidden";
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = "";
      };
    }
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [searchOpen, mobileOpen]);

  useEffect(() => {
    const term = query.trim();
    if (term.length < 2) {
      setSuggestions([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(term)}`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("search failed");
        const data = (await response.json()) as { products: Suggestion[] };
        setSuggestions(data.products ?? []);
      } catch {
        /* aborted or offline */
      } finally {
        setLoading(false);
      }
    }, 260);
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [query]);

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const term = query.trim();
    if (!term) return;
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(`/products?q=${encodeURIComponent(term)}`);
  };

  const navLinks: {
    label: string;
    href: string;
    className?: string;
  }[] = [
    { label: "خانه", href: "/" },
    { label: "محصولات", href: "/products", className: "xl:hidden" },
    { label: "دسته‌بندی‌ها", href: "/products", className: "hidden xl:inline-flex" },
    ...mainCategories.map((category) => ({
      label: category.title,
      href: `/categories/${category.slug}`,
      className: "hidden xl:inline-flex",
    })),
    { label: "مقالات", href: "/blog", className: "hidden xl:inline-flex" },
    { label: "آکادمی آموزش", href: "/academy" },
    { label: "خدمات", href: "/services", className: "hidden xl:inline-flex" },
    { label: "درباره ما", href: "/about" },
    { label: "تماس با ما", href: "/contact" },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-card/95 backdrop-blur-md">
        <div className="hidden border-b border-line/70 bg-mist/60 lg:block">
          <div className="shell flex h-9 items-center justify-between text-[0.72rem] text-ink-soft">
            <p className="flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand" />
              تأمین تخصصی تجهیزات تعمیرگاهی، ماشین‌آلات نظافت صنعتی و محصولات دیتیلینگ
            </p>
            <a
              href={phoneHref}
              className="flex items-center gap-1.5 font-bold text-brand transition-colors hover:text-brand-700"
              dir="ltr"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              {phoneDisplay}
            </a>
          </div>
        </div>

        <div className="shell flex h-16 items-center gap-3 lg:h-[76px] lg:gap-6">
          <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="بازرگانی پیشتاز">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white shadow-[0_10px_20px_-12px_rgba(40,104,215,0.9)] lg:h-11 lg:w-11">
              <svg viewBox="0 0 24 24" className="h-5 w-5 lg:h-6 lg:w-6" fill="none" aria-hidden="true">
                <path
                  d="M4 17.5 10.5 8l4 5 2-2.5L20 17.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="10.5" cy="8" r="1.6" fill="currentColor" />
              </svg>
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[1.15rem] font-extrabold text-ink lg:text-[1.25rem]">
                پیشتاز
              </span>
              <span className="text-[0.62rem] text-ink-soft lg:text-[0.68rem]">
                بازرگانی تجهیزات تخصصی خودرو
              </span>
            </span>
          </Link>

          <form onSubmit={submitSearch} className="hidden flex-1 items-center lg:flex" role="search">
            <div className="relative w-full max-w-xl">
              <SearchIcon className="pointer-events-none absolute right-3.5 h-4.5 w-4.5 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="جستجوی محصول، برند یا دسته‌بندی…"
                aria-label="جستجوی محصولات"
                className="w-full rounded-xl border border-line bg-canvas py-2.5 pr-11 pl-4 text-[0.85rem] text-ink outline-none transition-colors placeholder:text-muted focus:border-sky focus:bg-card"
              />
              <button
                type="submit"
                className="absolute left-1.5 top-1.5 rounded-lg bg-brand px-3 py-1.5 text-[0.75rem] font-bold text-white transition-colors hover:bg-brand-600"
              >
                جستجو
              </button>
            </div>
          </form>

          <div className="ms-auto flex items-center gap-2 lg:ms-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-ink-soft transition-colors hover:border-sky hover:text-brand lg:hidden"
              aria-label="جستجو"
            >
              <SearchIcon className="h-5 w-5" />
            </button>
            <a
              href={phoneHref}
              className="hidden h-10 items-center gap-2 rounded-xl border border-line px-3 text-[0.8rem] font-bold text-ink transition-colors hover:border-sky hover:text-brand md:flex lg:hidden xl:flex"
              dir="ltr"
            >
              <PhoneIcon className="h-4 w-4 text-brand" />
              {phoneDisplay}
            </a>
            <Link
              href="/contact"
              className="btn btn-primary hidden !py-2.5 !text-[0.82rem] sm:inline-flex"
            >
              دریافت مشاوره
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-ink transition-colors hover:border-sky hover:text-brand lg:hidden"
              aria-label="منوی اصلی"
              aria-expanded={mobileOpen}
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        <nav className="hidden border-t border-line/70 lg:block" aria-label="منوی اصلی">
          <div className="shell flex items-center gap-1">
            {navLinks.map((link) =>
              link.href === "/products" ? (
                <div
                  key={link.label}
                  className={`relative ${link.className ?? ""}`}
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setMegaOpen((open) => !open)}
                    aria-expanded={megaOpen}
                    className="flex items-center gap-1.5 rounded-lg px-3 py-3 text-[0.85rem] font-bold text-ink transition-colors hover:bg-brand-50 hover:text-brand"
                  >
                    {link.label}
                    <ChevronDownIcon
                      className={`h-4 w-4 text-muted transition-transform ${megaOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {megaOpen ? (
                    <div className="absolute right-0 top-full z-50 w-[min(90vw,64rem)] pt-2">
                      <div className="card overflow-hidden p-5 shadow-lift">
                        <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
                          {mainCategories.map((category) => (
                            <div key={category.slug} className="flex flex-col gap-2.5">
                              <Link
                                href={`/categories/${category.slug}`}
                                onClick={() => setMegaOpen(false)}
                                className="flex items-center gap-2 text-[0.85rem] font-extrabold text-ink transition-colors hover:text-brand"
                              >
                                <span className="inline-block h-1.5 w-1.5 rounded-full bg-sky" />
                                {category.title}
                              </Link>
                              <ul className="flex flex-col gap-1.5">
                                {category.groups.slice(0, 6).map((group) => (
                                  <li key={group}>
                                    <Link
                                      href={`/products?category=${category.slug}&group=${encodeURIComponent(group)}`}
                                      onClick={() => setMegaOpen(false)}
                                      className="text-[0.78rem] text-ink-soft transition-colors hover:text-brand"
                                    >
                                      {group}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
                          <Link
                            href="/products"
                            onClick={() => setMegaOpen(false)}
                            className="link-arrow text-[0.82rem]"
                          >
                            مشاهده کل کاتالوگ محصولات
                            <ArrowLeftIcon className="h-4 w-4" />
                          </Link>
                          <Link
                            href="/brands"
                            onClick={() => setMegaOpen(false)}
                            className="link-arrow text-[0.82rem]"
                          >
                            برندها و سازندگان
                            <ArrowLeftIcon className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`rounded-lg px-3 py-3 text-[0.85rem] font-bold text-ink transition-colors hover:bg-brand-50 hover:text-brand ${link.className ?? ""}`}
                >
                  {link.label}
                </Link>
              ),
            )}
          </div>
        </nav>
      </header>

      {searchOpen ? (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-ink/35 p-4 pt-20 backdrop-blur-sm sm:pt-28"
          role="dialog"
          aria-modal="true"
          aria-label="جستجوی محصولات"
        >
          <button
            type="button"
            aria-label="بستن جستجو"
            className="absolute inset-0 cursor-default"
            onClick={() => setSearchOpen(false)}
          />
          <div className="card relative z-10 w-full max-w-2xl overflow-hidden p-4 shadow-lift sm:p-5">
            <form onSubmit={submitSearch} className="flex items-center gap-2">
              <SearchIcon className="h-5 w-5 shrink-0 text-brand" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="نام محصول، برند یا گروه محصولی را بنویسید…"
                aria-label="جستجوی محصولات"
                className="flex-1 bg-transparent py-2.5 text-[0.95rem] text-ink outline-none placeholder:text-muted"
              />
              <button type="submit" className="btn btn-primary !py-2 !text-[0.8rem]">
                جستجو
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink-soft transition-colors hover:border-sky hover:text-brand"
                aria-label="بستن"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-3 border-t border-line pt-3">
              {loading ? (
                <p className="py-4 text-center text-[0.82rem] text-muted">در حال جستجو…</p>
              ) : query.trim().length < 2 ? (
                <div className="flex flex-col gap-3 py-2">
                  <p className="text-[0.75rem] font-bold text-ink-soft">دسته‌بندی‌های پیشنهادی</p>
                  <div className="flex flex-wrap gap-2">
                    {mainCategories.map((category) => (
                      <Link
                        key={category.slug}
                        href={`/categories/${category.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="rounded-full border border-line bg-canvas px-3 py-1.5 text-[0.78rem] text-ink-soft transition-colors hover:border-sky hover:text-brand"
                      >
                        {category.title}
                      </Link>
                    ))}
                    <Link
                      href="/products"
                      onClick={() => setSearchOpen(false)}
                      className="rounded-full border border-line bg-canvas px-3 py-1.5 text-[0.78rem] text-ink-soft transition-colors hover:border-sky hover:text-brand"
                    >
                      همه محصولات
                    </Link>
                  </div>
                </div>
              ) : suggestions.length ? (
                <ul className="flex flex-col">
                  {suggestions.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-brand-50"
                      >
                        <span className="flex flex-col">
                          <span className="text-[0.88rem] font-bold text-ink">{item.name}</span>
                          <span className="text-[0.72rem] text-ink-soft">
                            {item.categoryTitle}
                            {item.brandName ? ` — ${item.brandName}` : ""}
                          </span>
                        </span>
                        <ArrowLeftIcon className="h-4 w-4 shrink-0 text-brand" />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="py-6 text-center text-[0.85rem] text-ink-soft">
                  نتیجه‌ای برای «{query}» یافت نشد. برای دریافت راهنمایی با کارشناسان ما تماس بگیرید.
                </p>
              )}
            </div>
          </div>
        </div>
      ) : null}

      {mobileOpen ? (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="منوی موبایل">
          <button
            type="button"
            aria-label="بستن منو"
            className="absolute inset-0 bg-ink/35 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col bg-card shadow-lift">
            <div className="flex items-center justify-between border-b border-line p-4">
              <span className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white">
                  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" aria-hidden="true">
                    <path
                      d="M4 17.5 10.5 8l4 5 2-2.5L20 17.5"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="text-[1.05rem] font-extrabold text-ink">پیشتاز</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink-soft"
                aria-label="بستن"
              >
                <CloseIcon className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  const term = query.trim();
                  setMobileOpen(false);
                  router.push(term ? `/products?q=${encodeURIComponent(term)}` : "/products");
                }}
                className="relative mb-4"
              >
                <SearchIcon className="pointer-events-none absolute right-3 top-3 h-4.5 w-4.5 text-muted" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="جستجوی محصولات…"
                  aria-label="جستجوی محصولات"
                  className="w-full rounded-xl border border-line bg-canvas py-2.5 pr-10 pl-3 text-[0.85rem] outline-none focus:border-sky focus:bg-card"
                />
              </form>

              <nav className="flex flex-col gap-1">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-[0.9rem] font-bold text-ink transition-colors hover:bg-brand-50"
                >
                  خانه
                </Link>
                <Link
                  href="/products"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-[0.9rem] font-bold text-ink transition-colors hover:bg-brand-50"
                >
                  همه محصولات
                </Link>

                <div className="mt-2 border-t border-line pt-2">
                  <p className="px-3 py-2 text-[0.72rem] font-bold text-muted">دسته‌بندی محصولات</p>
                  {mainCategories.map((category) => (
                    <div key={category.slug}>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileCategory(mobileCategory === category.slug ? null : category.slug)
                        }
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-[0.9rem] font-bold text-ink transition-colors hover:bg-brand-50"
                        aria-expanded={mobileCategory === category.slug}
                      >
                        {category.title}
                        <ChevronDownIcon
                          className={`h-4 w-4 text-muted transition-transform ${
                            mobileCategory === category.slug ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {mobileCategory === category.slug ? (
                        <ul className="mb-1 flex flex-col gap-0.5 pe-3 ps-5">
                          <li>
                            <Link
                              href={`/categories/${category.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className="block rounded-lg px-3 py-2 text-[0.8rem] font-bold text-brand"
                            >
                              صفحه دسته‌بندی
                            </Link>
                          </li>
                          {category.groups.map((group) => (
                            <li key={group}>
                              <Link
                                href={`/products?category=${category.slug}&group=${encodeURIComponent(group)}`}
                                onClick={() => setMobileOpen(false)}
                                className="block rounded-lg px-3 py-1.5 text-[0.8rem] text-ink-soft"
                              >
                                {group}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  ))}
                </div>

                <div className="mt-2 flex flex-col gap-1 border-t border-line pt-2">
                  {[
                    { label: "خدمات و پشتیبانی", href: "/services" },
                    { label: "آکادمی آموزش دیتیلینگ", href: "/academy" },
                    { label: "مقالات و راهنماها", href: "/blog" },
                    { label: "برندها", href: "/brands" },
                    { label: "درباره ما", href: "/about" },
                    { label: "تماس با ما", href: "/contact" },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-xl px-3 py-2.5 text-[0.9rem] font-bold text-ink transition-colors hover:bg-brand-50"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </nav>
            </div>

            <div className="border-t border-line p-4">
              <a href={phoneHref} className="btn btn-primary w-full" dir="ltr">
                <PhoneIcon className="h-4 w-4" />
                {phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
