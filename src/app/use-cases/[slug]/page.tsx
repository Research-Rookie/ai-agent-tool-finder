import { notFound } from "next/navigation";
import type { Metadata } from "next";
import catData from "@/data/categories.json";
const { useCases } = catData;
import tools from "@/data/tools.json";
import type { Tool } from "@/types";
import { ToolCard } from "@/components/ToolCard";
import { generateBreadcrumbSchema } from "@/components/SEO";
import Link from "next/link";

interface Props { params: Promise<{ slug: string }>; }

export async function generateStaticParams() {
  return useCases.map((uc) => ({ slug: uc.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const uc = useCases.find((u) => u.slug === slug);
  if (!uc) return {};
  return {
    title: `AI Agent Tools for ${uc.name}`,
    description: uc.description,
    alternates: { canonical: `https://aiagenttoolfinder.com/use-cases/${slug}` },
    openGraph: {
      title: `AI Agent Tools for ${uc.name}`,
      description: uc.description,
      url: `https://aiagenttoolfinder.com/use-cases/${slug}`,
      type: "website",
    },
  };
}

export default async function UseCasePage({ params }: Props) {
  const { slug } = await params;
  const uc = useCases.find((u) => u.slug === slug);
  if (!uc) notFound();

  const useCaseTools = (tools as Tool[]).filter((t) => uc.recommendedTools.includes(t.id));
  const otherTools = (tools as Tool[]).filter((t) => !uc.recommendedTools.includes(t.id)).sort(() => Math.random() - 0.5).slice(0, 3);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://aiagenttoolfinder.com" },
    { name: `${uc.name} Agents`, url: `https://aiagenttoolfinder.com/use-cases/${slug}` },
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <nav className="text-sm text-slate-500 mb-4"><Link href="/" className="hover:text-brand-600">Home</Link> &rsaquo; <span className="text-slate-800">{uc.name} Agents</span></nav>
      <h1 className="text-3xl font-bold text-slate-900">AI Agent Tools for {uc.name}</h1>
      <p className="text-slate-600 mt-2 mb-8">{uc.description}</p>
      <h2 className="text-xl font-bold mb-4">Recommended Tools</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
        {useCaseTools.map((t) => (<ToolCard key={t.id} tool={t} />))}
      </div>
      {otherTools.length > 0 && (
        <>
          <h2 className="text-xl font-bold mb-4">More Tools to Explore</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherTools.map((t) => (<ToolCard key={t.id} tool={t} />))}
          </div>
        </>
      )}
      <div className="mt-12 text-center">
        <Link href="/ai-agent-tool-finder" className="inline-block px-6 py-3 bg-brand-600 text-white rounded-xl font-semibold text-sm hover:bg-brand-700 transition-colors">
          Find More Tools →
        </Link>
      </div>
    </div>
  );
}
