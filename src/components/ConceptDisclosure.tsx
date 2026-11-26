import { Info } from "lucide-react";

interface ConceptDisclosureProps {
  variant?: "banner" | "subtle" | "dark";
  message?: string;
  className?: string;
}

export function ConceptDisclosure({
  variant = "banner",
  message = "Fictional portfolio concept by Alan Dsouza. All products, prices, and interactions are demonstration content — no real orders or payments are processed.",
  className = "",
}: ConceptDisclosureProps) {
  if (variant === "dark") {
    return (
      <div
        role="note"
        aria-label="Concept disclosure"
        className={`flex items-start gap-3 rounded-lg border border-[#F3EBDD]/20 bg-[#292019] px-4 py-3 text-xs leading-relaxed text-[#F3EBDD]/85 ${className}`}
      >
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E9CA78]" aria-hidden="true" />
        <p>{message}</p>
      </div>
    );
  }

  if (variant === "subtle") {
    return (
      <p
        role="note"
        className={`flex items-center gap-2 font-mono-label text-[11px] uppercase text-[#76523B] ${className}`}
      >
        <Info className="h-3.5 w-3.5 shrink-0 text-[#C96D43]" aria-hidden="true" />
        <span>{message}</span>
      </p>
    );
  }

  return (
    <div
      role="note"
      aria-label="Concept disclosure"
      className={`flex items-start gap-3 rounded-lg border border-[#292019]/15 bg-[#F3EBDD] px-4 py-3 text-xs leading-relaxed text-[#292019]/85 ${className}`}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C96D43]" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}
