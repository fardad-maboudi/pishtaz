import { BRANDS } from "@/data/catalog";

function BrandItems() {
  return (
    <div className="flex items-center gap-14 pe-14">
      {BRANDS.map((brand) => (
        <div
          key={brand.latin}
          className="group flex cursor-default items-center gap-3"
        >
          <span className="size-2 shrink-0 rounded-full bg-slate-300 transition-colors duration-300 group-hover:bg-accent-500" />
          <span className="whitespace-nowrap text-start leading-tight">
            <span className="block text-xl font-black uppercase tracking-wider text-slate-300 transition-colors duration-300 group-hover:text-ink-950">
              {brand.latin}
            </span>
            <span className="block text-[11px] font-bold text-slate-400 transition-colors duration-300 group-hover:text-accent-600">
              {brand.fa}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}

export default function BrandsMarquee() {
  return (
    <section className="border-b border-slate-200 bg-white py-12" aria-label="برندهای همکار">
      <p className="text-center text-xs font-bold text-slate-400">
        همکار رسمی و تأمین‌کننده برندهای معتبر جهانی
      </p>
      <div className="marquee relative mt-8 overflow-hidden [mask-image:linear-gradient(to_left,transparent,black_10%,black_90%,transparent)]">
        <div className="marquee-track flex w-max">
          <BrandItems />
          <div aria-hidden="true">
            <BrandItems />
          </div>
        </div>
      </div>
    </section>
  );
}
