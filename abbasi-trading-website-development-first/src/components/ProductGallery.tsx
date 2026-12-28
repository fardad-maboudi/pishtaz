"use client";

import { useState } from "react";
/* eslint-disable @next/next/no-img-element */

export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-bg-alt">
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={i === 0 ? name : `${name} - تصویر ${i + 1}`}
            className={`absolute inset-0 size-full object-cover transition-all duration-700 ${
              i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
            }`}
          />
        ))}
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex gap-3">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setActive(i)}
              aria-label={`نمایش تصویر ${i + 1}`}
              aria-pressed={i === active}
              className={`size-20 overflow-hidden rounded-xl border-2 transition ${
                i === active ? "border-brand" : "border-line opacity-70 hover:opacity-100"
              }`}
            >
              <img src={src} alt="" className="size-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
