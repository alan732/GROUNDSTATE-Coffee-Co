"use client";

import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  quantity: number;
  onChange: (quantity: number) => void;
  min?: number;
  max?: number;
}

export function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 20,
}: QuantitySelectorProps) {
  return (
    <div className="inline-flex items-center rounded-xl border border-[#292019]/20 bg-white">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, quantity - 1))}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
        className="flex h-12 w-11 items-center justify-center rounded-l-xl text-[#292019] transition-colors hover:bg-[#F3EBDD] disabled:opacity-40"
      >
        <Minus className="h-4 w-4" />
      </button>
      <span
        className="min-w-[2.5rem] text-center font-ui text-sm font-semibold text-[#292019]"
        aria-live="polite"
      >
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, quantity + 1))}
        disabled={quantity >= max}
        aria-label="Increase quantity"
        className="flex h-12 w-11 items-center justify-center rounded-r-xl text-[#292019] transition-colors hover:bg-[#F3EBDD] disabled:opacity-40"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
