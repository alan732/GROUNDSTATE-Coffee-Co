"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, RotateCcw } from "lucide-react";
import { wholesaleSchema, WholesaleFormValues } from "@/lib/schemas";
import { ConceptDisclosure } from "@/components/ConceptDisclosure";

export function WholesaleForm() {
  const [submittedData, setSubmittedData] =
    useState<WholesaleFormValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<WholesaleFormValues>({
    resolver: zodResolver(wholesaleSchema),
    defaultValues: {
      businessName: "",
      contactPerson: "",
      email: "",
      businessType: "Café",
      estimatedVolume: "10–25kg / week",
      message: "",
    },
  });

  const onSubmit = (data: WholesaleFormValues) => {
    setSubmittedData(data);
  };

  if (submittedData) {
    return (
      <div className="rounded-2xl border border-[#292019]/15 bg-[#F3EBDD]/70 p-8 sm:p-10 space-y-5">
        <div className="flex items-center gap-3 text-[#C96D43]">
          <CheckCircle2 className="h-6 w-6" />
          <span className="font-mono-label text-xs uppercase tracking-wider">
            Simulated Enquiry Received
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#292019]">
          Thank you, {submittedData.contactPerson}.
        </h2>
        <p className="text-sm leading-relaxed text-[#292019]/85">
          Your demonstration wholesale enquiry for{" "}
          <strong>{submittedData.businessName}</strong> (
          {submittedData.businessType}, {submittedData.estimatedVolume}) has been
          validated in the browser. Because GROUNDSTATE Coffee Co. is a
          fictional portfolio concept, no email was transmitted and no data was
          stored.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmittedData(null);
            reset();
          }}
          className="inline-flex items-center gap-2 rounded-lg border border-[#292019]/20 bg-[#FAF8F3] px-5 py-2.5 font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] hover:bg-[#F3EBDD]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Demonstration Form</span>
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-[#292019]/12 bg-white p-6 sm:p-8 space-y-5 shadow-xs"
    >
      <ConceptDisclosure
        message="Demonstration wholesale form only. Submissions are simulated locally and not sent to any server."
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="businessName"
            className="block font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] mb-1.5"
          >
            Business Name *
          </label>
          <input
            id="businessName"
            type="text"
            {...register("businessName")}
            placeholder="e.g. Brunswick Street Espresso"
            className="w-full rounded-lg border border-[#292019]/20 bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#292019] focus:border-[#C96D43] focus:outline-none"
          />
          {errors.businessName && (
            <p className="mt-1 text-xs text-[#C96D43]" role="alert">
              {errors.businessName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contactPerson"
            className="block font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] mb-1.5"
          >
            Contact Person *
          </label>
          <input
            id="contactPerson"
            type="text"
            {...register("contactPerson")}
            placeholder="e.g. Samira Patel"
            className="w-full rounded-lg border border-[#292019]/20 bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#292019] focus:border-[#C96D43] focus:outline-none"
          />
          {errors.contactPerson && (
            <p className="mt-1 text-xs text-[#C96D43]" role="alert">
              {errors.contactPerson.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="wholesale-email"
            className="block font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] mb-1.5"
          >
            Email *
          </label>
          <input
            id="wholesale-email"
            type="email"
            {...register("email")}
            placeholder="hello@example.com.au"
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
            htmlFor="businessType"
            className="block font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] mb-1.5"
          >
            Business Type *
          </label>
          <select
            id="businessType"
            {...register("businessType")}
            className="w-full rounded-lg border border-[#292019]/20 bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#292019] focus:border-[#C96D43] focus:outline-none"
          >
            <option value="Café">Café</option>
            <option value="Restaurant">Restaurant</option>
            <option value="Boutique Hospitality">Boutique Hospitality</option>
            <option value="Office / Workplace">Office / Workplace</option>
            <option value="Other">Other</option>
          </select>
          {errors.businessType && (
            <p className="mt-1 text-xs text-[#C96D43]" role="alert">
              {errors.businessType.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="estimatedVolume"
          className="block font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] mb-1.5"
        >
          Estimated Coffee Requirements *
        </label>
        <select
          id="estimatedVolume"
          {...register("estimatedVolume")}
          className="w-full rounded-lg border border-[#292019]/20 bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#292019] focus:border-[#C96D43] focus:outline-none"
        >
          <option value="Under 10kg / week">Under 10kg / week</option>
          <option value="10–25kg / week">10–25kg / week</option>
          <option value="25–50kg / week">25–50kg / week</option>
          <option value="50kg+ / week">50kg+ / week</option>
        </select>
        {errors.estimatedVolume && (
          <p className="mt-1 text-xs text-[#C96D43]" role="alert">
            {errors.estimatedVolume.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="wholesale-message"
          className="block font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] mb-1.5"
        >
          Additional Message *
        </label>
        <textarea
          id="wholesale-message"
          rows={4}
          {...register("message")}
          placeholder="Tell us about your coffee program, equipment, or preferred blends..."
          className="w-full rounded-lg border border-[#292019]/20 bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#292019] focus:border-[#C96D43] focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-[#C96D43]" role="alert">
            {errors.message.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-[#292019] px-6 py-3.5 font-ui text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] transition-colors hover:bg-[#C96D43]"
      >
        Submit Demonstration Enquiry
      </button>
    </form>
  );
}
