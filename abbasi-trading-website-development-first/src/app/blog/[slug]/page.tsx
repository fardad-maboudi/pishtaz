import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import ShareButtons from "@/components/ShareButtons";
import { Breadcrumbs, ButtonLink, Container, CtaBand, Img } from "@/components/ui";
import { getArticle, getRelatedArticles } from "@/lib/data";
import { SITE } from "@/lib/site";
import { formatDate, safeDecode, toFa } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = await getArticle(safeDecode(slug));
  if (!a) return { title: "مقاله پیدا نشد" };
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: `/blog/${a.slug}` },
    openGraph: { type: "article", images: [a.image], title: a.title, publishedTime: a.publishedAt.toISOString() },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = await getArticle(safeDecode(slug));
  if (!a) notFound();
  const related = await getRelatedArticles(a.id, a.category, 3);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.excerpt,
    image: `${SITE.url}${a.image}`,
    datePublished: a.publishedAt.toISOString(),
    inLanguage: "fa-IR",
    author: { "@type": "Organization", name: SITE.name },
    publisher: { "@type": "Organization", name: SITE.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <article>
        <header className="border-b border-line bg-gradient-to-b from-white to-bg">
          <Container className="py-10">
            <Breadcrumbs
              items={[
                { label: "خانه", href: "/" },
                { label: "مقالات", href: "/blog" },
                { label: a.title },
              ]}
            />
            <div className="mx-auto mt-10 max-w-3xl text-center">
              <Link
                href={`/blog?category=${encodeURIComponent(a.category)}`}
                className="inline-flex rounded-full bg-brand-tint px-4 py-1.5 text-sm font-bold text-brand"
              >
                {a.category}
              </Link>
              <h1 className="mt-5 text-3xl font-black leading-[1.7] sm:text-[40px]">{a.title}</h1>
              <p className="mt-4 text-lg leading-9 text-ink-soft">{a.excerpt}</p>
              <p className="mt-5 flex items-center justify-center gap-4 text-sm text-ink-soft">
                <span>{formatDate(a.publishedAt)}</span>
                <span className="flex items-center gap-1.5">
                  <Clock className="size-4" /> {toFa(a.readingMinutes)} دقیقه مطالعه
                </span>
              </p>
            </div>
          </Container>
        </header>

        <Container className="-mt-2 max-w-5xl py-10">
          <Img src={a.image} alt={a.title} eager className="aspect-[16/8] w-full rounded-3xl object-cover shadow-[0_30px_60px_-40px_rgba(32,42,53,0.5)]" />
        </Container>

        <Container className="max-w-3xl pb-10">
          <div className="prose-fa">
            {a.content.map((b, i) => (
              <section key={i}>
                {b.h && <h2>{b.h}</h2>}
                {b.p?.map((t, j) => <p key={j}>{t}</p>)}
                {b.list && (
                  <ul>
                    {b.list.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <ShareButtons title={a.title} />
            <ButtonLink href="/contact?subject=consult" variant="secondary">
              مشاوره رایگان با کارشناسان
            </ButtonLink>
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <section className="border-t border-line bg-white py-16">
          <Container>
            <h2 className="mb-8 text-2xl font-black">مقالات مرتبط</h2>
            <div className="grid gap-8 md:grid-cols-3">
              {related.map((r) => (
                <Link key={r.id} href={`/blog/${r.slug}`} className="img-zoom group block">
                  <div className="overflow-hidden rounded-2xl">
                    <Img src={r.image} alt={r.title} className="aspect-[4/3] w-full object-cover" />
                  </div>
                  <p className="mt-4 text-xs font-bold text-brand">{r.category}</p>
                  <h3 className="mt-1 font-extrabold leading-8 transition group-hover:text-brand">{r.title}</h3>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}
      <CtaBand />
    </>
  );
}
