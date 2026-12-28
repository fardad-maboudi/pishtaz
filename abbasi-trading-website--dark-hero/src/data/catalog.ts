export type TabId = "carwash" | "pdr" | "detailing" | "garage";

export interface ProductTab {
  id: TabId;
  label: string;
}

export const PRODUCT_TABS: ProductTab[] = [
  { id: "carwash", label: "کارواش و نظافت" },
  { id: "pdr", label: "صافکاری PDR" },
  { id: "detailing", label: "دیتیلینگ خودرو" },
  { id: "garage", label: "تجهیزات تعمیرگاهی" },
];

export interface Product {
  id: string;
  title: string;
  brand: string;
  tab: TabId;
  image: string;
  badge?: string;
}

const img = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200`;

export const PRODUCTS: Product[] = [
  // ————— کارواش و نظافت
  {
    id: "cw-1",
    title: "پمپ کارواش ۲۰۷ بار فشار قوی ایتالیایی",
    brand: "Annovi Reverberi",
    tab: "carwash",
    image: img(6873175),
    badge: "پرفروش",
  },
  {
    id: "cw-2",
    title: "پمپ کارواش ۱۱۰ بار کومت (Comet)",
    brand: "Comet",
    tab: "carwash",
    image: img(6873178),
  },
  {
    id: "cw-3",
    title: "جاروبرقی صنعتی سطلی سه‌موتوره (آب و خاک)",
    brand: "آنا موتور AEG",
    tab: "carwash",
    image: img(6872599),
    badge: "پیشنهاد ویژه",
  },
  {
    id: "cw-4",
    title: "موکت و مبل‌شوی صنعتی آنا موتور AEG مدل SC83",
    brand: "آنا موتور AEG",
    tab: "carwash",
    image: img(5233271),
  },
  {
    id: "cw-5",
    title: "دستگاه واکس‌زن برقی اتوماتیک آنا (مدل SH42 چهار برس)",
    brand: "آنا موتور AEG",
    tab: "carwash",
    image: img(4870737),
  },
  {
    id: "cw-6",
    title: "مخزن کف‌پاش کارواش ۲۰۰ لیتری صنعتی",
    brand: "پیشتاز",
    tab: "carwash",
    image: img(4870739),
  },
  // ————— صافکاری PDR
  {
    id: "pdr-1",
    title: "دستگاه صافکاری تکنوصاف ۱۹۰۰۰",
    brand: "Techno Saf",
    tab: "pdr",
    image: img(416412),
    badge: "پرفروش",
  },
  {
    id: "pdr-2",
    title: "دستگاه صافکاری Hot Box Techno Saf",
    brand: "Techno Saf",
    tab: "pdr",
    image: img(6789020),
  },
  {
    id: "pdr-3",
    title: "دستگاه بادگیری سوپر پلاس",
    brand: "پیشتاز",
    tab: "pdr",
    image: img(8985610),
  },
  {
    id: "pdr-4",
    title: "ست قری‌کش (چسبونک) ۱۵۰ عددی کامل",
    brand: "Zetool",
    tab: "pdr",
    image: img(9607054),
    badge: "کامل‌ترین ست",
  },
  {
    id: "pdr-5",
    title: "میز میله تکنوصاف (استند ابزار PDR)",
    brand: "Techno Saf",
    tab: "pdr",
    image: img(7540627),
  },
  {
    id: "pdr-6",
    title: "چکش نیش‌خوابان طرح آمریکایی (کله قندی)",
    brand: "Zetool",
    tab: "pdr",
    image: img(33134951),
  },
  // ————— دیتیلینگ خودرو
  {
    id: "dt-1",
    title: "سرامیک بدنه حرفه‌ای SAM",
    brand: "SAM",
    tab: "detailing",
    image: img(14231701),
    badge: "پرفروش",
  },
  {
    id: "dt-2",
    title: "کیت نانو سرامیک بدنه بلیندو و HPC",
    brand: "Belindo / HPC",
    tab: "detailing",
    image: img(14231684),
  },
  {
    id: "dt-3",
    title: "پولیش زبر H9 کوکمی (۱ لیتری)",
    brand: "Koch-Chemie",
    tab: "detailing",
    image: img(5233258),
  },
  {
    id: "dt-4",
    title: "دستگاه تورنادو گان (مخصوص صفرشویی)",
    brand: "پیشتاز",
    tab: "detailing",
    image: img(14908957),
  },
  {
    id: "dt-5",
    title: "دستگاه شفاف‌سازی و رفع ماتی چراغ",
    brand: "پیشتاز",
    tab: "detailing",
    image: img(4870702),
  },
  {
    id: "dt-6",
    title: "چراغ قوه UV مخصوص تشخیص رنگ و لکه",
    brand: "پیشتاز",
    tab: "detailing",
    image: img(14615261),
  },
  // ————— تجهیزات تعمیرگاهی
  {
    id: "gr-1",
    title: "جک دوستون و چهارستون صنعتی",
    brand: "پیشتاز",
    tab: "garage",
    image: img(8986033),
    badge: "پرفروش",
  },
  {
    id: "gr-2",
    title: "دستگاه لاستیک‌درآر و بالانس چرخ",
    brand: "پیشتاز",
    tab: "garage",
    image: img(8985666),
  },
  {
    id: "gr-3",
    title: "دستگاه دیاگ پیشرفته و انژکتورشور",
    brand: "پیشتاز",
    tab: "garage",
    image: img(8986137),
  },
  {
    id: "gr-4",
    title: "شارژر گاز کولر و کمپرسور باد اسکرو",
    brand: "پیشتاز",
    tab: "garage",
    image: img(8985609),
  },
];

export const BRANDS: Array<{ latin: string; fa: string }> = [
  { latin: "Mafra", fa: "مفرا ایتالیا" },
  { latin: "Koch-Chemie", fa: "کوکمی" },
  { latin: "Comet", fa: "کومت" },
  { latin: "Annovi", fa: "آنوویی" },
  { latin: "Sonax", fa: "سوناکس" },
  { latin: "Palinal", fa: "پالینال" },
  { latin: "Techno Saf", fa: "تکنو صف" },
  { latin: "Zetool", fa: "زتول" },
];
