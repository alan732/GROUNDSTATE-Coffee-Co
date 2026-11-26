"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { CartItem } from "@/components/CartItem";
import { formatAUD } from "@/lib/format";

export function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    deliveryFee,
    isDrawerOpen,
    closeDrawer,
  } = useCart();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isDrawerOpen) {
        closeDrawer();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-50 bg-[#292019]/50 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-[#FAF8F3] shadow-2xl border-l border-[#292019]/10"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart drawer"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#292019]/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-[#C96D43]" />
                <h2 className="font-ui text-sm font-semibold uppercase tracking-wider text-[#292019]">
                  Your Cart ({totalItems})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close shopping cart"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#292019] transition-colors hover:bg-[#F3EBDD]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-2">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F3EBDD] text-[#76523B]">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <p className="font-display text-xl font-semibold text-[#292019]">
                    Your cart is empty
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-[#76523B]">
                    Explore our demonstration blends and single origins to start
                    building your daily ritual.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeDrawer}
                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#292019] px-5 py-3 font-ui text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] transition-colors hover:bg-[#C96D43]"
                  >
                    <span>Shop Coffee</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-[#292019]/10">
                  {items.map((item) => (
                    <CartItem
                      key={item.key}
                      item={item}
                      compact
                      onNavigate={closeDrawer}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#292019]/10 bg-[#F3EBDD]/70 px-5 py-5 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-[#76523B]">
                    <span>Illustrative Delivery</span>
                    <span>
                      {deliveryFee === 0 ? "Free" : formatAUD(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-ui text-xs font-semibold uppercase tracking-wider text-[#292019]">
                      Subtotal
                    </span>
                    <span className="font-display text-xl font-semibold text-[#292019]">
                      {formatAUD(subtotal)}
                    </span>
                  </div>
                </div>

                <p className="font-mono-label text-[10px] uppercase text-[#76523B]">
                  Demonstration cart — no real payments processed.
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/cart"
                    onClick={closeDrawer}
                    className="flex items-center justify-center rounded-lg border border-[#292019]/20 bg-[#FAF8F3] px-4 py-3 font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] transition-colors hover:bg-[#F3EBDD]"
                  >
                    View Cart
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={closeDrawer}
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-[#292019] px-4 py-3 font-ui text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] transition-colors hover:bg-[#C96D43]"
                  >
                    <span>Checkout</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
