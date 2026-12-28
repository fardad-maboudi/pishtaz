import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleBody from "@/components/ArticleBody";
import Breadcrumbs from "@/components/Breadcrumbs";
import ShareBar from "@/components/ShareBar";
import Reveal from "@/components/Reveal";
import { ArrowLeftIcon, ClockIcon, PhoneIcon } from "@/components/Icons";
import { getArticle, getArticles, getRelatedArticles } from "@/lib/data";
import { faDate, phoneDisplay, phoneHref, readingTime, toFa } from "@/lib/format";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug).catch(() => undefined);
  if (!article) return { title: "مقاله یافت نشد" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.publishedAt.toISOString(),
    },
  };
}

export default async function ArticlePage({ params }: { params: Params }) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const [related, latest] = await Promise.all([
    getRelatedArticles(article, 3),
    getArticles({ perPage: 4 }),
  ]);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt.toISOString(),
    articleSection: article.topic,
    inLanguage: "fa-IR",
  };

  return (
    <>
      <section className="border-b border-line bg-card">
        <div className="shell py-8 lg:py-10">
          <Breadcrumbs
            items={[
              { label: "مقالات و راهنماها", href: "/blog" },
              { label: article.topic, href: `/blog?topic=${encodeURIComponent(article.topic)}` },
              { label: article.title },
            ]}
          />
        </div>
      </section>

      <article className="py-10 lg:py-14">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <Reveal>
              <div className="flex flex-wrap items-center gap-2.5 text-[0.75rem] text-ink-soft">
                <span className="rounded-full bg-brand-50 px-3 py-1 font-bold text-brand-700">
                  {article.topic}
                </span>
                <span>{faDate(article.publishedAt)}</span>
                <span className="text-muted">•</span>
                <span className="flex items-center gap-1">
                  <ClockIcon className="h-3.5 w-3.5" />
                  {readingTime(article.readingMinutes)}
                </span>
              </div>

              <h1 className="mt-4 text-[1.6rem] leading-[1.55] text-ink sm:text-[2.05rem]">
                {article.title}
              </h1>
              <p className="mt-4 text-[0.95rem] leading-9 text-ink-soft">{article.excerpt}</p>
            </Reveal>

            <Reveal className="media relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-line" delay={80}>
              <Image
                src={article.cover ?? "/images/editorial.jpg"}
                alt={article.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            </Reveal>

            <Reveal className="mt-8">
              <ArticleBody body={article.body} />
            </Reveal>

            <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6">
              <ShareBar title={article.title} path={`/blog/${article.slug}`} />
              <div className="card flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[0.85rem] leading-7 text-ink-soft">
                  سؤال فنی دارید؟ کارشناسان بازرگانی پیشتاز پاسخ می‌دهند.
                </p>
                <a href={phoneHref} className="btn btn-primary" dir="ltr">
                  <PhoneIcon className="h-4 w-4" />
                  {phoneDisplay}
                </a>
              </div>
            </div>

            {related.length ? (
              <div className="mt-12">
                <h2 className="text-[1.2rem] text-ink">مقالات مرتبط</h2>
                <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/blog/${item.slug}`}
                      className="card group flex flex-col gap-2 p-5 transition-colors hover:border-sky"
                    >
                      <span className="text-[0.7rem] font-bold text-brand-700">{item.topic}</span>
                      <h3 className="text-[0.92rem] leading-7 font-extrabold text-ink group-hover:text-brand">
                        {item.title}
                      </h3>
                      <span className="text-[0.7rem] text-muted">
                        {readingTime(item.readingMinutes)}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <aside className="lg:col-span-4">
            <div className="card sticky top-32 p-6">
              <h2 className="text-[0.95rem] font-extrabold text-ink">آخرین مقالات</h2>
              <ul className="mt-4 flex flex-col divide-y divide-line">
                {latest.items
                  .filter((item) => item.slug !== article.slug)
                  .slice(0, 4)
                  .map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/blog/${item.slug}`}
                        className="flex flex-col gap-1.5 py-3 transition-colors hover:text-brand"
                      >
                        <span className="text-[0.85rem] font-bold text-ink">{item.title}</span>
                        <span className="flex items-center gap-2 text-[0.7rem] text-muted">
                          {faDate(item.publishedAt)}
                          <span className="text-muted">•</span>
                          {toFa(item.readingMinutes)} دقیقه
                        </span>
                      </Link>
                    </li>
                  ))}
              </ul>
              <Link href="/blog" className="link-arrow mt-4 text-[0.8rem]">
                همه مقالات
                <ArrowLeftIcon className="h-4 w-4" />
              </Link>
              <div className="mt-6 border-t border-line pt-5">
                <p className="text-[0.78rem] leading-7 text-ink-soft">
                  برای دریافت راهنمای اختصاصی تجهیزات متناسب با مجموعه خود، فرم مشاوره را تکمیل کنید.
                </p>
                <Link href="/contact" className="btn btn-soft mt-3 w-full !py-2.5 !text-[0.8rem]">
                  دریافت مشاوره
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
    </>
  );
}
