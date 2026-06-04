import { notFound } from "next/navigation";
import type { Metadata } from "next";
import seoPages from "@/data/seo-pages.json";
import tools from "@/data/tools.json";
import type { Tool, SEOPage } from "@/types";
import { ToolCard } from "@/components/ToolCard";
import { generateFAQSchema, generateBreadcrumbSchema } from "@/components/SEO";
import Link from "next/link";

const VALID_SLUGS = [
  "best-ai-agent-tools", "best-ai-agent-tools-for-finance", "best-ai-agent-tools-for-sales",
  "best-ai-agent-tools-for-research", "best-ai-agent-tools-for-customer-support",
  "best-mcp-tools", "best-ai-agent-frameworks", "best-agent-search-tools", "best-agent-browser-tools",
];

export async function generateStaticParams() {
  return VALID_SLUGS.map((slug) => ({ seo: slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ seo: string }> }): Promise<Metadata> {
  const { seo } = await params;
  const page = (seoPages as SEOPage[]).find((p) => p.slug === seo);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `https://aiagenttoolfinder.com/${seo}` },
    openGraph: {
      title: page.title,
      description: page.description,
      url: `https://aiagenttoolfinder.com/${seo}`,
      type: "website",
    },
  };
}

export default async function SEOPage({ params }: { params: Promise<{ seo: string }> }) {
  const { seo } = await params;
  const page = (seoPages as SEOPage[]).find((p) => p.slug === seo);
  if (!page) notFound();

  const pageTools = (tools as Tool[]).filter((t) => page.tools.includes(t.id));
  const allTools = (tools as Tool[]).filter((t) => !page.tools.includes(t.id)).sort(() => Math.random() - 0.5).slice(0, 3);

  const faqSchema = generateFAQSchema(page.faqs);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://aiagenttoolfinder.com" },
    { name: page.h1, url: `https://aiagenttoolfinder.com/${seo}` },
  ]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([faqSchema, breadcrumbSchema]) }} />

      <nav className="text-sm text-slate-500 mb-4">
        <Link href="/" className="hover:text-brand-600">Home</Link> &rsaquo; <span className="text-slate-800">{page.h1}</span>
      </nav>

      <h1 className="text-3xl font-bold text-slate-900 mb-4">{page.h1}</h1>
      <p className="text-slate-600 mb-8 max-w-3xl">{page.intro}</p>

      <h2 className="text-xl font-bold mb-4">Top Picks</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
        {pageTools.map((t) => (<ToolCard key={t.id} tool={t} />))}
      </div>

      {allTools.length > 0 && (
        <>
          <h2 className="text-xl font-bold mb-4">Additional Tools</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {allTools.map((t) => (<ToolCard key={t.id} tool={t} />))}
          </div>
        </>
      )}

      {/* FAQ */}
      <section className="mt-12 pt-12 border-t">
        <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {page.faqs.map((faq, i) => (
            <details key={i} className="border rounded-xl p-4 group">
              <summary className="font-semibold text-sm cursor-pointer list-none flex items-start gap-2">
                <span className="text-brand-500 text-xs mt-0.5 shrink-0">▸</span> {faq.q}
              </summary>
              <p className="text-sm text-slate-600 mt-2 ml-5">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-12 bg-gradient-to-r from-brand-600 to-purple-600 rounded-2xl p-8 text-center text-white">
        <h2 className="text-xl font-bold">Need personalized recommendations?</h2>
        <p className="mt-1 text-white/80 text-sm">Answer 4 questions and get a custom AI agent tool stack.</p>
        <Link href="/ai-agent-tool-finder" className="mt-4 inline-block px-6 py-2.5 bg-white text-brand-700 rounded-xl font-semibold text-sm hover:bg-brand-50 transition-colors">
          Start Tool Finder →
        </Link>
      </section>
    </div>
  );
}
