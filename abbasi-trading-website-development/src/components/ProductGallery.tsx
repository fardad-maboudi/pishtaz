"use client";

import Image from "next/image";
import { useState } from "react";
import ProductVisual from "@/components/ProductVisual";

export type GalleryItem =
  | { type: "visual"; categorySlug: string; brandName?: string | null; alt: string }
  | { type: "image"; src: string; alt: string };

export default function ProductGallery({
  items,
  brandName,
}: {
  items: GalleryItem[];
  brandName?: string | null;
}) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div className="flex flex-col gap-3">
      <div className="media relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line bg-card">
        {current?.type === "image" ? (
          <Image src={current.src} alt={current.alt} fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
        ) : (
          <ProductVisual
            categorySlug={current?.type === "visual" ? current.categorySlug : "workshop-equipment"}
            brandName={brandName}
            label={current?.alt}
            className="h-full w-full"
          />
        )}
      </div>

      <div className="flex gap-3 overflow-x-auto scroll-hide">
        {items.map((item, index) => (
          <button
            key={item.type === "image" ? item.src : `visual-${index}`}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`نمایش تصویر ${index + 1}`}
            aria-current={index === active}
            className={`relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border transition-colors sm:h-24 sm:w-32 ${
              index === active ? "border-brand" : "border-line hover:border-sky"
            }`}
          >
            {item.type === "image" ? (
              <Image src={item.src} alt={item.alt} fill sizes="120px" className="object-cover" />
            ) : (
              <ProductVisual categorySlug={item.categorySlug} className="h-full w-full" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
