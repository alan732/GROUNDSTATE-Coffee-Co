import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8 space-y-5">
      <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#C96D43]">
        404 — PAGE NOT FOUND
      </p>
      <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#292019]">
        That cup isn&apos;t on the menu.
      </h1>
      <p className="text-base text-[#76523B]">
        The page you&apos;re looking for may have moved or doesn&apos;t exist in
        this demonstration.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 rounded-lg bg-[#292019] px-6 py-3 font-ui text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] hover:bg-[#C96D43] transition-colors"
        >
          <span>Shop Coffee</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-lg border border-[#292019]/20 bg-white px-6 py-3 font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] hover:bg-[#F3EBDD] transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
