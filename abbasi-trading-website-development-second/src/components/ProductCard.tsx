import Link from "next/link";
import ProductVisual from "@/components/ProductVisual";
import { ArrowLeftIcon } from "@/components/Icons";
import type { Brand, Category, Product } from "@/db/schema";

export default function ProductCard({
  product,
  category,
  brand,
  priority = false,
}: {
  product: Product;
  category?: Category;
  brand?: Brand;
  priority?: boolean;
}) {
  return (
    <article className="group card flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-sky hover:shadow-lift">
      <Link
        href={`/products/${product.slug}`}
        className="media media-hover block aspect-[4/3] shrink-0"
        aria-label={product.name}
      >
        <ProductVisual
          categorySlug={product.categorySlug}
          brandName={brand?.name}
          label={product.groups[0]}
          className="h-full w-full"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-[0.68rem] font-bold text-brand-700">
            {category?.title ?? ""}
          </span>
          {brand ? (
            <span className="brand-mark text-[0.62rem] text-muted">{brand.nameFa}</span>
          ) : null}
        </div>

        <h3 className="text-[0.98rem] leading-7 font-extrabold text-ink">
          <Link href={`/products/${product.slug}`} className="transition-colors hover:text-brand">
            {product.name}
          </Link>
        </h3>

        <p className="line-clamp-2 text-[0.82rem] leading-6 text-ink-soft">
          {product.shortDescription}
        </p>

        <div className="mt-auto flex items-center gap-2 pt-2 sm:gap-2.5">
          <Link
            href={`/products/${product.slug}`}
            className="btn btn-primary flex-1 !px-3 !py-2.5 !text-[0.8rem]"
          >
            مشاهده محصول
          </Link>
          <Link
            href={`/products/${product.slug}#inquiry`}
            className="btn btn-ghost !px-3 !py-2.5 !text-[0.8rem]"
            aria-label={`استعلام قیمت ${product.name}`}
          >
            استعلام قیمت
          </Link>
        </div>

        <span className="flex items-center gap-1 text-[0.72rem] text-muted">
          <ArrowLeftIcon className="h-3.5 w-3.5" />
          {product.specs.length ? "مشخصات فنی در صفحه محصول" : "جزئیات در صفحه محصول"}
        </span>
      </div>
    </article>
  );
}
