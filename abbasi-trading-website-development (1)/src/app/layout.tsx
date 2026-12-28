import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Phone } from "lucide-react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getCategories } from "@/lib/data";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "بازرگانی پیشتاز | تجهیزات تعمیرگاهی، کارواش، PDR و دیتیلینگ خودرو",
    template: "%s | بازرگانی پیشتاز",
  },
  description:
    "بازرگانی عباسی (پیشتاز)؛ تأمین تخصصی تجهیزات تعمیرگاهی، ماشین‌آلات نظافت صنعتی و کارواش، ابزار صافکاری PDR و محصولات حرفه‌ای دیتیلینگ خودرو با بیش از دو دهه تجربه.",
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "بازرگانی پیشتاز",
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F8FA",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  let cats: Awaited<ReturnType<typeof getCategories>> = [];
  try {
    cats = await getCategories();
  } catch {
    cats = [];
  }
  return (
    <html lang="fa" dir="rtl">
      <body>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          پرش به محتوای اصلی
        </a>
        <Header
          categories={cats.map((c) => ({
            slug: c.slug,
            title: c.title,
            groups: c.groups.map((g) => ({ title: g.title })),
          }))}
        />
        <main id="main">{children}</main>
        <Footer categories={cats.map((c) => ({ slug: c.slug, title: c.title }))} />
        <a
          href={`tel:${SITE.phone}`}
          className="fixed inset-x-4 bottom-4 z-40 flex h-12 items-center justify-center gap-2 rounded-2xl bg-brand font-bold text-white shadow-[0_14px_30px_-10px_rgba(40,104,215,0.7)] md:hidden"
        >
          <Phone className="size-5" />
          تماس با کارشناسان فروش
        </a>
      </body>
    </html>
  );
}
