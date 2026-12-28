"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, CarFront, Droplets, Sparkles, Wrench } from "lucide-react";
import { PRODUCTS, PRODUCT_TABS, type TabId } from "@/data/catalog";
import { cn, whatsappLink } from "@/lib/utils";
import SectionHeader from "./SectionHeader";

const TAB_ICONS: Record<TabId, typeof Droplets> = {
  carwash: Droplets,
  pdr: Wrench,
  detailing: Sparkles,
  garage: CarFront,
};

export default function ProductsShowcase() {
  const [active, setActive] = useState<TabId>("carwash");

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail as TabId | undefined;
      if (!detail) return;
      setActive(detail);
      document
        .getElementById("products")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener("pishtaz:goto-tab", handler);
    return () => window.removeEventListener("pishtaz:goto-tab", handler);
  }, []);

  const products = useMemo(
    () => PRODUCTS.filter((p) => p.tab === active),
    [active]
  );

  return (
    <section id="products" className="bg-mist py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="فروشگاه تخصصی پیشتاز"
          title="محصولات منتخب با تضمین اصالت"
          description="برترین تجهیزات و مواد مصرفی دنیا با تضمین اصالت و گارانتی — برای استعلام قیمت، بی‌درنگ با کارشناسان فروش در تماس باشید."
        />

        {/* Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2 sm:gap-3">
          {PRODUCT_TABS.map((tab) => {
            const Icon = TAB_ICONS[tab.id];
            const isActive = active === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                aria-pressed={isActive}
                className={cn(
                  "flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-bold transition-all sm:px-5",
                  isActive
                    ? "border-accent-500 bg-accent-500 text-ink-950 shadow-lg shadow-accent-500/25"
                    : "border-slate-200 bg-white text-slate-600 hover:border-accent-400 hover:text-accent-600"
                )}
              >
                <Icon className="size-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {products.map((product, i) => (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.35,
                  delay: i * 0.04,
                  ease: "easeOut",
                }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-500/40 hover:shadow-xl hover:shadow-slate-900/10"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {product.badge ? (
                    <span className="absolute top-3 start-3 rounded-full bg-crimson-500 px-3 py-1 text-[11px] font-bold text-white shadow-lg shadow-crimson-500/30">
                      {product.badge}
                    </span>
                  ) : null}
                  <span className="absolute bottom-3 end-3 rounded-full bg-ink-950/70 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                    {product.brand}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="flex-1 text-[15px] font-extrabold leading-7 text-ink-950">
                    {product.title}
                  </h3>
                  <a
                    href={whatsappLink(
                      `سلام، درخواست استعلام قیمت برای «${product.title}» دارم.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-ink-950 transition-all hover:border-accent-500 hover:bg-accent-500"
                  >
                    استعلام قیمت / جزئیات
                    <ArrowLeft className="size-4" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-10 text-center text-sm font-semibold text-slate-400">
          کالای مورد نظر خود را پیدا نکردید؟ فهرست ما بسیار کامل‌تر است —{" "}
          <a
            href={whatsappLink(
              "سلام، به دنبال محصولی خاص هستم؛ راهنمایی می‌خواهم."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="font-extrabold text-accent-600 underline decoration-accent-300 underline-offset-4 transition-colors hover:text-accent-500"
          >
            از ما بپرسید
          </a>
        </p>
      </div>
    </section>
  );
}
