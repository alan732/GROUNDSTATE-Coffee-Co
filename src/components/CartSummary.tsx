"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatAUD } from "@/lib/format";
import { ConceptDisclosure } from "@/components/ConceptDisclosure";

interface CartSummaryProps {
  onCheckoutClick?: () => void;
}

export function CartSummary({ onCheckoutClick }: CartSummaryProps) {
  const { subtotal, deliveryFee, total, totalItems } = useCart();

  return (
    <div className="rounded-xl border border-[#292019]/12 bg-[#F3EBDD]/60 p-6 space-y-5">
      <h2 className="font-display text-xl font-semibold text-[#292019]">
        Order Summary
      </h2>

      <div className="space-y-3 border-b border-[#292019]/10 pb-4 text-sm">
        <div className="flex items-center justify-between text-[#292019]/80">
          <span>Items ({totalItems})</span>
          <span className="font-ui font-medium text-[#292019]">
            {formatAUD(subtotal)}
          </span>
        </div>
        <div className="flex items-center justify-between text-[#292019]/80">
          <span>Illustrative Delivery</span>
          <span className="font-ui font-medium text-[#292019]">
            {deliveryFee === 0 ? "Free (over A$60)" : formatAUD(deliveryFee)}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="font-ui text-sm font-semibold uppercase tracking-wider text-[#292019]">
          Estimated Total
        </span>
        <span className="font-display text-2xl font-semibold text-[#292019]">
          {formatAUD(total)}
        </span>
      </div>

      <ConceptDisclosure
        variant="banner"
        message="Demonstration cart only. No real payments, charges, or deliveries occur."
      />

      <div className="space-y-3 pt-1">
        <Link
          href="/checkout"
          onClick={onCheckoutClick}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#292019] px-5 py-3.5 font-ui text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] transition-colors hover:bg-[#C96D43]"
        >
          <span>Proceed to Checkout</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/shop"
          className="flex w-full items-center justify-center rounded-lg border border-[#292019]/20 bg-[#FAF8F3] px-5 py-3 font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] transition-colors hover:bg-[#F3EBDD]"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
