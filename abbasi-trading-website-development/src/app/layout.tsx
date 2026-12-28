import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Vazirmatn } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getNavCategories } from "@/lib/nav";
import { phone } from "@/lib/format";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const siteUrl = "https://pishtaz.co";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "بازرگانی پیشتاز | تأمین تجهیزات تعمیرگاهی، کارواش و دیتیلینگ خودرو",
    template: "%s | بازرگانی پیشتاز",
  },
  description:
    "بازرگانی پیشتاز با بیش از دو دهه تجربه، تأمین‌کننده تجهیزات تعمیرگاهی، ماشین‌آلات نظافت صنعتی و کارواش، ابزار صافکاری PDR و محصولات حرفه‌ای دیتیلینگ خودرو است.",
  keywords: [
    "تجهیزات تعمیرگاهی",
    "پمپ کارواش",
    "جاروبرقی صنعتی",
    "صافکاری PDR",
    "دیتیلینگ خودرو",
    "پولیش و سرامیک",
    "بازرگانی پیشتاز",
  ],
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "بازرگانی پیشتاز",
    title: "بازرگانی پیشتاز | تجهیزات حرفه‌ای، استانداردی فراتر از انتظار",
    description:
      "تأمین تخصصی تجهیزات تعمیرگاهی، ماشین‌آلات نظافت صنعتی و محصولات حرفه‌ای دیتیلینگ خودرو با بیش از دو دهه تجربه.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#2868d7",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const categories = await getNavCategories();
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "بازرگانی پیشتاز",
    alternateName: "Abbasi Trading",
    url: siteUrl,
    telephone: `+98${phone.slice(1)}`,
    description:
      "تأمین‌کننده تجهیزات تعمیرگاهی، ماشین‌آلات نظافت صنعتی، ابزار صافکاری PDR و محصولات حرفه‌ای دیتیلینگ خودرو.",
    knowsAbout: [
      "تجهیزات تعمیرگاهی خودرو",
      "ماشین‌آلات نظافت صنعتی",
      "صافکاری بدون رنگ",
      "دیتیلینگ خودرو",
    ],
  };

  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="flex min-h-screen flex-col bg-canvas text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:right-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          رفتن به محتوای اصلی
        </a>
        <Header categories={categories} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer categories={categories} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
      </body>
    </html>
  );
}
