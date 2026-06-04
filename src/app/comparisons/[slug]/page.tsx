import { notFound } from "next/navigation";
import type { Metadata } from "next";
import tools from "@/data/tools.json";
import type { Tool } from "@/types";
import { ToolCard } from "@/components/ToolCard";
import { generateBreadcrumbSchema } from "@/components/SEO";
import Link from "next/link";

interface Props { params: Promise<{ slug: string }>; }

const COMPARISONS: Record<string, { title: string; toolA: string; toolB: string; features: { feature: string; toolA: string; toolB: string }[]; conclusion: string }> = {
  "composio-vs-qveris": {
    title: "Composio vs QVeris",
    toolA: "composio", toolB: "qveris",
    features: [
      { feature: "Primary Purpose", toolA: "Integration layer — managed OAuth and SaaS connectivity for AI agents", toolB: "Capability layer — provider abstraction and dynamic API routing for AI agents" },
      { feature: "Tool Access", toolA: "1,000+ toolkits / 20,000+ tools", toolB: "10,000+ capabilities across 15+ categories" },
      { feature: "OAuth Management", toolA: "Core feature — per-user token lifecycle, auto-refresh", toolB: "Not a primary feature — platform-level API key" },
      { feature: "Provider Abstraction", toolA: "Not a core concept — one integration per app", toolB: "Core feature — multiple providers per capability with failover" },
      { feature: "MCP Support", toolA: "MCP Gateway — single endpoint for 500+ integrations", toolB: "MCP Server + CLI (zero token overhead) + SDK + REST" },
      { feature: "Pricing", toolA: "Freemium: Free → $29/mo → $229/mo → Enterprise", toolB: "Pay-as-you-go: Free → $19 → $50+; credits never expire" },
      { feature: "Ideal Users", toolA: "Developers building multi-tenant SaaS products", toolB: "Developers building data-intensive agents needing broad API access" },
    ],
    conclusion: "Composio is an integration layer — best for agents needing per-user OAuth access to SaaS apps. QVeris is a capability layer — best for agents needing broad API access with provider failover. They are complementary and many teams use both.",
  },
  "pipedream-vs-composio": {
    title: "Pipedream vs Composio",
    toolA: "pipedream", toolB: "composio",
    features: [
      { feature: "Primary Purpose", toolA: "API orchestration and event-driven developer workflows", toolB: "Managed OAuth and SaaS tool integration for AI agents" },
      { feature: "MCP Support", toolA: "Limited", toolB: "MCP Gateway (500+ integrations)" },
      { feature: "Agent-Native", toolA: "Emerging — agent features newer than core iPaaS", toolB: "Core feature — agent-native from day one" },
      { feature: "Pricing", toolA: "Free tier with usage-based pricing", toolB: "Freemium: Free → $29/mo → $229/mo → Enterprise" },
      { feature: "Best For", toolA: "API workflow orchestration with code-level control", toolB: "Customer-facing agents with per-user SaaS connections" },
    ],
    conclusion: "Pipedream excels at API orchestration and event-driven workflows with deep code-level control. Composio excels at managed OAuth and SaaS connectivity for AI agents. Choose Pipedream for complex API chaining; choose Composio for multi-tenant SaaS agent connectivity.",
  },
};

export async function generateStaticParams() {
  return Object.keys(COMPARISONS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const comp = COMPARISONS[slug];
  if (!comp) return {};
  return {
    title: `${comp.title}: Comparison Guide`,
    description: `Compare ${comp.title} — features, pricing, MCP support, authentication, and ideal use cases.`,
    alternates: { canonical: `https://aiagenttoolfinder.com/comparisons/${slug}` },
    openGraph: {
      title: `${comp.title}: Comparison Guide`,
      description: `Compare ${comp.title} — features, pricing, MCP support, authentication, and ideal use cases.`,
      url: `https://aiagenttoolfinder.com/comparisons/${slug}`,
      type: "article",
    },
  };
}

export default async function ComparisonPage({ params }: Props) {
  const { slug } = await params;
  const comp = COMPARISONS[slug];
  if (!comp) notFound();

  const allTools = tools as Tool[];
  const toolA = allTools.find((t) => t.id === comp.toolA);
  const toolB = allTools.find((t) => t.id === comp.toolB);

  const schema = generateBreadcrumbSchema([
    { name: "Home", url: "https://aiagenttoolfinder.com" },
    { name: "Comparisons", url: "https://aiagenttoolfinder.com/comparisons/composio-vs-qveris" },
    { name: comp.title, url: `https://aiagenttoolfinder.com/comparisons/${slug}` },
  ]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav className="text-sm text-slate-500 mb-4"><Link href="/" className="hover:text-brand-600">Home</Link> &rsaquo; <span className="text-slate-800">{comp.title}</span></nav>
      <h1 className="text-3xl font-bold text-slate-900 mb-6">{comp.title}: Detailed Comparison</h1>

      <div className="overflow-x-auto mb-8">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50">
              <th className="text-left p-3 font-semibold border-b-2">Feature</th>
              <th className="text-left p-3 font-semibold border-b-2 text-brand-600">{toolA?.name || comp.toolA}</th>
              <th className="text-left p-3 font-semibold border-b-2 text-purple-600">{toolB?.name || comp.toolB}</th>
            </tr>
          </thead>
          <tbody>
            {comp.features.map((f) => (
              <tr key={f.feature} className="border-b even:bg-slate-50/50">
                <td className="p-3 font-medium">{f.feature}</td>
                <td className="p-3 text-slate-700">{f.toolA}</td>
                <td className="p-3 text-slate-700">{f.toolB}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-brand-50 border border-brand-200 rounded-xl p-5 mb-8">
        <h3 className="font-bold text-brand-800 mb-1">Key Takeaway</h3>
        <p className="text-sm text-brand-700">{comp.conclusion}</p>
      </div>

      {toolA && toolB && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ToolCard tool={toolA} />
          <ToolCard tool={toolB} />
        </div>
      )}

      <section className="mt-12 pt-12 border-t">
        <h2 className="text-xl font-bold mb-4">Related Articles</h2>
        <ul className="space-y-2 text-sm text-slate-600">
          <li><Link href="/best-ai-agent-tools" className="text-brand-600 hover:underline">Best AI Agent Tools in 2026 — Complete Guide</Link></li>
          <li><Link href="/ai-agent-tool-finder" className="text-brand-600 hover:underline">AI Agent Tool Finder — Get Personalized Recommendations</Link></li>
        </ul>
      </section>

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
