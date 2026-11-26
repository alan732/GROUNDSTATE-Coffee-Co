import type { Metadata } from "next";
import { WholesaleForm } from "@/components/WholesaleForm";

export const metadata: Metadata = {
  title: "Wholesale",
  description:
    "Explore the GROUNDSTATE Coffee Co. wholesale enquiry demonstration for cafés, restaurants, boutique hospitality, and offices.",
};

const PARTNERS = [
  "Cafés",
  "Restaurants",
  "Boutique Hospitality",
  "Offices & Studios",
];

export default function WholesalePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#C96D43]">
            HOSPITALITY &amp; WORKPLACE DEMO
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight text-[#292019]">
            GOOD COFFEE FOR YOUR BUSINESS.
          </h1>
          <p className="text-base leading-relaxed text-[#76523B]">
            Explore the idea of bringing GROUNDSTATE coffee into your
            hospitality or workplace environment.
          </p>

          <div className="space-y-3 pt-2">
            <p className="font-mono-label text-xs uppercase text-[#292019]">
              Imagined For
            </p>
            <ul className="grid grid-cols-2 gap-2.5">
              {PARTNERS.map((partner) => (
                <li
                  key={partner}
                  className="rounded-xl border border-[#292019]/12 bg-[#F3EBDD]/60 px-4 py-3 font-ui text-xs font-semibold text-[#292019]"
                >
                  {partner}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <WholesaleForm />
        </div>
      </div>
    </div>
  );
}
