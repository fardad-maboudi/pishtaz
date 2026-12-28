import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import { ArrowLeftIcon, SearchIcon } from "@/components/Icons";
import { getArticles } from "@/lib/data";
import { faDate, readingTime, toFa } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "مقالات و راهنماها",
  description:
    "راهنمای انتخاب تجهیزات تعمیرگاه، پمپ کارواش، جاروبرقی صنعتی، ابزار صافکاری PDR و مراحل اجرای پوشش نانو سرامیک در مرکز دانش بازرگانی پیشتاز.",
  alternates: { canonical: "/blog" },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value ?? undefined;

export default async function BlogPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const q = first(params.q);
  const topic = first(params.topic);
  const page = Number(first(params.page) ?? "1") || 1;

  const result = await getArticles({ q, topic, page, perPage: 9 });

  const buildHref = (nextPage: number) => {
    const search = new URLSearchParams();
    if (q) search.set("q", q);
    if (topic) search.set("topic", topic);
    if (nextPage > 1) search.set("page", String(nextPage));
    const query = search.toString();
    return query ? `/blog?${query}` : "/blog";
  };

  return (
    <>
      <section className="relative border-b border-line bg-card">
        <div className="grid-lines pointer-events-none absolute inset-0 h-48 opacity-30" aria-hidden="true" />
        <div className="shell relative py-10 lg:py-14">
          <Breadcrumbs items={[{ label: "مقالات و راهنماها" }]} />
          <h1 className="mt-4 text-[1.7rem] leading-[1.5] text-ink sm:text-[2.1rem]">
            مرکز دانش پیشتاز
          </h1>
          <p className="mt-4 max-w-2xl text-[0.95rem] leading-9 text-ink-soft">
            راهنماها و مقالات فنی برای انتخاب آگاهانه تجهیزات، شناخت فرآیندهای دیتیلینگ و کاهش هزینه‌های
            اشتباه در راه‌اندازی و توسعه کسب‌وکار.
          </p>

          <form action="/blog" method="get" className="mt-7 flex max-w-xl gap-2">
            <div className="relative flex-1">
              <SearchIcon className="pointer-events-none absolute right-3.5 top-3.5 h-4.5 w-4.5 text-muted" />
              <input
                type="search"
                name="q"
                defaultValue={q ?? ""}
                placeholder="جستجو در مقالات…"
                aria-label="جستجو در مقالات"
                className="w-full rounded-xl border border-line bg-canvas py-2.5 pr-11 pl-3 text-[0.85rem] outline-none transition-colors focus:border-sky focus:bg-card"
              />
            </div>
            <button type="submit" className="btn btn-primary !px-5 !py-2.5 !text-[0.82rem]">
              جستجو
            </button>
          </form>

          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/blog"
              className={`rounded-full border px-3.5 py-1.5 text-[0.78rem] transition-colors ${
                !topic ? "border-brand bg-brand-50 font-bold text-brand-700" : "border-line bg-card text-ink-soft hover:border-sky"
              }`}
            >
              همه موضوعات
            </Link>
            {result.topics.map((item) => (
              <Link
                key={item.topic}
                href={`/blog?topic=${encodeURIComponent(item.topic)}`}
                className={`rounded-full border px-3.5 py-1.5 text-[0.78rem] transition-colors ${
                  topic === item.topic
                    ? "border-brand bg-brand-50 font-bold text-brand-700"
                    : "border-line bg-card text-ink-soft hover:border-sky"
                }`}
              >
                {item.topic}
                <span className="ms-1.5 text-[0.68rem] text-muted numeral">{toFa(item.total)}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="shell">
          <p className="mb-6 text-[0.85rem] text-ink-soft">
            <span className="font-extrabold text-ink numeral">{toFa(result.total)}</span> مقاله
            {q ? ` برای «${q}»` : ""}
            {topic ? ` در موضوع «${topic}»` : ""}
          </p>

          {result.items.length ? (
            <>
              <div className="grid gap-6 lg:grid-cols-3">
                {result.items.map((article, index) => (
                  <Reveal key={article.slug} delay={(index % 3) * 80}>
                    <article className="card group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-sky hover:shadow-lift">
                      <Link href={`/blog/${article.slug}`} className="media media-hover relative aspect-[16/9] block">
                        <Image
                          src={article.cover ?? "/images/editorial.jpg"}
                          alt={article.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 33vw"
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col gap-3 p-5">
                        <div className="flex items-center gap-2.5 text-[0.7rem] text-ink-soft">
                          <span className="rounded-full bg-brand-50 px-2.5 py-1 font-bold text-brand-700">
                            {article.topic}
                          </span>
                          <span>{faDate(article.publishedAt)}</span>
                          <span className="text-muted">•</span>
                          <span>{readingTime(article.readingMinutes)}</span>
                        </div>
                        <h2 className="text-[1.02rem] leading-8 font-extrabold text-ink">
                          <Link href={`/blog/${article.slug}`} className="transition-colors hover:text-brand">
                            {article.title}
                          </Link>
                        </h2>
                        <p className="line-clamp-3 text-[0.83rem] leading-7 text-ink-soft">
                          {article.excerpt}
                        </p>
                        <Link href={`/blog/${article.slug}`} className="link-arrow mt-auto text-[0.8rem]">
                          ادامه مطلب
                          <ArrowLeftIcon className="h-4 w-4" />
                        </Link>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>

              {result.pageCount > 1 ? (
                <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="صفحه‌بندی مقالات">
                  {Array.from({ length: result.pageCount }, (_, index) => index + 1).map((pageNumber) => (
                    <Link
                      key={pageNumber}
                      href={buildHref(pageNumber)}
                      aria-current={pageNumber === result.page ? "page" : undefined}
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border text-[0.82rem] font-bold transition-colors ${
                        pageNumber === result.page
                          ? "border-brand bg-brand text-white"
                          : "border-line bg-card text-ink-soft hover:border-sky hover:text-brand"
                      }`}
                    >
                      {toFa(pageNumber)}
                    </Link>
                  ))}
                </nav>
              ) : null}
            </>
          ) : (
            <div className="card flex flex-col items-center gap-4 p-10 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mist text-ink-soft">
                <SearchIcon className="h-7 w-7" />
              </span>
              <h2 className="text-[1.1rem] text-ink">مقاله‌ای یافت نشد</h2>
              <p className="max-w-md text-[0.85rem] leading-8 text-ink-soft">
                عبارت دیگری را جستجو کنید یا موضوع را تغییر دهید. سؤال فنی خود را می‌توانید مستقیماً از
                کارشناسان پیشتاز بپرسید.
              </p>
              <Link href="/blog" className="btn btn-primary">
                نمایش همه مقالات
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
