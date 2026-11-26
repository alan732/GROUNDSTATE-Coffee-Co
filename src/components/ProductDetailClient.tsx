"use client";

import { useState } from "react";
import { BagWeight, GrindOption, Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { formatAUD } from "@/lib/format";
import { ProductGallery } from "@/components/ProductGallery";
import { VariantSelector } from "@/components/VariantSelector";
import { GrindSelector } from "@/components/GrindSelector";
import { QuantitySelector } from "@/components/QuantitySelector";
import { AddToCartButton } from "@/components/AddToCartButton";
import { ConceptDisclosure } from "@/components/ConceptDisclosure";

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const { addItem } = useCart();
  const [selectedWeight, setSelectedWeight] = useState<BagWeight>(
    product.variants[0].weight
  );
  const [selectedGrind, setSelectedGrind] = useState<GrindOption>("Whole Bean");
  const [quantity, setQuantity] = useState(1);

  const activeVariant =
    product.variants.find((v) => v.weight === selectedWeight) ??
    product.variants[0];
  const lineTotal = activeVariant.price * quantity;

  const handleAdd = () => {
    addItem({
      productId: product.id,
      weight: selectedWeight,
      grind: selectedGrind,
      quantity,
      openCartDrawer: true,
    });
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
      {/* Left: Gallery */}
      <div className="lg:col-span-6">
        <ProductGallery
          images={product.galleryImages}
          productNumber={product.number}
          roastStyle={product.roastStyle}
        />
      </div>

      {/* Right: Product Info & Configurator */}
      <div className="lg:col-span-6 space-y-6">
        <div className="space-y-3 border-b border-[#292019]/10 pb-6">
          <div className="flex items-center gap-3">
            <span className="font-mono-label text-xs uppercase text-[#C96D43]">
              {product.number} / {product.category}
            </span>
            <span className="text-[#292019]/30">·</span>
            <span className="font-mono-label text-xs uppercase text-[#76523B]">
              {product.roastStyle} Roast
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#292019]">
            {product.name}
          </h1>

          <div className="flex items-baseline gap-3 pt-1">
            <span className="font-display text-2xl sm:text-3xl font-semibold text-[#292019]">
              {formatAUD(activeVariant.price)}
            </span>
            <span className="font-mono-label text-xs uppercase text-[#76523B]">
              {activeVariant.weight} · Illustrative Price
            </span>
          </div>

          <p className="pt-2 text-base leading-relaxed text-[#292019]/85">
            {product.description}
          </p>
        </div>

        {/* Tasting Notes */}
        <div className="space-y-2">
          <span className="block font-mono-label text-xs uppercase text-[#76523B]">
            Illustrative Tasting Notes
          </span>
          <div className="flex flex-wrap gap-2">
            {product.tastingNotes.map((note) => (
              <span
                key={note}
                className="rounded-full border border-[#292019]/15 bg-[#F3EBDD] px-3.5 py-1.5 font-ui text-xs font-medium text-[#292019]"
              >
                {note}
              </span>
            ))}
          </div>
        </div>

        {/* Variant & Grind & Quantity */}
        <div className="space-y-5 pt-2">
          <VariantSelector
            variants={product.variants}
            selectedWeight={selectedWeight}
            onSelect={setSelectedWeight}
          />

          <GrindSelector
            selectedGrind={selectedGrind}
            onSelect={setSelectedGrind}
          />

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <QuantitySelector quantity={quantity} onChange={setQuantity} />
            <AddToCartButton totalPrice={lineTotal} onAdd={handleAdd} />
          </div>
        </div>

        {/* Roast Profile & Brewing Recommendation */}
        <div className="space-y-4 rounded-2xl border border-[#292019]/12 bg-[#F3EBDD]/55 p-5">
          <div>
            <h2 className="font-mono-label text-xs uppercase text-[#76523B] mb-1">
              Roast Profile
            </h2>
            <p className="text-sm leading-relaxed text-[#292019]">
              {product.roastProfile}
            </p>
          </div>
          <div className="border-t border-[#292019]/10 pt-4">
            <h2 className="font-mono-label text-xs uppercase text-[#76523B] mb-1">
              Brewing Recommendation
            </h2>
            <p className="text-sm leading-relaxed text-[#292019]">
              {product.brewingRecommendation}
            </p>
          </div>
        </div>

        <ConceptDisclosure
          variant="subtle"
          message="Fictional product & illustrative pricing for portfolio demonstration."
        />
      </div>
    </div>
  );
}
