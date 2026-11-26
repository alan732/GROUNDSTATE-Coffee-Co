"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Plus, ArrowUpRight } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { formatAUD } from "@/lib/format";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const defaultVariant = product.variants[0];

  const handleQuickAdd = () => {
    addItem({
      productId: product.id,
      weight: defaultVariant.weight,
      grind: "Whole Bean",
      quantity: 1,
      openCartDrawer: true,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#292019]/12 bg-[#FAF8F3] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#292019]/30 hover:shadow-lg">
      {/* Image + Editorial SKU Label */}
      <Link
        href={`/shop/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-[#F3EBDD]"
      >
        <Image
          src={product.image}
          alt={`${product.name} — ${product.tastingNotesSummary}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
        {/* Subtle dark gradient scrim at top for legible SKU badge */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-3.5">
          <span className="rounded-md bg-[#292019]/90 px-2.5 py-1 font-mono-label text-[11px] font-medium uppercase text-[#FAF8F3]">
            {product.number}
          </span>
          <span className="rounded-md bg-[#FAF8F3]/95 px-2.5 py-1 font-mono-label text-[10px] uppercase text-[#292019]">
            {product.roastStyle} Roast
          </span>
        </div>
      </Link>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
        <div className="space-y-2">
          <div className="flex items-baseline justify-between gap-2">
            <Link href={`/shop/${product.slug}`} className="group/title">
              <h3 className="font-display text-xl font-semibold text-[#292019] transition-colors group-hover/title:text-[#C96D43]">
                {product.name}
              </h3>
            </Link>
            <span className="font-ui text-base font-semibold text-[#292019] shrink-0">
              {formatAUD(defaultVariant.price)}
            </span>
          </div>

          <p className="font-mono-label text-[11px] uppercase text-[#76523B]">
            {product.category} · {defaultVariant.weight} (Illustrative)
          </p>

          <p className="text-sm leading-relaxed text-[#292019]/80">
            <span className="font-medium text-[#76523B]">Tasting notes: </span>
            {product.tastingNotesSummary}
          </p>
        </div>

        <div className="flex items-center gap-2 pt-2 border-t border-[#292019]/10">
          <button
            type="button"
            onClick={handleQuickAdd}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3.5 py-2.5 font-ui text-xs font-semibold uppercase tracking-wider transition-colors ${
              justAdded
                ? "bg-[#C96D43] text-[#FAF8F3]"
                : "bg-[#292019] text-[#FAF8F3] hover:bg-[#76523B]"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add to Cart</span>
              </>
            )}
          </button>

          <Link
            href={`/shop/${product.slug}`}
            aria-label={`View details for ${product.name}`}
            className="flex h-9 items-center justify-center gap-1 rounded-lg border border-[#292019]/20 bg-[#F3EBDD]/60 px-3 font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] transition-colors hover:bg-[#F3EBDD]"
          >
            <span>Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
