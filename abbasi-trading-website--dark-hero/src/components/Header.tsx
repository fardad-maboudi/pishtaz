"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, Search, X, Zap } from "lucide-react";
import { cn, gotoProductsTab, PHONE, PHONE_DISPLAY, scrollToId } from "@/lib/utils";
import SearchOverlay from "./SearchOverlay";

interface NavItem {
  label: string;
  href?: string;
  tab?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "صفحه اصلی", href: "home" },
  { label: "تجهیزات تعمیرگاهی", tab: "garage" },
  { label: "کارواش و نظافت", tab: "carwash" },
  { label: "صافکاری PDR", tab: "pdr" },
  { label: "دیتیلینگ خودرو", tab: "detailing" },
  { label: "آکادمی آموزش", href: "academy" },
  { label: "خدمات پس از فروش", href: "services" },
  { label: "درباره ما", href: "about" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (item: NavItem) => {
    setMenuOpen(false);
    if (item.tab) {
      gotoProductsTab(item.tab);
    } else if (item.href) {
      scrollToId(item.href);
    }
  };

  const solid = scrolled || menuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          solid
            ? "border-b border-slate-200/70 bg-white/85 shadow-lg shadow-slate-900/5 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("home");
            }}
            className="group flex items-center gap-3"
            aria-label="بازرگانی پیشتاز — صفحه اصلی"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent-400 to-accent-600 text-ink-950 shadow-lg shadow-accent-500/30 transition-transform duration-300 group-hover:scale-105">
              <Zap className="size-6" strokeWidth={2.5} />
            </span>
            <span className="leading-tight">
              <span
                className={cn(
                  "block text-base font-extrabold transition-colors sm:text-lg",
                  solid ? "text-ink-950" : "text-white"
                )}
              >
                بازرگانی <span className="text-accent-500">پیشتاز</span>
              </span>
              <span
                className={cn(
                  "block text-[11px] font-medium transition-colors",
                  solid ? "text-slate-500" : "text-slate-300"
                )}
              >
                عباسی — تأمین تجهیزات خودرویی
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-0.5 xl:flex">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNav(item)}
                className={cn(
                  "relative rounded-lg px-3 py-2 text-[13px] font-bold transition-colors after:absolute after:bottom-1 after:start-1/2 after:h-0.5 after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-accent-500 after:transition-all after:duration-300 hover:after:w-6",
                  solid
                    ? "text-slate-600 hover:text-ink-950"
                    : "text-slate-200 hover:text-white"
                )}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="جستجوی سریع محصولات"
              className={cn(
                "grid size-10 place-items-center rounded-xl border transition-colors",
                solid
                  ? "border-slate-200 text-slate-600 hover:border-accent-500 hover:text-accent-600"
                  : "border-white/20 text-white/80 hover:border-accent-400 hover:text-accent-400"
              )}
            >
              <Search className="size-5" />
            </button>

            <a
              href={`tel:${PHONE}`}
              className="hidden items-center gap-2 rounded-xl bg-accent-500 px-4 py-2.5 text-ink-950 shadow-lg shadow-accent-500/30 transition-all hover:-translate-y-0.5 hover:bg-accent-400 sm:flex"
            >
              <Phone className="size-4" />
              <span className="text-xs font-extrabold">
                مشاوره رایگان: {PHONE_DISPLAY}
              </span>
            </a>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
              className={cn(
                "grid size-10 place-items-center rounded-xl border transition-colors xl:hidden",
                solid
                  ? "border-slate-200 text-ink-950"
                  : "border-white/20 text-white"
              )}
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="border-t border-slate-200/70 bg-white/95 backdrop-blur-xl xl:hidden">
            <nav className="mx-auto grid max-w-7xl gap-1 px-4 py-4 sm:px-6">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNav(item)}
                  className="rounded-xl px-4 py-3 text-start text-sm font-bold text-slate-700 transition-colors hover:bg-accent-50 hover:text-accent-700"
                >
                  {item.label}
                </button>
              ))}
              <a
                href={`tel:${PHONE}`}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-accent-500 px-4 py-3.5 text-sm font-extrabold text-ink-950 sm:hidden"
              >
                <Phone className="size-4" />
                مشاوره رایگان: {PHONE_DISPLAY}
              </a>
            </nav>
          </div>
        )}
      </header>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
