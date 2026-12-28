import Link from "next/link";
import { ChevronDownIcon } from "@/components/Icons";

export type Crumb = { label: string; href?: string };

export default function Breadcrumbs({ items, home = true }: { items: Crumb[]; home?: boolean }) {
  const all: Crumb[] = home ? [{ label: "خانه", href: "/" }, ...items] : items;

  return (
    <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-1.5 text-[0.78rem]">
      {all.map((item, index) => (
        <span key={`${item.label}-${index}`} className="flex items-center gap-1.5">
          {index > 0 ? (
            <ChevronDownIcon className="h-3.5 w-3.5 -rotate-90 text-muted" aria-hidden="true" />
          ) : null}
          {item.href ? (
            <Link href={item.href} className="text-ink-soft transition-colors hover:text-brand">
              {item.label}
            </Link>
          ) : (
            <span className="font-bold text-ink">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
