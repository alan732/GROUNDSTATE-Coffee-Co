"use client";

import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { formatAUD } from "@/lib/format";

interface AddToCartButtonProps {
  totalPrice: number;
  onAdd: () => void;
}

export function AddToCartButton({ totalPrice, onAdd }: AddToCartButtonProps) {
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    onAdd();
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`flex flex-1 items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 font-ui text-xs font-semibold uppercase tracking-wider transition-all active:scale-[0.98] ${
        added
          ? "bg-[#C96D43] text-[#FAF8F3]"
          : "bg-[#292019] text-[#FAF8F3] hover:bg-[#76523B]"
      }`}
    >
      {added ? (
        <>
          <Check className="h-4 w-4" aria-hidden="true" />
          <span>Added to Cart</span>
        </>
      ) : (
        <>
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          <span>Add to Cart — {formatAUD(totalPrice)}</span>
        </>
      )}
    </button>
  );
}
