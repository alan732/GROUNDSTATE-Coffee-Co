"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShoppingBag,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import {
  AUSTRALIAN_STATES,
  checkoutSchema,
  CheckoutFormValues,
} from "@/lib/schemas";
import { CheckoutSummary } from "@/components/CheckoutSummary";
import { ConceptDisclosure } from "@/components/ConceptDisclosure";
import { formatAUD } from "@/lib/format";

type Step = 1 | 2 | 3 | 4;

const STEPS = [
  { num: 1 as Step, label: "01 — CONTACT DETAILS" },
  { num: 2 as Step, label: "02 — DELIVERY DETAILS" },
  { num: 3 as Step, label: "03 — ORDER SUMMARY" },
  { num: 4 as Step, label: "04 — CONFIRMATION" },
];

export function CheckoutWizard() {
  const { items, total, clearCart, isHydrated } = useCart();
  const [step, setStep] = useState<Step>(1);
  const [confirmedRef, setConfirmedRef] = useState<string>("");
  const [confirmedSnapshot, setConfirmedSnapshot] = useState<{
    name: string;
    suburb: string;
    state: string;
    total: number;
  } | null>(null);

  const {
    register,
    trigger,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      address: "",
      suburb: "",
      state: "VIC",
      postcode: "",
    },
  });

  if (!isHydrated) {
    return <div className="h-64 animate-pulse rounded-2xl bg-[#F3EBDD]" />;
  }

  if (items.length === 0 && step !== 4) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-[#292019]/12 bg-[#F3EBDD]/50 p-10 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FAF8F3] text-[#76523B]">
          <ShoppingBag className="h-6 w-6" />
        </div>
        <h2 className="font-display text-2xl font-semibold text-[#292019]">
          No items in your cart
        </h2>
        <p className="text-sm text-[#76523B]">
          Add a coffee blend to your cart before previewing the checkout
          demonstration.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 rounded-lg bg-[#292019] px-6 py-3 font-ui text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] hover:bg-[#C96D43]"
        >
          <span>Browse Shop</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const goToStep2 = async () => {
    const valid = await trigger(["fullName", "email", "phone"]);
    if (valid) setStep(2);
  };

  const goToStep3 = async () => {
    const valid = await trigger(["address", "suburb", "state", "postcode"]);
    if (valid) setStep(3);
  };

  const handleConfirmDemo = (data: CheckoutFormValues) => {
    const refCode = `GS-DEMO-${data.postcode}-${items.length}01`;
    setConfirmedRef(refCode);
    setConfirmedSnapshot({
      name: data.fullName,
      suburb: data.suburb,
      state: data.state,
      total,
    });
    setStep(4);
  };

  const values = getValues();

  return (
    <div className="space-y-8">
      <ConceptDisclosure
        message="Concept checkout demonstration only. No payment gateway, no card fields, no real order submission, and no personal data is stored or transmitted."
      />

      {/* Stepper Indicator */}
      <nav aria-label="Checkout progress">
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {STEPS.map((s) => {
            const active = step === s.num;
            const completed = step > s.num;
            return (
              <li
                key={s.num}
                className={`rounded-lg border px-3 py-2.5 font-mono-label text-[11px] uppercase transition-colors ${
                  active
                    ? "border-[#292019] bg-[#292019] text-[#E9CA78]"
                    : completed
                    ? "border-[#C96D43]/40 bg-[#F3EBDD] text-[#292019]"
                    : "border-[#292019]/10 bg-white/60 text-[#76523B]"
                }`}
              >
                {s.label}
              </li>
            );
          })}
        </ol>
      </nav>

      {step === 4 && confirmedSnapshot ? (
        <div className="mx-auto max-w-2xl rounded-2xl border border-[#292019]/15 bg-[#F3EBDD]/70 p-8 sm:p-10 space-y-6">
          <div className="flex items-center gap-3 text-[#C96D43]">
            <CheckCircle2 className="h-7 w-7" />
            <span className="font-mono-label text-xs uppercase tracking-wider">
              Simulated Order Confirmation
            </span>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-3xl font-semibold text-[#292019]">
              Thanks for exploring the demo, {confirmedSnapshot.name}.
            </h2>
            <p className="font-mono-label text-xs uppercase text-[#76523B]">
              Demo Reference: {confirmedRef}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-[#292019]/85">
            This screen confirms your simulated checkout flow for{" "}
            {confirmedSnapshot.suburb}, {confirmedSnapshot.state} with an
            illustrative total of{" "}
            <strong>{formatAUD(confirmedSnapshot.total)}</strong>.{" "}
            <strong>
              GROUNDSTATE Coffee Co. is a fictional portfolio concept — no real
              order was placed, no email was sent, and no payment was collected.
            </strong>
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/shop"
              onClick={() => clearCart()}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#292019] px-6 py-3.5 font-ui text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] hover:bg-[#C96D43] transition-colors"
            >
              <span>Clear Cart &amp; Return to Shop</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-xl border border-[#292019]/20 bg-[#FAF8F3] px-6 py-3.5 font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] hover:bg-[#F3EBDD] transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit(handleConfirmDemo)}
            noValidate
            className="lg:col-span-7 rounded-2xl border border-[#292019]/12 bg-white p-6 sm:p-8 space-y-6"
          >
            {/* STEP 1: CONTACT DETAILS */}
            {step === 1 && (
              <div className="space-y-5">
                <h2 className="font-display text-2xl font-semibold text-[#292019]">
                  01 — Contact Details
                </h2>

                <div>
                  <label
                    htmlFor="fullName"
                    className="block font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    {...register("fullName")}
                    placeholder="e.g. Jordan Taylor"
                    className="w-full rounded-lg border border-[#292019]/20 bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#292019] focus:border-[#C96D43] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-[#C96D43]" role="alert">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    {...register("email")}
                    placeholder="jordan@example.com.au"
                    className="w-full rounded-lg border border-[#292019]/20 bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#292019] focus:border-[#C96D43] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#C96D43]" role="alert">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] mb-1.5"
                  >
                    Phone (Optional)
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    {...register("phone")}
                    placeholder="0400 000 000"
                    className="w-full rounded-lg border border-[#292019]/20 bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#292019] focus:border-[#C96D43] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-[#C96D43]" role="alert">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={goToStep2}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#292019] px-6 py-3.5 font-ui text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] hover:bg-[#C96D43] transition-colors"
                >
                  <span>Continue to Delivery Details</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* STEP 2: DELIVERY DETAILS */}
            {step === 2 && (
              <div className="space-y-5">
                <h2 className="font-display text-2xl font-semibold text-[#292019]">
                  02 — Delivery Details (Australia)
                </h2>

                <div>
                  <label
                    htmlFor="address"
                    className="block font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] mb-1.5"
                  >
                    Delivery Address *
                  </label>
                  <input
                    id="address"
                    type="text"
                    {...register("address")}
                    placeholder="e.g. 120 Gertrude Street"
                    className="w-full rounded-lg border border-[#292019]/20 bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#292019] focus:border-[#C96D43] focus:outline-none"
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs text-[#C96D43]" role="alert">
                      {errors.address.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-1">
                    <label
                      htmlFor="suburb"
                      className="block font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] mb-1.5"
                    >
                      Suburb *
                    </label>
                    <input
                      id="suburb"
                      type="text"
                      {...register("suburb")}
                      placeholder="Fitzroy"
                      className="w-full rounded-lg border border-[#292019]/20 bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#292019] focus:border-[#C96D43] focus:outline-none"
                    />
                    {errors.suburb && (
                      <p className="mt-1 text-xs text-[#C96D43]" role="alert">
                        {errors.suburb.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="state"
                      className="block font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] mb-1.5"
                    >
                      State *
                    </label>
                    <select
                      id="state"
                      {...register("state")}
                      className="w-full rounded-lg border border-[#292019]/20 bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#292019] focus:border-[#C96D43] focus:outline-none"
                    >
                      {AUSTRALIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    {errors.state && (
                      <p className="mt-1 text-xs text-[#C96D43]" role="alert">
                        {errors.state.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="postcode"
                      className="block font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] mb-1.5"
                    >
                      Postcode *
                    </label>
                    <input
                      id="postcode"
                      type="text"
                      inputMode="numeric"
                      maxLength={4}
                      {...register("postcode")}
                      placeholder="3065"
                      className="w-full rounded-lg border border-[#292019]/20 bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#292019] focus:border-[#C96D43] focus:outline-none"
                    />
                    {errors.postcode && (
                      <p className="mt-1 text-xs text-[#C96D43]" role="alert">
                        {errors.postcode.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#292019]/20 bg-[#FAF8F3] px-5 py-3.5 font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] hover:bg-[#F3EBDD]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={goToStep3}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#292019] px-6 py-3.5 font-ui text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] hover:bg-[#C96D43] transition-colors"
                  >
                    <span>Review Order Summary</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: ORDER SUMMARY & SIMULATED CONFIRMATION */}
            {step === 3 && (
              <div className="space-y-6">
                <h2 className="font-display text-2xl font-semibold text-[#292019]">
                  03 — Review &amp; Simulate Confirmation
                </h2>

                <div className="rounded-xl border border-[#292019]/10 bg-[#FAF8F3] p-5 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#76523B]">Contact</span>
                    <span className="font-medium text-[#292019]">
                      {values.fullName} ({values.email})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#76523B]">Delivery Address</span>
                    <span className="font-medium text-[#292019] text-right">
                      {values.address}, {values.suburb} {values.state}{" "}
                      {values.postcode}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#76523B]">Payment</span>
                    <span className="font-mono-label text-xs uppercase text-[#C96D43]">
                      No Payment Required (Demo)
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#292019]/20 bg-[#FAF8F3] px-5 py-3.5 font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] hover:bg-[#F3EBDD]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="submit"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#C96D43] px-6 py-3.5 font-ui text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] hover:bg-[#292019] transition-colors"
                  >
                    <span>Complete Simulated Checkout</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </form>

          <div className="lg:col-span-5">
            <CheckoutSummary />
          </div>
        </div>
      )}
    </div>
  );
}
