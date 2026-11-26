"use client";

import Link from "next/link";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { CartItem } from "@/components/CartItem";
import { CartSummary } from "@/components/CartSummary";
import { ConceptDisclosure } from "@/components/ConceptDisclosure";

export function CartPageClient() {
  const { items, isHydrated, clearCart } = useCart();

  if (!isHydrated) {
    return (
      <div className="py-12">
        <div className="h-40 animate-pulse rounded-xl bg-[#F3EBDD]" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-[#292019]/12 bg-[#F3EBDD]/50 p-10 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#FAF8F3] text-[#76523B] border border-[#292019]/10">
          <ShoppingBag className="h-7 w-7" />
        </div>
        <h2 className="font-display text-2xl font-semibold text-[#292019]">
          Your cart is currently empty
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#76523B]">
          Browse our demonstration collection of blends, filter coffees, and
          decaf to test variants, grind preferences, and checkout flow.
        </p>
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-lg bg-[#292019] px-6 py-3 font-ui text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] transition-colors hover:bg-[#C96D43]"
          >
            <span>Explore the Shop</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/subscriptions"
            className="inline-flex items-center justify-center rounded-lg border border-[#292019]/20 bg-[#FAF8F3] px-6 py-3 font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] transition-colors hover:bg-[#F3EBDD]"
          >
            Subscription Demo
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <ConceptDisclosure />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="rounded-xl border border-[#292019]/12 bg-white/70 px-5 sm:px-7">
            {items.map((item) => (
              <CartItem key={item.key} item={item} />
            ))}
          </div>
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={clearCart}
              className="font-ui text-xs font-medium text-[#76523B] underline underline-offset-4 hover:text-[#292019]"
            >
              Clear all items
            </button>
          </div>
        </div>

        <div className="lg:col-span-4">
          <CartSummary />
        </div>
      </div>
    </div>
  );
}
