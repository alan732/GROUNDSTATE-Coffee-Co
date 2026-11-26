"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItemData, useCart } from "@/context/CartContext";
import {
  BagWeight,
  GRIND_OPTIONS,
  GrindOption,
  PRODUCTS,
} from "@/data/products";
import { formatAUD } from "@/lib/format";

interface CartItemProps {
  item: CartItemData;
  compact?: boolean;
  onNavigate?: () => void;
}

export function CartItem({
  item,
  compact = false,
  onNavigate,
}: CartItemProps) {
  const { updateQuantity, updateVariant, removeItem } = useCart();
  const product = PRODUCTS.find((p) => p.id === item.productId);
  const availableWeights = product?.variants.map((v) => v.weight) ?? [
    "250g",
    "1kg",
  ];

  return (
    <div className="flex gap-4 border-b border-[#292019]/10 py-4 last:border-b-0">
      <Link
        href={`/shop/${item.slug}`}
        onClick={onNavigate}
        className={`relative shrink-0 overflow-hidden rounded-lg bg-[#F3EBDD] border border-[#292019]/10 ${
          compact ? "h-20 w-20" : "h-24 w-24 sm:h-28 sm:w-28"
        }`}
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="112px"
          className="object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Link
              href={`/shop/${item.slug}`}
              onClick={onNavigate}
              className="font-display text-base font-semibold text-[#292019] hover:text-[#C96D43] transition-colors"
            >
              {item.name}
            </Link>
            <p className="font-mono-label text-[11px] uppercase text-[#76523B]">
              {formatAUD(item.price)} each
            </p>
          </div>
          <p className="font-ui text-sm font-semibold text-[#292019]">
            {formatAUD(item.price * item.quantity)}
          </p>
        </div>

        {/* Variant selectors */}
        <div className="flex flex-wrap items-center gap-2">
          <label className="sr-only" htmlFor={`weight-${item.key}`}>
            Bag size for {item.name}
          </label>
          <select
            id={`weight-${item.key}`}
            value={item.weight}
            onChange={(e) =>
              updateVariant(
                item.key,
                e.target.value as BagWeight,
                item.grind
              )
            }
            className="rounded-md border border-[#292019]/15 bg-[#FAF8F3] px-2 py-1 font-ui text-xs text-[#292019] focus:border-[#C96D43] focus:outline-none"
          >
            {availableWeights.map((w) => (
              <option key={w} value={w}>
                {w}
              </option>
            ))}
          </select>

          <label className="sr-only" htmlFor={`grind-${item.key}`}>
            Grind for {item.name}
          </label>
          <select
            id={`grind-${item.key}`}
            value={item.grind}
            onChange={(e) =>
              updateVariant(
                item.key,
                item.weight,
                e.target.value as GrindOption
              )
            }
            className="rounded-md border border-[#292019]/15 bg-[#FAF8F3] px-2 py-1 font-ui text-xs text-[#292019] focus:border-[#C96D43] focus:outline-none"
          >
            {GRIND_OPTIONS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        {/* Quantity & Remove */}
        <div className="flex items-center justify-between pt-1">
          <div className="inline-flex items-center rounded-md border border-[#292019]/20 bg-[#FAF8F3]">
            <button
              type="button"
              onClick={() => updateQuantity(item.key, item.quantity - 1)}
              aria-label={`Decrease quantity of ${item.name}`}
              className="flex h-8 w-8 items-center justify-center text-[#292019] hover:bg-[#F3EBDD] transition-colors"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span
              className="min-w-[2rem] text-center font-ui text-xs font-semibold text-[#292019]"
              aria-live="polite"
            >
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => updateQuantity(item.key, item.quantity + 1)}
              aria-label={`Increase quantity of ${item.name}`}
              className="flex h-8 w-8 items-center justify-center text-[#292019] hover:bg-[#F3EBDD] transition-colors"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => removeItem(item.key)}
            aria-label={`Remove ${item.name} from cart`}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-[#76523B] hover:bg-[#F3EBDD] hover:text-[#292019] transition-colors"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Remove</span>
          </button>
        </div>
      </div>
    </div>
  );
}
