import type { Metadata } from "next";
import { CartPageClient } from "@/components/CartPageClient";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description:
    "Review your selected demonstration items, adjust bag sizes or grind preferences, and proceed to the simulated checkout.",
};

export default function CartPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-8">
      <header className="space-y-2">
        <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#C96D43]">
          YOUR SELECTION
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#292019]">
          Shopping Cart
        </h1>
      </header>

      <CartPageClient />
    </div>
  );
}
