import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductGrid } from "@/components/ProductGrid";
import { ConceptDisclosure } from "@/components/ConceptDisclosure";

export const metadata: Metadata = {
  title: "Shop Coffee",
  description:
    "Explore GROUNDSTATE Coffee Co. demonstration blends, single origin filter, and decaf. Fictional Australian specialty coffee portfolio concept.",
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-8">
      <header className="max-w-2xl space-y-3">
        <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#C96D43]">
          GROUNDSTATE CATALOGUE
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#292019]">
          FIND YOUR DAILY FAVOURITE.
        </h1>
        <p className="text-base leading-relaxed text-[#76523B]">
          Filter by brew style, roast profile, or tasting notes. Every coffee is
          available in 250g and 1kg demonstration bags.
        </p>
      </header>

      <ConceptDisclosure />

      <Suspense
        fallback={
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-80 animate-pulse rounded-2xl bg-[#F3EBDD]"
              />
            ))}
          </div>
        }
      >
        <ProductGrid />
      </Suspense>
    </div>
  );
}
