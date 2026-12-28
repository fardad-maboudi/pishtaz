import Link from "next/link";

const STYLES: Record<string, string> = {
  "koch-chemie": "font-black tracking-tight",
  mafra: "font-black uppercase tracking-[0.2em]",
  sonax: "font-black uppercase tracking-[0.12em] italic",
  comet: "font-extrabold uppercase tracking-[0.18em]",
  annovi: "font-bold tracking-[0.08em]",
  palinal: "font-extrabold tracking-wide",
  aeg: "font-black uppercase tracking-[0.3em]",
  motogen: "font-bold uppercase tracking-[0.14em]",
};

export function BrandWord({ slug, name, size = "text-2xl" }: { slug: string; name: string; size?: string }) {
  return (
    <span
      dir="ltr"
      className={`${size} ${STYLES[slug] ?? "font-extrabold tracking-wide"} text-ink/80 transition group-hover:text-brand`}
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      {name}
    </span>
  );
}

export default function BrandTile({
  slug,
  name,
  nameFa,
  className = "",
}: {
  slug: string;
  name: string;
  nameFa: string;
  className?: string;
}) {
  return (
    <Link
      href={`/brands/${slug}`}
      className={`group flex flex-col items-center justify-center gap-1.5 px-4 py-9 text-center transition hover:bg-brand-tint/60 ${className}`}
      aria-label={`برند ${nameFa}`}
    >
      <BrandWord slug={slug} name={name} />
      <span className="text-xs text-ink-soft">{nameFa}</span>
    </Link>
  );
}
