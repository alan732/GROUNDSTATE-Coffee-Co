import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrewGuide } from "@/data/brew-guides";

interface BrewGuideCardProps {
  guide: BrewGuide;
}

export function BrewGuideCard({ guide }: BrewGuideCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#292019]/12 bg-[#FAF8F3] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#292019]/30 hover:shadow-lg">
      <Link
        href={`/brew-guides/${guide.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-[#F3EBDD]"
      >
        <Image
          src={guide.coverImage}
          alt={guide.coverAlt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
        <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
          <span className="rounded-md bg-[#292019]/90 px-2.5 py-1 font-mono-label text-[11px] uppercase text-[#FAF8F3]">
            {guide.number}
          </span>
          <span className="rounded-md bg-[#FAF8F3]/95 px-2.5 py-1 font-mono-label text-[10px] uppercase text-[#292019]">
            {guide.category}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
        <div className="space-y-2">
          <p className="font-mono-label text-[11px] uppercase text-[#76523B]">
            {guide.readTime}
          </p>
          <Link href={`/brew-guides/${guide.slug}`}>
            <h3 className="font-display text-xl font-semibold text-[#292019] group-hover:text-[#C96D43] transition-colors">
              {guide.title}
            </h3>
          </Link>
          <p className="text-sm leading-relaxed text-[#292019]/80">
            {guide.excerpt}
          </p>
        </div>

        <Link
          href={`/brew-guides/${guide.slug}`}
          className="inline-flex items-center gap-1.5 font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] hover:text-[#C96D43] transition-colors pt-2"
        >
          <span>Read Guide</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
