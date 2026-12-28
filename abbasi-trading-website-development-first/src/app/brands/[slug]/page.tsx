import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BrandWord } from "@/components/BrandTile";
import {
  Breadcrumbs,
  ButtonLink,
  Container,
  CtaBand,
  ProductCard,
} from "@/components/ui";
import { getBrand, getBrandProducts } from "@/lib/data";
import { safeDecode, toFa } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const b = await getBrand(safeDecode(slug));
  if (!b) return { title: "برند پیدا نشد" };
  return {
    title: `محصولات ${b.nameFa} (${b.name})`,
    description: b.intro,
    alternates: { canonical: `/brands/${b.slug}` },
  };
}

export default async function BrandPage({ params }: Props) {
  const { slug } = await params;
  const b = await getBrand(safeDecode(slug));
  if (!b) notFound();
  const prods = await getBrandProducts(b.id);

  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-white to-bg">
        <Container className="py-10">
          <Breadcrumbs
            items={[
              { label: "خانه", href: "/" },
              { label: "برندها", href: "/brands" },
              { label: b.nameFa },
            ]}
          />
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1fr_320px]">
            <div>
              <h1 className="text-3xl font-black leading-[1.5] sm:text-4xl">
                {b.nameFa} <span dir="ltr" className="text-brand">({b.name})</span>
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-9 text-ink-soft">{b.intro}</p>
              <p className="mt-4 text-sm font-bold">حوزه: {b.focus}</p>
            </div>
            <div className="grid h-40 place-items-center rounded-3xl border border-line bg-white">
              <BrandWord slug={b.slug} name={b.name} size="text-4xl" />
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-16">
        {prods.length > 0 ? (
          <>
            <h2 className="mb-8 text-2xl font-black">{toFa(prods.length)} محصول از {b.nameFa}</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {prods.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-3xl border border-dashed border-line bg-white p-10 text-center sm:p-16">
            <h2 className="text-xl font-extrabold">محصولی از این برند هنوز در کاتالوگ ثبت نشده است</h2>
            <p className="mx-auto mt-3 max-w-lg leading-8 text-ink-soft">
              کاتالوگ آنلاین در حال تکمیل است. برای اطلاع از محصولات، موجودی و قیمت {b.nameFa} با
              کارشناسان فروش تماس بگیرید یا درخواست استعلام ثبت کنید.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <ButtonLink href={`/contact?subject=product&interest=${encodeURIComponent(b.name)}`}>
                استعلام محصولات {b.name}
              </ButtonLink>
              <ButtonLink href="/products" variant="secondary">
                مشاهده کاتالوگ
              </ButtonLink>
            </div>
          </div>
        )}
      </Container>
      <CtaBand />
    </>
  );
}
