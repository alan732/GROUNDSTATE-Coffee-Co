"use client";

import { BagWeight, ProductVariant } from "@/data/products";
import { formatAUD } from "@/lib/format";

interface VariantSelectorProps {
  variants: ProductVariant[];
  selectedWeight: BagWeight;
  onSelect: (weight: BagWeight) => void;
}

export function VariantSelector({
  variants,
  selectedWeight,
  onSelect,
}: VariantSelectorProps) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="font-mono-label text-xs uppercase text-[#76523B]">
          Bag Size
        </span>
        <span className="text-xs text-[#76523B]">Illustrative AUD pricing</span>
      </div>
      <div
        className="grid grid-cols-2 gap-3"
        role="radiogroup"
        aria-label="Select bag size"
      >
        {variants.map((variant) => {
          const active = variant.weight === selectedWeight;
          return (
            <button
              key={variant.weight}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onSelect(variant.weight)}
              className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${
                active
                  ? "border-[#292019] bg-[#292019] text-[#FAF8F3]"
                  : "border-[#292019]/20 bg-white text-[#292019] hover:border-[#292019]/50"
              }`}
            >
              <span className="font-ui text-sm font-semibold">
                {variant.weight}
              </span>
              <span
                className={`font-mono-label text-xs ${
                  active ? "text-[#E9CA78]" : "text-[#76523B]"
                }`}
              >
                {formatAUD(variant.price)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
