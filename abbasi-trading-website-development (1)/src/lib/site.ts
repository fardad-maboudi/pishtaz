export const SITE = {
  name: "بازرگانی پیشتاز",
  brand: "پیشتاز",
  legalName: "بازرگانی عباسی",
  phone: "09116532415",
  phoneDisplay: "۰۹۱۱ ۶۵۳ ۲۴۱۵",
  phoneIntl: "+989116532415",
  whatsapp: "https://wa.me/989116532415",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://pishtaz.co",
  tagline: "تأمین تخصصی تجهیزات تعمیرگاهی، نظافت صنعتی، PDR و دیتیلینگ خودرو",
};

export const CATEGORY_NAV = [
  { slug: "workshop-equipment", label: "تجهیزات تعمیرگاهی" },
  { slug: "cleaning-equipment", label: "نظافتی و کارواش" },
  { slug: "pdr-equipment", label: "صافکاری PDR" },
  { slug: "car-detailing", label: "دیتیلینگ خودرو" },
];

export const SERVICES = [
  {
    key: "consult",
    title: "مشاوره تخصصی پیش از خرید",
    text: "بررسی نیاز، فضا و بودجه شما و پیشنهاد مجموعه تجهیزات متناسب با کسب‌وکارتان، پیش از هر تصمیم خرید.",
    image: "/img/shop-interior.jpg",
  },
  {
    key: "selection",
    title: "انتخاب تجهیزات متناسب",
    text: "مقایسه گزینه‌های موجود در هر دسته و راهنمایی برای انتخاب دستگاه مناسب راه‌اندازی یا توسعه تعمیرگاه، کارواش و استودیو.",
    image: "/img/workshop-hall.jpg",
  },
  {
    key: "install",
    title: "نصب و راه‌اندازی تجهیزات",
    text: "نصب و راه‌اندازی دستگاه‌ها توسط تکنسین‌های متخصص تا تجهیزات از همان ابتدا درست و ایمن کار کنند.",
    image: "/img/lift-suv.jpg",
  },
  {
    key: "parts",
    title: "تأمین قطعات یدکی",
    text: "تأمین قطعات یدکی تجهیزات برای تداوم کار مجموعه شما و جلوگیری از توقف طولانی خدمات.",
    image: "/img/compressor.jpg",
  },
  {
    key: "maintenance",
    title: "سرویس و نگهداری دوره‌ای",
    text: "سرویس و نگهداری دوره‌ای دستگاه‌ها برای حفظ کارایی تجهیزات و افزایش عمر مفید آن‌ها.",
    image: "/img/alignment.jpg",
  },
  {
    key: "repair",
    title: "خدمات تعمیر",
    text: "ارائه خدمات تعمیر تجهیزات و پمپ‌ها و دستگاه‌های موجود در مجموعه محصولات پیشتاز.",
    image: "/img/wash-wheel.jpg",
  },
  {
    key: "support",
    title: "پشتیبانی پس از فروش",
    text: "همراهی مشتریان پس از خرید تجهیزات؛ از پاسخ به پرسش‌های فنی تا راهنمایی برای استفاده درست از دستگاه.",
    image: "/img/polish-hands.jpg",
  },
];

export const INTEREST_OPTIONS = [
  "تجهیزات تعمیرگاهی",
  "تجهیزات نظافتی و کارواش",
  "تجهیزات صافکاری PDR",
  "محصولات دیتیلینگ خودرو",
  "آکادمی دیتیلینگ",
  "خدمات نصب و پس از فروش",
  "سایر موارد",
];
