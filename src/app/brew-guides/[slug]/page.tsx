import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BREW_GUIDES, getBrewGuideBySlug } from "@/data/brew-guides";
import { ArticleLayout } from "@/components/ArticleLayout";

interface BrewGuidePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BREW_GUIDES.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({
  params,
}: BrewGuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getBrewGuideBySlug(slug);
  if (!guide) {
    return { title: "Guide Not Found" };
  }
  return {
    title: guide.title,
    description: guide.excerpt,
  };
}

async function BrewGuideContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getBrewGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  return <ArticleLayout guide={guide} />;
}

export default function BrewGuideArticlePage({ params }: BrewGuidePageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-[480px] animate-pulse rounded-2xl bg-[#F3EBDD]" />
        </div>
      }
    >
      <BrewGuideContent params={params} />
    </Suspense>
  );
}
