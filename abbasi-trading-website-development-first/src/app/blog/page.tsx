import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import Reveal from "@/components/Reveal";
import { Container, Img, PageHero } from "@/components/ui";
import { getArticleCategories, listArticles } from "@/lib/data";
import { formatDate, toFa } from "@/lib/utils";

export const metadata: Metadata = {
  title: "مقالات و مرکز دانش",
  description:
    "مقالات و راهنماهای تخصصی درباره انتخاب تجهیزات تعمیرگاهی، پمپ کارواش، جاروبرقی صنعتی، ابزار PDR، پولیش و نانو سرامیک خودرو.",
  alternates: { canonical: "/blog" },
};

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function BlogPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const q = one(sp.q)?.slice(0, 80) ?? "";
  const category = one(sp.category) ?? "";
  const [articles, cats] = await Promise.all([
    listArticles({ q, category }),
    getArticleCategories(),
  ]);
  const filtering = Boolean(q || category);
  const featured = !filtering ? (articles.find((a) => a.featured) ?? articles[0]) : undefined;
  const rest = featured ? articles.filter((a) => a.id !== featured.id) : articles;

  const pill = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-bold transition ${
      active ? "border-brand bg-brand text-white" : "border-line bg-white hover:border-brand hover:text-brand"
    }`;

  return (
    <>
      <PageHero
        eyebrow="مرکز دانش پیشتاز"
        title="مقالات و راهنمای تخصصی"
        text="نکات فنی، راهنمای خرید و آموزش برای صاحبان تعمیرگاه، کارواش و استودیوهای دیتیلینگ."
        crumbs={[{ label: "خانه", href: "/" }, { label: "مقالات" }]}
      >
        <form action="/blog" className="relative max-w-lg">
          {category && <input type="hidden" name="category" value={category} />}
          <label htmlFor="blog-q" className="sr-only">جستجو در مقالات</label>
          <input
            id="blog-q"
            name="q"
            defaultValue={q}
            placeholder="جستجو در مقالات…"
            className="h-13 w-full rounded-xl border border-line bg-white py-3.5 pe-4 ps-14 outline-none focus:border-brand focus:ring-4 focus:ring-brand/10"
          />
          <button type="submit" aria-label="جستجو" className="absolute start-2 top-2 grid size-10 place-items-center rounded-lg bg-brand text-white">
            <Search className="size-4" />
          </button>
        </form>
      </PageHero>

      <Container className="py-14">
        <div className="mb-10 flex flex-wrap gap-2">
          <Link href={q ? `/blog?q=${encodeURIComponent(q)}` : "/blog"} className={pill(!category)}>
            همه مقالات
          </Link>
          {cats.map((c) => (
            <Link
              key={c}
              href={`/blog?category=${encodeURIComponent(c)}${q ? `&q=${encodeURIComponent(q)}` : ""}`}
              className={pill(category === c)}
            >
              {c}
            </Link>
          ))}
        </div>

        {articles.length === 0 && (
          <div className="rounded-3xl border border-dashed border-line bg-white p-14 text-center">
            <h2 className="text-xl font-extrabold">مقاله‌ای پیدا نشد</h2>
            <p className="mt-2 text-ink-soft">عبارت دیگری را جستجو کنید یا همه مقالات را ببینید.</p>
            <Link href="/blog" className="mt-5 inline-flex rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white">
              همه مقالات
            </Link>
          </div>
        )}

        {featured && (
          <Reveal>
            <Link
              href={`/blog/${featured.slug}`}
              className="img-zoom group mb-14 grid overflow-hidden rounded-3xl border border-line bg-white lg:grid-cols-2"
            >
              <div className="overflow-hidden">
                <Img src={featured.image} alt={featured.title} className="aspect-[16/11] size-full object-cover lg:aspect-auto" />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <span className="mb-4 w-fit rounded-full bg-brand-tint px-3 py-1 text-xs font-bold text-brand">
                  مقاله ویژه · {featured.category}
                </span>
                <h2 className="text-2xl font-black leading-[1.7] transition group-hover:text-brand sm:text-3xl">{featured.title}</h2>
                <p className="mt-3 leading-8 text-ink-soft">{featured.excerpt}</p>
                <p className="mt-5 text-sm text-ink-soft">
                  {formatDate(featured.publishedAt)} · {toFa(featured.readingMinutes)} دقیقه مطالعه
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand">
                  ادامه مطلب <ArrowLeft className="size-4 transition group-hover:-translate-x-1.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        )}

        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((a, i) => (
            <Reveal key={a.id} delay={(i % 3) * 80}>
              <Link href={`/blog/${a.slug}`} className="group block">
                <div className="img-zoom overflow-hidden rounded-2xl">
                  <Img src={a.image} alt={a.title} className="aspect-[4/3] w-full object-cover" />
                </div>
                <div className="mt-5 flex items-center gap-3 text-xs text-ink-soft">
                  <span className="font-bold text-brand">{a.category}</span>
                  <span>{formatDate(a.publishedAt)}</span>
                  <span>{toFa(a.readingMinutes)} دقیقه</span>
                </div>
                <h2 className="mt-2 text-lg font-extrabold leading-8 transition group-hover:text-brand">{a.title}</h2>
                <p className="mt-2 line-clamp-2 text-sm leading-7 text-ink-soft">{a.excerpt}</p>
                <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-brand">
                  ادامه مطلب <ArrowLeft className="size-4 transition group-hover:-translate-x-1.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}
