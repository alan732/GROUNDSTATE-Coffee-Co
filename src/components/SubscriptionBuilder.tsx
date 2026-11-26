"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Repeat, ArrowRight } from "lucide-react";
import {
  BagWeight,
  GRIND_OPTIONS,
  GrindOption,
  PRODUCTS,
} from "@/data/products";
import { formatAUD } from "@/lib/format";
import { QuantitySelector } from "@/components/QuantitySelector";
import { ConceptDisclosure } from "@/components/ConceptDisclosure";

type Frequency = "Every 2 weeks" | "Every 4 weeks" | "Every 6 weeks";

const FREQUENCIES: { value: Frequency; note: string }[] = [
  { value: "Every 2 weeks", note: "Ideal for daily espresso drinkers" },
  { value: "Every 4 weeks", note: "Balanced monthly rhythm" },
  { value: "Every 6 weeks", note: "Relaxed occasional brewing" },
];

export function SubscriptionBuilder() {
  const [selectedProductId, setSelectedProductId] = useState(PRODUCTS[0].id);
  const [selectedWeight, setSelectedWeight] = useState<BagWeight>("250g");
  const [selectedGrind, setSelectedGrind] = useState<GrindOption>("Whole Bean");
  const [frequency, setFrequency] = useState<Frequency>("Every 2 weeks");
  const [quantity, setQuantity] = useState(1);
  const [previewed, setPreviewed] = useState(false);

  const product =
    PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0];
  const variant =
    product.variants.find((v) => v.weight === selectedWeight) ??
    product.variants[0];

  const unitPrice = variant.price;
  const illustrativePerDelivery = unitPrice * quantity;

  return (
    <div className="space-y-8">
      <ConceptDisclosure
        message="Subscriptions are demonstration functionality only. No real recurring orders, billing, or subscriptions are created."
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: 5-Step Configurator */}
        <div className="lg:col-span-7 space-y-8">
          {/* 1. Coffee Product */}
          <section className="space-y-3">
            <h2 className="font-mono-label text-xs uppercase text-[#C96D43]">
              01 — Choose Your Coffee
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PRODUCTS.map((p) => {
                const active = p.id === selectedProductId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setSelectedProductId(p.id);
                      setPreviewed(false);
                    }}
                    aria-pressed={active}
                    className={`flex items-center gap-3.5 rounded-xl border p-3.5 text-left transition-all ${
                      active
                        ? "border-[#292019] bg-[#292019] text-[#FAF8F3]"
                        : "border-[#292019]/15 bg-white text-[#292019] hover:border-[#292019]/40"
                    }`}
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-[#F3EBDD]">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-base font-semibold truncate">
                        {p.name}
                      </p>
                      <p
                        className={`text-xs truncate ${
                          active ? "text-[#F3EBDD]/80" : "text-[#76523B]"
                        }`}
                      >
                        {p.tastingNotesSummary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Bag Size */}
          <section className="space-y-3">
            <h2 className="font-mono-label text-xs uppercase text-[#C96D43]">
              02 — Select Bag Size
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {product.variants.map((v) => {
                const active = v.weight === selectedWeight;
                return (
                  <button
                    key={v.weight}
                    type="button"
                    onClick={() => {
                      setSelectedWeight(v.weight);
                      setPreviewed(false);
                    }}
                    aria-pressed={active}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3.5 transition-all ${
                      active
                        ? "border-[#292019] bg-[#292019] text-[#FAF8F3]"
                        : "border-[#292019]/15 bg-white text-[#292019] hover:border-[#292019]/40"
                    }`}
                  >
                    <span className="font-ui text-sm font-semibold">
                      {v.weight}
                    </span>
                    <span
                      className={`font-mono-label text-xs ${
                        active ? "text-[#E9CA78]" : "text-[#76523B]"
                      }`}
                    >
                      {formatAUD(v.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 3. Grind Preference */}
          <section className="space-y-3">
            <h2 className="font-mono-label text-xs uppercase text-[#C96D43]">
              03 — Grind Preference
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {GRIND_OPTIONS.map((g) => {
                const active = g === selectedGrind;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => {
                      setSelectedGrind(g);
                      setPreviewed(false);
                    }}
                    aria-pressed={active}
                    className={`rounded-lg border px-3 py-2.5 font-ui text-xs font-semibold transition-all ${
                      active
                        ? "border-[#C96D43] bg-[#C96D43] text-[#FAF8F3]"
                        : "border-[#292019]/15 bg-white text-[#292019] hover:border-[#292019]/40"
                    }`}
                  >
                    {g}
                  </button>
                );
              })}
            </div>
          </section>

          {/* 4. Delivery Frequency */}
          <section className="space-y-3">
            <h2 className="font-mono-label text-xs uppercase text-[#C96D43]">
              04 — Delivery Frequency
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {FREQUENCIES.map((f) => {
                const active = f.value === frequency;
                return (
                  <button
                    key={f.value}
                    type="button"
                    onClick={() => {
                      setFrequency(f.value);
                      setPreviewed(false);
                    }}
                    aria-pressed={active}
                    className={`rounded-xl border p-4 text-left transition-all ${
                      active
                        ? "border-[#292019] bg-[#292019] text-[#FAF8F3]"
                        : "border-[#292019]/15 bg-white text-[#292019] hover:border-[#292019]/40"
                    }`}
                  >
                    <p className="font-ui text-sm font-semibold">{f.value}</p>
                    <p
                      className={`mt-1 text-xs ${
                        active ? "text-[#F3EBDD]/75" : "text-[#76523B]"
                      }`}
                    >
                      {f.note}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 5. Quantity */}
          <section className="space-y-3">
            <h2 className="font-mono-label text-xs uppercase text-[#C96D43]">
              05 — Quantity Per Delivery
            </h2>
            <QuantitySelector
              quantity={quantity}
              onChange={(q) => {
                setQuantity(q);
                setPreviewed(false);
              }}
              max={10}
            />
          </section>
        </div>

        {/* Right: Live Summary Card */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-[#292019]/15 bg-[#F3EBDD]/70 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <span className="font-mono-label text-xs uppercase text-[#C96D43]">
                Plan Summary (Demo)
              </span>
              <Repeat className="h-4 w-4 text-[#76523B]" aria-hidden="true" />
            </div>

            <div className="flex items-center gap-4 border-b border-[#292019]/10 pb-5">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#FAF8F3] border border-[#292019]/10">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#292019]">
                  {product.name}
                </h3>
                <p className="text-xs text-[#76523B]">
                  {selectedWeight} · {selectedGrind}
                </p>
              </div>
            </div>

            <dl className="space-y-3 text-sm border-b border-[#292019]/10 pb-5">
              <div className="flex justify-between">
                <dt className="text-[#76523B]">Frequency</dt>
                <dd className="font-ui font-medium text-[#292019]">
                  {frequency}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#76523B]">Quantity</dt>
                <dd className="font-ui font-medium text-[#292019]">
                  {quantity} {quantity === 1 ? "bag" : "bags"}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#76523B]">Unit Price (Illustrative)</dt>
                <dd className="font-ui font-medium text-[#292019]">
                  {formatAUD(unitPrice)}
                </dd>
              </div>
            </dl>

            <div className="flex items-baseline justify-between">
              <span className="font-ui text-xs font-semibold uppercase tracking-wider text-[#292019]">
                Illustrative Per Delivery
              </span>
              <span className="font-display text-3xl font-semibold text-[#292019]">
                {formatAUD(illustrativePerDelivery)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setPreviewed(true)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#292019] px-6 py-4 font-ui text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] transition-colors hover:bg-[#C96D43]"
            >
              <span>Preview Demonstration Plan</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            {previewed && (
              <div
                role="status"
                className="rounded-xl border border-[#C96D43]/35 bg-[#FAF8F3] p-4 space-y-2"
              >
                <div className="flex items-center gap-2 font-ui text-xs font-semibold uppercase text-[#C96D43]">
                  <Check className="h-4 w-4" />
                  <span>Demonstration Plan Previewed</span>
                </div>
                <p className="text-xs leading-relaxed text-[#292019]/85">
                  Configured {quantity}× {product.name} ({selectedWeight},{" "}
                  {selectedGrind}) {frequency.toLowerCase()} at an illustrative{" "}
                  {formatAUD(illustrativePerDelivery)} per delivery. No real
                  subscription has been activated.
                </p>
                <Link
                  href={`/shop/${product.slug}`}
                  className="inline-block font-ui text-xs font-semibold text-[#292019] underline underline-offset-4 hover:text-[#C96D43]"
                >
                  View one-off bag in Shop
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
