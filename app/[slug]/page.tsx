import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchPublicPageBySlug } from "@/lib/data/cms-pages";
import { buildMetadata } from "@/lib/seo/metadata";
import { DynamicSections } from "@/components/cms/DynamicSections";

export const instant = false;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = await fetchPublicPageBySlug(decodeURIComponent(slug));
  if (!data) return {};
  return buildMetadata({
    title: data.page.seo_title || data.page.title,
    description: data.page.seo_description || data.page.title,
    slug: data.page.slug,
  });
}

export default async function DynamicCmsPage({ params }: Props) {
  const { slug } = await params;
  const data = await fetchPublicPageBySlug(decodeURIComponent(slug));
  if (!data) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <header className="mb-8 border-b border-slate-200/80 pb-6 dark:border-slate-800">
        <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-800 dark:text-emerald-400">الموقع الرسمي</span>
        <h1 className="mt-2 text-3xl font-black text-slate-950 sm:text-5xl dark:text-white">{data.page.title}</h1>
      </header>
      <DynamicSections sections={data.sections} pageSlug={data.page.slug} />
    </div>
  );
}
