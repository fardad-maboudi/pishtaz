"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ChevronDown,
  Menu,
  Phone,
  Search,
  X,
} from "lucide-react";
import Logo from "./Logo";
import { SITE } from "@/lib/site";

type Cat = { slug: string; title: string; groups: { title: string }[] };
type Suggest = {
  products: { slug: string; name: string; category: string; image?: string }[];
  categories: { slug: string; title: string }[];
  brands: { slug: string; name: string }[];
};

const POPULAR = ["پمپ کارواش", "جک دو ستون", "پولیش", "قری‌کش", "نانو سرامیک", "جاروبرقی صنعتی"];

export default function Header({ categories }: { categories: Cat[] }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [mobileProducts, setMobileProducts] = useState(false);
  const [search, setSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [q, setQ] = useState("");
  const [sug, setSug] = useState<Suggest | null>(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const megaTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close overlays on navigation
  useEffect(() => {
    setMega(false);
    setMobile(false);
    setSearch(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobile || search ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile, search]);

  useEffect(() => {
    if (search) setTimeout(() => inputRef.current?.focus(), 60);
  }, [search]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearch(false);
        setMobile(false);
        setMega(false);
      }
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (q.trim().length < 2) {
      setSug(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q.trim())}`, {
          signal: ctrl.signal,
        });
        setSug(await res.json());
      } catch {
        /* aborted */
      } finally {
        setLoading(false);
      }
    }, 220);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [q]);

  const submit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const v = q.trim();
      setSearch(false);
      router.push(v ? `/products?q=${encodeURIComponent(v)}` : "/products");
    },
    [q, router],
  );

  const openMega = () => {
    if (megaTimer.current) clearTimeout(megaTimer.current);
    setMega(true);
  };
  const closeMega = () => {
    megaTimer.current = setTimeout(() => setMega(false), 140);
  };

  const is = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  const navLink = (active: boolean) =>
    `relative whitespace-nowrap rounded-lg px-3 py-2.5 text-[14.5px] font-medium transition-colors hover:text-brand ${
      active ? "text-brand" : "text-ink"
    } after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-brand after:transition-transform hover:after:scale-x-100 ${
      active ? "after:scale-x-100" : ""
    }`;

  const catLinks = categories.map((c) => ({
    href: `/categories/${c.slug}`,
    label: c.title,
  }));

  const hasResults =
    sug && (sug.products.length || sug.categories.length || sug.brands.length);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur transition-shadow ${
          scrolled ? "shadow-[0_6px_24px_-12px_rgba(32,42,53,0.18)]" : ""
        }`}
      >
        {/* top row */}
        <div
          className={`mx-auto flex max-w-[1320px] items-center gap-3 px-4 transition-all sm:px-6 lg:gap-6 ${
            scrolled ? "py-2" : "py-3.5"
          }`}
        >
          <button
            type="button"
            className="grid size-11 place-items-center rounded-xl border border-line text-ink transition hover:border-brand hover:text-brand xl:hidden"
            aria-label="باز کردن منو"
            aria-expanded={mobile}
            onClick={() => setMobile(true)}
          >
            <Menu className="size-5" />
          </button>

          <Logo />

          <button
            type="button"
            onClick={() => setSearch(true)}
            className="group mx-auto hidden h-12 max-w-xl flex-1 items-center gap-3 rounded-xl border border-line bg-bg px-4 text-start text-sm text-ink-soft transition hover:border-brand hover:bg-white md:flex"
            aria-label="جستجو در محصولات"
          >
            <Search className="size-[18px] text-brand" />
            <span className="flex-1">جستجوی محصول، برند یا دسته‌بندی…</span>
            <kbd className="hidden rounded-md border border-line bg-white px-1.5 py-0.5 text-[11px] text-ink-soft lg:inline">
              Ctrl K
            </kbd>
          </button>

          <div className="ms-auto flex items-center gap-2 md:ms-0">
            <button
              type="button"
              onClick={() => setSearch(true)}
              className="grid size-11 place-items-center rounded-xl border border-line text-ink transition hover:border-brand hover:text-brand md:hidden"
              aria-label="جستجو"
            >
              <Search className="size-5" />
            </button>
            <a
              href={`tel:${SITE.phone}`}
              className="hidden items-center gap-2.5 rounded-xl px-2 py-1 text-ink transition hover:text-brand lg:flex"
            >
              <span className="grid size-10 place-items-center rounded-full bg-brand-tint text-brand">
                <Phone className="size-[18px]" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[11px] text-ink-soft">فروش و مشاوره</span>
                <span dir="ltr" className="text-start text-[15px] font-bold">
                  {SITE.phoneDisplay}
                </span>
              </span>
            </a>
            <Link
              href="/contact?subject=consult"
              className="hidden h-11 items-center rounded-xl bg-brand px-5 text-sm font-bold text-white shadow-[0_8px_20px_-8px_rgba(40,104,215,0.7)] transition hover:bg-brand-dark sm:inline-flex"
            >
              دریافت مشاوره
            </Link>
            <a
              href={`tel:${SITE.phone}`}
              className="grid size-11 place-items-center rounded-xl bg-brand text-white sm:hidden"
              aria-label="تماس تلفنی"
            >
              <Phone className="size-5" />
            </a>
          </div>
        </div>

        {/* nav row */}
        <nav
          aria-label="منوی اصلی"
          className="relative hidden border-t border-line/70 xl:block"
        >
          <div className="mx-auto flex max-w-[1320px] items-center gap-0.5 px-6">
            <Link href="/" className={navLink(is("/"))}>
              خانه
            </Link>
            <div
              onMouseEnter={openMega}
              onMouseLeave={closeMega}
              onFocus={openMega}
              onBlur={closeMega}
            >
              <Link
                href="/products"
                className={`${navLink(is("/products"))} inline-flex items-center gap-1`}
                aria-haspopup="true"
                aria-expanded={mega}
              >
                محصولات
                <ChevronDown
                  className={`size-4 transition-transform ${mega ? "rotate-180" : ""}`}
                />
              </Link>
              <div
                className={`absolute inset-x-0 top-full origin-top border-b border-line bg-white shadow-[0_30px_60px_-30px_rgba(32,42,53,0.25)] transition duration-200 ${
                  mega
                    ? "visible translate-y-0 opacity-100"
                    : "invisible -translate-y-2 opacity-0"
                }`}
              >
                <div className="mx-auto grid max-w-[1320px] grid-cols-4 gap-8 px-6 py-8">
                  {categories.map((c) => (
                    <div key={c.slug}>
                      <Link
                        href={`/categories/${c.slug}`}
                        className="mb-3 flex items-center gap-2 text-[15px] font-extrabold text-ink transition hover:text-brand"
                      >
                        <span className="h-5 w-1 rounded-full bg-brand" />
                        {c.title}
                      </Link>
                      <ul className="space-y-0.5">
                        {c.groups.slice(0, 6).map((g) => (
                          <li key={g.title}>
                            <Link
                              href={`/categories/${c.slug}`}
                              className="block rounded-md py-1 text-sm text-ink-soft transition hover:text-brand"
                            >
                              {g.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={`/products?category=${c.slug}`}
                        className="mt-3 inline-flex items-center gap-1 text-[13px] font-bold text-brand"
                      >
                        همه محصولات
                        <ArrowLeft className="size-3.5" />
                      </Link>
                    </div>
                  ))}
                </div>
                <div className="border-t border-line bg-bg">
                  <div className="mx-auto flex max-w-[1320px] items-center justify-between px-6 py-3 text-sm">
                    <span className="text-ink-soft">
                      محصول مورد نظر را پیدا نکردید؟ کارشناسان ما کمک می‌کنند.
                    </span>
                    <div className="flex gap-6 font-bold">
                      <Link href="/brands" className="text-brand">
                        برندها
                      </Link>
                      <Link href="/products" className="text-brand">
                        کاتالوگ کامل
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {catLinks.map((l) => (
              <Link key={l.href} href={l.href} className={navLink(is(l.href))}>
                {l.label}
              </Link>
            ))}
            <Link href="/academy" className={navLink(is("/academy"))}>
              آکادمی
            </Link>
            <Link href="/services" className={navLink(is("/services"))}>
              خدمات
            </Link>
            <Link href="/about" className={navLink(is("/about"))}>
              درباره ما
            </Link>
            <Link href="/blog" className={navLink(is("/blog"))}>
              مقالات
            </Link>
            <Link href="/contact" className={navLink(is("/contact"))}>
              تماس با ما
            </Link>
          </div>
        </nav>
      </header>

      {/* mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] overflow-hidden xl:hidden ${mobile ? "visible" : "invisible"}`}
        aria-hidden={!mobile}
      >
        <div
          className={`absolute inset-0 bg-ink/20 backdrop-blur-sm transition-opacity ${
            mobile ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobile(false)}
        />
        <aside
          className={`absolute inset-y-0 start-0 flex w-[88%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ${
            mobile ? "translate-x-0" : "translate-x-full"
          }`}
          role="dialog"
          aria-label="منوی موبایل"
        >
          <div className="flex items-center justify-between border-b border-line p-4">
            <Logo />
            <button
              onClick={() => setMobile(false)}
              className="grid size-10 place-items-center rounded-xl border border-line"
              aria-label="بستن منو"
            >
              <X className="size-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-3">
            {[
              { href: "/", label: "خانه" },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="block rounded-xl px-4 py-3 font-bold hover:bg-bg">
                {l.label}
              </Link>
            ))}
            <button
              className="flex w-full items-center justify-between rounded-xl px-4 py-3 font-bold hover:bg-bg"
              onClick={() => setMobileProducts((v) => !v)}
              aria-expanded={mobileProducts}
            >
              محصولات
              <ChevronDown
                className={`size-5 transition ${mobileProducts ? "rotate-180" : ""}`}
              />
            </button>
            {mobileProducts && (
              <div className="mx-3 mb-2 border-s-2 border-brand-tint ps-3">
                <Link href="/products" className="block py-2 text-sm font-bold text-brand">
                  کاتالوگ کامل محصولات
                </Link>
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/categories/${c.slug}`}
                    className="block py-2 text-sm text-ink-soft hover:text-brand"
                  >
                    {c.title}
                  </Link>
                ))}
              </div>
            )}
            {[
              { href: "/brands", label: "برندها" },
              { href: "/academy", label: "آکادمی آموزشی" },
              { href: "/services", label: "خدمات و پس از فروش" },
              { href: "/about", label: "درباره ما" },
              { href: "/blog", label: "مقالات" },
              { href: "/contact", label: "تماس با ما" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`block rounded-xl px-4 py-3 font-bold hover:bg-bg ${
                  is(l.href) ? "text-brand" : ""
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="border-t border-line p-4">
            <a
              href={`tel:${SITE.phone}`}
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-brand font-bold text-white"
            >
              <Phone className="size-5" />
              <span dir="ltr">{SITE.phoneDisplay}</span>
            </a>
          </div>
        </aside>
      </div>

      {/* search overlay */}
      <div
        className={`fixed inset-0 z-[70] ${search ? "visible" : "invisible"}`}
        role="dialog"
        aria-modal="true"
        aria-label="جستجو"
        aria-hidden={!search}
      >
        <div
          className={`absolute inset-0 bg-white/80 backdrop-blur-md transition-opacity ${
            search ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setSearch(false)}
        />
        <div
          className={`relative mx-auto mt-4 w-[calc(100%-2rem)] max-w-3xl rounded-2xl border border-line bg-white shadow-[0_40px_80px_-30px_rgba(32,42,53,0.35)] transition duration-300 sm:mt-24 ${
            search ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
          }`}
        >
          <form onSubmit={submit} className="flex items-center gap-3 border-b border-line px-5">
            <Search className="size-5 text-brand" />
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="نام محصول، برند یا دسته‌بندی را بنویسید…"
              className="h-16 flex-1 bg-transparent text-base outline-none placeholder:text-ink-soft/70"
              aria-label="عبارت جستجو"
              autoComplete="off"
            />
            <button
              type="button"
              onClick={() => setSearch(false)}
              className="grid size-9 place-items-center rounded-lg text-ink-soft hover:bg-bg"
              aria-label="بستن جستجو"
            >
              <X className="size-5" />
            </button>
          </form>
          <div className="max-h-[65vh] overflow-y-auto p-5">
            {q.trim().length < 2 ? (
              <>
                <p className="mb-3 text-xs font-bold text-ink-soft">جستجوهای پرتکرار</p>
                <div className="mb-6 flex flex-wrap gap-2">
                  {POPULAR.map((p) => (
                    <Link
                      key={p}
                      href={`/products?q=${encodeURIComponent(p)}`}
                      className="rounded-full border border-line bg-bg px-4 py-1.5 text-sm transition hover:border-brand hover:text-brand"
                    >
                      {p}
                    </Link>
                  ))}
                </div>
                <p className="mb-3 text-xs font-bold text-ink-soft">دسته‌بندی‌ها</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {categories.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/categories/${c.slug}`}
                      className="flex items-center justify-between rounded-xl border border-line px-4 py-3 text-sm font-bold transition hover:border-brand hover:text-brand"
                    >
                      {c.title}
                      <ArrowLeft className="size-4" />
                    </Link>
                  ))}
                </div>
              </>
            ) : loading && !sug ? (
              <p className="py-6 text-center text-sm text-ink-soft">در حال جستجو…</p>
            ) : hasResults ? (
              <div className="space-y-5">
                {sug!.products.length > 0 && (
                  <div>
                    <p className="mb-2 text-xs font-bold text-ink-soft">محصولات</p>
                    <ul>
                      {sug!.products.map((p) => (
                        <li key={p.slug}>
                          <Link
                            href={`/products/${p.slug}`}
                            className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-bg"
                          >
                            {p.image && (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={p.image} alt="" className="size-12 rounded-lg object-cover" />
                            )}
                            <span className="flex-1">
                              <span className="block text-sm font-bold leading-6">{p.name}</span>
                              <span className="text-xs text-ink-soft">{p.category}</span>
                            </span>
                            <ArrowLeft className="size-4 text-brand" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {(sug!.categories.length > 0 || sug!.brands.length > 0) && (
                  <div className="flex flex-wrap gap-2">
                    {sug!.categories.map((c) => (
                      <Link key={c.slug} href={`/categories/${c.slug}`} className="rounded-full bg-brand-tint px-4 py-1.5 text-sm font-bold text-brand">
                        {c.title}
                      </Link>
                    ))}
                    {sug!.brands.map((b) => (
                      <Link key={b.slug} href={`/brands/${b.slug}`} className="rounded-full border border-line px-4 py-1.5 text-sm font-bold">
                        برند {b.name}
                      </Link>
                    ))}
                  </div>
                )}
                <button
                  onClick={submit}
                  className="w-full rounded-xl border border-brand/30 bg-brand-tint py-3 text-sm font-bold text-brand"
                >
                  مشاهده همه نتایج «{q}»
                </button>
              </div>
            ) : (
              <div className="py-6 text-center">
                <p className="mb-1 font-bold">نتیجه‌ای برای «{q}» پیدا نشد</p>
                <p className="mb-4 text-sm text-ink-soft">
                  اگر به دنبال محصول خاصی هستید، با کارشناسان ما تماس بگیرید.
                </p>
                <Link
                  href="/contact?subject=product"
                  className="inline-flex rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white"
                >
                  ثبت درخواست استعلام
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
