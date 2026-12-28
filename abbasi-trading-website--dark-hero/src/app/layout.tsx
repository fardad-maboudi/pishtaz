import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default:
      "بازرگانی عباسی (پیشتاز) | تجهیزات تعمیرگاهی، کارواش صنعتی و دیتیلینگ خودرو",
    template: "%s | بازرگانی عباسی (پیشتاز)",
  },
  description:
    "بیش از دو دهه تجربه در تأمین تجهیزات تعمیرگاهی، کارواش و نظافت صنعتی، ابزارآلات صافکاری PDR و مواد دیتیلینگ خودرو با تضمین اصالت، گارانتی و خدمات پس از فروش واقعی در سراسر کشور.",
  keywords: [
    "تجهیزات تعمیرگاهی",
    "کارواش صنعتی",
    "پمپ کارواش",
    "صافکاری PDR",
    "دیتیلینگ خودرو",
    "نانو سرامیک",
    "بازرگانی عباسی",
    "پیشتاز",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white font-sans text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
