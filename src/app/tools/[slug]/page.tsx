import { notFound } from "next/navigation";
import type { Metadata } from "next";
import tools from "@/data/tools.json";
import type { Tool } from "@/types";
import { getToolBySlug, getRelatedTools } from "@/lib/recommendation-engine";
import { getPricingColor } from "@/lib/utils";
import { generateToolSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/components/SEO";
import { ToolCard } from "@/components/ToolCard";
import Link from "next/link";

interface Props { params: Promise<{ slug: string }>; }

export async function generateStaticParams() {
  return (tools as Tool[]).map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};
  return {
    title: `${tool.name} — ${tool.shortDescription.slice(0, 80)}`,
    description: tool.shortDescription,
    alternates: { canonical: `https://aiagenttoolfinder.com/tools/${tool.slug}` },
    openGraph: {
      title: tool.name,
      description: tool.shortDescription,
      url: `https://aiagenttoolfinder.com/tools/${tool.slug}`,
      type: "article",
    },
  };
}

export default async function ToolDetailPage({ params }: Props) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const related = getRelatedTools(tool.id);
  const toolSchema = generateToolSchema(tool);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://aiagenttoolfinder.com" },
    { name: "Tools", url: "https://aiagenttoolfinder.com/ai-agent-tools" },
    { name: tool.name, url: `https://aiagenttoolfinder.com/tools/${tool.slug}` },
  ]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([toolSchema, breadcrumbSchema]) }} />

      <nav className="text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-brand-600">Home</Link> &rsaquo;{" "}
        <Link href="/ai-agent-tools" className="hover:text-brand-600">Tools</Link> &rsaquo;{" "}
        <span className="text-slate-800">{tool.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-xl bg-brand-50 flex items-center justify-center text-2xl font-bold text-brand-600 shrink-0">
              {tool.name[0]}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">{tool.name}</h1>
              <p className="text-slate-600 mt-1">{tool.shortDescription}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getPricingColor(tool.pricing)}`}>{tool.pricing}</span>
                {tool.openSource && <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-medium">Open Source</span>}
                {tool.mcpSupport && <span className="text-xs px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 font-medium">MCP: {typeof tool.mcpSupport === "string" ? tool.mcpSupport : "Yes"}</span>}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">About</h2>
            <p className="text-slate-700 leading-relaxed">{tool.longDescription}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-50 rounded-xl p-4">
              <h3 className="font-semibold text-green-800 text-sm mb-2">Pros</h3>
              <ul className="space-y-1">{tool.pros.map((p) => (<li key={p} className="text-xs text-green-700 flex gap-1.5"><span>✓</span> {p}</li>))}</ul>
            </div>
            <div className="bg-red-50 rounded-xl p-4">
              <h3 className="font-semibold text-red-800 text-sm mb-2">Cons</h3>
              <ul className="space-y-1">{tool.cons.map((c) => (<li key={c} className="text-xs text-red-700 flex gap-1.5"><span>✗</span> {c}</li>))}</ul>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">Best For</h2>
            <ul className="space-y-1">{tool.bestFor.map((bf) => (<li key={bf} className="text-sm text-slate-700 flex gap-2"><span className="text-brand-500">•</span> {bf}</li>))}</ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">Use Cases</h2>
            <ul className="space-y-1">{tool.useCases.map((uc) => (<li key={uc} className="text-sm text-slate-700 flex gap-2"><span className="text-brand-500">•</span> {uc}</li>))}</ul>
          </div>

          {tool.alternatives.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold mb-2">Alternatives</h2>
              <div className="flex flex-wrap gap-2">
                {tool.alternatives.map((alt) => (
                  <Link key={alt} href={`/tools/${alt}`} className="text-sm px-3 py-1 bg-slate-100 rounded-lg hover:bg-brand-50 hover:text-brand-600 transition-colors">{alt}</Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="border rounded-xl p-5 space-y-3">
            <h3 className="font-semibold text-sm">Quick Facts</h3>
            <div className="space-y-2 text-sm">
              <div><span className="text-slate-500">Category:</span> <span className="font-medium capitalize">{tool.category.replace("-", " ")}</span></div>
              <div><span className="text-slate-500">Sub Category:</span> <span className="font-medium">{tool.subCategory}</span></div>
              <div><span className="text-slate-500">Pricing:</span> <span className="font-medium">{tool.pricingDetails}</span></div>
              <div><span className="text-slate-500">MCP Support:</span> <span className="font-medium">{String(tool.mcpSupport)}</span></div>
              <div><span className="text-slate-500">Open Source:</span> <span className="font-medium">{tool.openSource ? "Yes" : "No"}</span></div>
            </div>
            <a href={tool.website} target="_blank" rel="noopener noreferrer" className="block w-full text-center py-2.5 bg-brand-600 text-white rounded-xl text-sm font-semibold hover:bg-brand-700 transition-colors">
              Visit Website →
            </a>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-3">Tags</h3>
            <div className="flex flex-wrap gap-1.5">
              {tool.tags.map((tag) => (
                <Link key={tag} href={`/ai-agent-tools?search=${tag}`} className="text-[11px] px-2 py-1 rounded bg-slate-100 text-slate-600 hover:bg-brand-50 hover:text-brand-600 transition-colors">{tag}</Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16 pt-12 border-t">
          <h2 className="text-xl font-bold mb-6">Related Tools</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map((t) => (<ToolCard key={t.id} tool={t} />))}
          </div>
        </section>
      )}

      <section className="mt-12 bg-gradient-to-r from-brand-600 to-purple-600 rounded-2xl p-8 text-center text-white">
        <h2 className="text-xl font-bold">Need personalized tool recommendations?</h2>
        <p className="mt-1 text-white/80 text-sm">Answer 4 questions and get a custom AI agent tool stack.</p>
        <Link href="/ai-agent-tool-finder" className="mt-4 inline-block px-6 py-2.5 bg-white text-brand-700 rounded-xl font-semibold text-sm hover:bg-brand-50 transition-colors">
          Start Tool Finder →
        </Link>
      </section>
    </div>
  );
}
