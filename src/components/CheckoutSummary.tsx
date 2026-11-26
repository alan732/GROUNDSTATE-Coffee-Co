"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { formatAUD } from "@/lib/format";

export function CheckoutSummary() {
  const { items, subtotal, deliveryFee, total } = useCart();

  return (
    <aside className="rounded-2xl border border-[#292019]/15 bg-[#F3EBDD]/65 p-6 space-y-5">
      <div className="flex items-center justify-between border-b border-[#292019]/10 pb-3">
        <h2 className="font-display text-xl font-semibold text-[#292019]">
          Order Summary
        </h2>
        <span className="font-mono-label text-[11px] uppercase text-[#76523B]">
          Illustrative
        </span>
      </div>

      <ul className="divide-y divide-[#292019]/10">
        {items.map((item) => (
          <li key={item.key} className="flex items-center gap-3.5 py-3">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-[#FAF8F3] border border-[#292019]/10">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-ui text-sm font-semibold text-[#292019] truncate">
                {item.name}
              </p>
              <p className="text-xs text-[#76523B]">
                {item.weight} · {item.grind} × {item.quantity}
              </p>
            </div>
            <span className="font-ui text-sm font-semibold text-[#292019]">
              {formatAUD(item.price * item.quantity)}
            </span>
          </li>
        ))}
      </ul>

      <div className="space-y-2.5 border-t border-[#292019]/10 pt-4 text-sm">
        <div className="flex justify-between text-[#76523B]">
          <span>Subtotal</span>
          <span className="font-ui font-medium text-[#292019]">
            {formatAUD(subtotal)}
          </span>
        </div>
        <div className="flex justify-between text-[#76523B]">
          <span>Illustrative Delivery Fee</span>
          <span className="font-ui font-medium text-[#292019]">
            {deliveryFee === 0 ? "Free" : formatAUD(deliveryFee)}
          </span>
        </div>
      </div>

      <div className="flex items-baseline justify-between border-t border-[#292019]/10 pt-4">
        <span className="font-ui text-xs font-semibold uppercase tracking-wider text-[#292019]">
          Illustrative Total
        </span>
        <span className="font-display text-2xl font-semibold text-[#292019]">
          {formatAUD(total)}
        </span>
      </div>
    </aside>
  );
}
