import Link from "next/link";
import { ArrowLeft, ChevronLeft, Phone } from "lucide-react";
import type { ReactNode } from "react";
import type { ProductRow } from "@/lib/data";
import { SITE } from "@/lib/site";
import { toFa } from "@/lib/utils";

/* eslint-disable @next/next/no-img-element */

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="mb-3 inline-flex items-center gap-2.5 text-[12.5px] font-bold tracking-wide text-brand sm:mb-4 sm:gap-3 sm:text-[13px]">
      <span className="h-px w-6 bg-brand sm:w-8" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "start",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "start" | "center";
  className?: string;
}) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-[24px] font-black leading-[1.45] text-ink [text-wrap:balance] sm:text-4xl sm:leading-[1.5] lg:text-[42px] lg:leading-[1.45]">
        {title}
      </h2>
      {text && <p className="mt-3.5 text-[14.5px] leading-8 text-ink-soft sm:mt-5 sm:text-lg sm:leading-9">{text}</p>}
    </div>
  );
}

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto max-w-[1320px] px-4 sm:px-6 ${className}`}>{children}</div>
  );
}

export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      ...(it.href ? { item: `${SITE.url}${it.href}` } : {}),
    })),
  };
  return (
    <nav aria-label="مسیر صفحه" className="text-[13px] text-ink-soft">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {it.href ? (
              <Link href={it.href} className="transition hover:text-brand">
                {it.label}
              </Link>
            ) : (
              <span className="font-medium text-ink" aria-current="page">
                {it.label}
              </span>
            )}
            {i < items.length - 1 && <ChevronLeft className="size-3.5 text-accent" />}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  crumbs,
  image,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  crumbs: { label: string; href?: string }[];
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-white to-bg">
      <div className="blueprint pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
      <Container className="relative py-10 lg:py-14">
        <Breadcrumbs items={crumbs} />
        <div className={`mt-8 grid items-center gap-10 ${image ? "lg:grid-cols-[1.1fr_0.9fr]" : ""}`}>
          <div className="max-w-3xl">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h1 className="text-3xl font-black leading-[1.5] text-ink sm:text-4xl lg:text-[46px] lg:leading-[1.45]">
              {title}
            </h1>
            {text && <p className="mt-5 text-base leading-9 text-ink-soft sm:text-lg">{text}</p>}
            {children && <div className="mt-8">{children}</div>}
          </div>
          {image && (
            <div className="relative">
              <div className="absolute -inset-3 rounded-[28px] bg-brand-tint" />
              <img
                src={image}
                alt=""
                className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-[0_30px_60px_-30px_rgba(32,42,53,0.4)]"
              />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  external?: boolean;
}) {
  const base =
    "group inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-[15px] font-bold transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]";
  const styles = {
    primary:
      "bg-brand text-white shadow-[0_12px_26px_-12px_rgba(40,104,215,0.9)] hover:bg-brand-dark [@media(hover:hover)]:hover:-translate-y-0.5",
    secondary:
      "border border-line bg-white text-ink hover:border-brand hover:text-brand [@media(hover:hover)]:hover:-translate-y-0.5",
    ghost: "text-brand transition-[color,opacity] duration-200 hover:opacity-80",
  }[variant];
  const cls = `${base} ${styles} ${className}`;
  if (external || href.startsWith("tel:"))
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function ProductCard({ p }: { p: ProductRow }) {
  const second = p.images[1];
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-[transform,border-color,box-shadow] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.99] [@media(hover:hover)]:hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_24px_40px_-24px_rgba(40,104,215,0.35)]">
      <Link
        href={`/products/${p.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-bg-alt"
        tabIndex={-1}
        aria-hidden="true"
      >
        <img
          src={p.images[0]}
          alt=""
          loading="lazy"
          className={`absolute inset-0 size-full object-cover transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            second ? "[@media(hover:hover)]:group-hover:opacity-0" : "[@media(hover:hover)]:group-hover:scale-105"
          }`}
        />
        {second && (
          <img
            src={second}
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full scale-[1.03] object-cover opacity-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:scale-100 [@media(hover:hover)]:group-hover:opacity-100"
          />
        )}
        <span className="absolute start-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-brand shadow-sm">
          {p.categoryTitle}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-1.5 flex items-center gap-2 text-xs text-ink-soft">
          <span className="font-bold text-ink-soft">
            {p.brandName ? `برند: ${p.brandName}` : p.groupTitle}
          </span>
        </div>
        <h3 className="mb-1.5 line-clamp-2 min-h-[3.2rem] text-[15.5px] font-extrabold leading-[1.7] text-ink sm:text-[16px] sm:leading-[1.75]">
          <Link href={`/products/${p.slug}`} className="transition-colors duration-200 hover:text-brand">
            {p.name}
          </Link>
        </h3>
        <p className="mb-3 line-clamp-2 text-[13px] leading-7 text-ink-soft sm:mb-4 sm:text-[13.5px]">{p.summary}</p>
        <div className="mt-auto">
          <p className="mb-2.5 text-sm font-bold text-ink sm:mb-3">
            {p.price ? `${toFa(p.price.toLocaleString("en-US"))} تومان` : "استعلام قیمت"}
          </p>
          <div className="flex gap-2">
            <Link
              href={`/products/${p.slug}`}
              className="inline-flex h-10 flex-1 items-center justify-center rounded-lg bg-brand text-[13px] font-bold text-white transition-[transform,background-color] duration-150 ease-out hover:bg-brand-dark active:scale-[0.97]"
            >
              مشاهده محصول
            </Link>
            <Link
              href={`/products/${p.slug}#inquiry`}
              className="inline-flex h-10 flex-1 items-center justify-center rounded-lg border border-line text-[13px] font-bold text-ink transition-[transform,border-color,color] duration-150 ease-out hover:border-brand hover:text-brand active:scale-[0.97]"
            >
              استعلام قیمت
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export function CtaBand({
  title = "برای تجهیز حرفه‌ای کسب‌وکارتان آماده‌اید؟",
  text = "برای انتخاب بهترین تجهیزات، دریافت مشاوره تخصصی و اطلاع از قیمت محصولات با کارشناسان بازرگانی پیشتاز در ارتباط باشید.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="mt-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-brand/15 bg-gradient-to-l from-brand-tint via-white to-brand-tint p-8 sm:p-12">
          <div className="blueprint pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-black leading-[1.6] sm:text-3xl">{title}</h2>
              <p className="mt-3 leading-8 text-ink-soft">{text}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={`tel:${SITE.phone}`}>
                <Phone className="size-4" />
                تماس با کارشناسان فروش
              </ButtonLink>
              <ButtonLink href="/contact?subject=consult" variant="secondary">
                درخواست مشاوره
                <ArrowLeft className="size-4 transition group-hover:-translate-x-1" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Img({
  src,
  alt,
  className = "",
  eager,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={className}
    />
  );
}
