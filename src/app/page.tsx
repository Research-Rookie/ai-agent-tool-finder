import type { Metadata } from "next";
import Link from "next/link";
import tools from "@/data/tools.json";
import catData from "@/data/categories.json";
const { categories, useCases } = catData;
import { ToolCard } from "@/components/ToolCard";
import type { Tool } from "@/types";

export const metadata: Metadata = {
  title: "AI Agent Tool Finder — Best Tools for Building AI Agents",
  description: "Browse, compare, and discover the best AI agent tools — frameworks, search APIs, MCP platforms, integrations, workflow automation, vector databases, and more.",
  alternates: { canonical: "https://aiagenttoolfinder.com" },
  openGraph: {
    title: "AI Agent Tool Finder — Best Tools for Building AI Agents",
    description: "Browse, compare, and discover the best AI agent tools.",
    url: "https://aiagenttoolfinder.com",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "AI Agent Tool Finder",
    description: "Browse, compare, and discover the best AI agent tools.",
  },
};

const homepageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "AI Agent Tool Finder",
      url: "https://aiagenttoolfinder.com",
      description: "Discover, compare, and select the best AI agent tools — frameworks, search APIs, MCP platforms, integrations, and infrastructure.",
    },
    {
      "@type": "WebSite",
      name: "AI Agent Tool Finder",
      url: "https://aiagenttoolfinder.com",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://aiagenttoolfinder.com" },
      ],
    },
  ],
};

export default function HomePage() {
  const allTools = tools as Tool[];
  const featured = allTools.filter((t) => ["qveris", "composio", "langchain", "tavily", "crewai", "firecrawl"].includes(t.id));
  const popular = allTools.sort(() => Math.random() - 0.5).slice(0, 6);

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageSchema) }} />
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-50 via-brand-50/30 to-slate-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <img src="/images/cat-mcp.png" alt="AI Agent Tools icon" width="64" height="64" className="mx-auto mb-6 rounded-xl" />
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Discover the Best <span className="text-brand-600">AI Agent Tools</span>
          </h1>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Browse 30+ tools across frameworks, search APIs, MCP platforms, integrations, workflows, and more.
            Find the right stack for your AI agent.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/ai-agent-tool-finder" className="px-6 py-3 bg-brand-600 text-white rounded-xl font-semibold text-sm hover:bg-brand-700 transition-colors shadow-lg shadow-brand-200">
              🧭 Find My Tools
            </Link>
            <Link href="/ai-agent-tools" className="px-6 py-3 bg-white text-slate-700 border rounded-xl font-semibold text-sm hover:bg-slate-50 transition-colors">
              Browse All Tools →
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Tools */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Featured Tools</h2>
            <p className="text-sm text-slate-500 mt-1">Popular platforms for AI agent infrastructure</p>
          </div>
          <Link href="/ai-agent-tools" className="text-sm text-brand-600 font-medium hover:underline">View all →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featured.map((t) => (<ToolCard key={t.id} tool={t} />))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-16 border-t">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.slice(0, 8).map((cat) => (
            <Link key={cat.slug} href={`/categories/${cat.slug}`} className="p-5 bg-white border rounded-xl hover:border-brand-300 hover:shadow-md transition-all group">
              <p className="font-semibold text-sm group-hover:text-brand-600">{cat.name}</p>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">{cat.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section className="max-w-7xl mx-auto px-4 py-16 border-t">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">Tools by Use Case</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {useCases.map((uc) => (
            <Link key={uc.slug} href={`/use-cases/${uc.slug}`} className="p-4 bg-white border rounded-xl hover:border-brand-300 hover:shadow-md transition-all text-center group">
              <p className="font-semibold text-sm group-hover:text-brand-600">{uc.name}</p>
              <p className="text-xs text-slate-500 mt-1">{uc.description.slice(0, 40)}...</p>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 py-16 border-t">
        <div className="bg-gradient-to-r from-brand-600 to-purple-600 rounded-2xl p-10 text-center text-white">
          <h2 className="text-2xl font-bold">Not sure which tools to pick?</h2>
          <p className="mt-2 text-white/80 max-w-md mx-auto">Answer 4 questions and get a personalized AI agent tool stack recommendation.</p>
          <Link href="/ai-agent-tool-finder" className="mt-6 inline-block px-6 py-3 bg-white text-brand-700 rounded-xl font-semibold text-sm hover:bg-brand-50 transition-colors">
            Start Tool Finder →
          </Link>
        </div>
      </section>
    </div>
  );
}
