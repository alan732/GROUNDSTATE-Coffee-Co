"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

interface ProductGalleryProps {
  images: { src: string; alt: string }[];
  productNumber: string;
  roastStyle: string;
}

export function ProductGallery({
  images,
  productNumber,
  roastStyle,
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = images[activeIndex] ?? images[0];

  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#292019]/12 bg-[#F3EBDD]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.src}
            initial={{ opacity: 0.35 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full w-full"
          >
            <Image
              src={current.src}
              alt={current.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <span className="rounded-md bg-[#292019]/90 px-3 py-1 font-mono-label text-xs uppercase text-[#FAF8F3]">
            SKU {productNumber}
          </span>
          <span className="rounded-md bg-[#FAF8F3]/95 px-3 py-1 font-mono-label text-xs uppercase text-[#292019]">
            {roastStyle} Roast
          </span>
        </div>
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-3 gap-3" role="group" aria-label="Product image thumbnails">
          {images.map((img, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={img.src}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View image ${index + 1}: ${img.alt}`}
                aria-pressed={active}
                className={`relative aspect-[4/3] overflow-hidden rounded-xl border-2 transition-all ${
                  active
                    ? "border-[#C96D43] opacity-100"
                    : "border-transparent opacity-65 hover:opacity-100"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
