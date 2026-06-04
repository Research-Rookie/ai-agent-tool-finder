import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: { default: "AI Agent Tool Finder — Best Tools for Building AI Agents", template: "%s | AI Agent Tool Finder" },
  description: "Browse, compare, and discover the best AI agent tools — frameworks, search APIs, MCP platforms, integrations, workflow automation, vector databases, and more.",
  metadataBase: new URL("https://aiagenttoolfinder.com"),
  alternates: { canonical: "https://aiagenttoolfinder.com" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "AI Agent Tool Finder",
    description: "Discover the best tools for building AI agents.",
    type: "website",
    url: "https://aiagenttoolfinder.com",
  },
  twitter: {
    card: "summary",
    title: "AI Agent Tool Finder",
    description: "Discover the best tools for building AI agents.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <header className="border-b bg-white sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
            <Link href="/" className="font-bold text-lg text-brand-600 flex items-center gap-2">
              <span className="text-xl">🔧</span> AI Agent Tool Finder
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <Link href="/ai-agent-tools" className="text-slate-600 hover:text-brand-600 font-medium">All Tools</Link>
              <Link href="/ai-agent-tool-finder" className="text-slate-600 hover:text-brand-600 font-medium">Tool Finder</Link>
              <Link href="/categories/frameworks" className="text-slate-600 hover:text-brand-600 font-medium">Categories</Link>
              <Link href="/comparisons/composio-vs-qveris" className="text-slate-600 hover:text-brand-600 font-medium">Comparisons</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t bg-slate-50 py-12 mt-16">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
            <div>
              <h4 className="font-semibold mb-3">Tools</h4>
              <ul className="space-y-2 text-slate-600">
                <li><Link href="/ai-agent-tools" className="hover:text-brand-600">All Tools</Link></li>
                <li><Link href="/best-mcp-tools" className="hover:text-brand-600">Best MCP Tools</Link></li>
                <li><Link href="/best-ai-agent-frameworks" className="hover:text-brand-600">Best Frameworks</Link></li>
                <li><Link href="/best-agent-search-tools" className="hover:text-brand-600">Best Search Tools</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Use Cases</h4>
              <ul className="space-y-2 text-slate-600">
                <li><Link href="/use-cases/finance" className="hover:text-brand-600">Finance Agents</Link></li>
                <li><Link href="/use-cases/sales" className="hover:text-brand-600">Sales Agents</Link></li>
                <li><Link href="/use-cases/research" className="hover:text-brand-600">Research Agents</Link></li>
                <li><Link href="/use-cases/customer-support" className="hover:text-brand-600">Support Agents</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Comparisons</h4>
              <ul className="space-y-2 text-slate-600">
                <li><Link href="/comparisons/composio-vs-qveris" className="hover:text-brand-600">Composio vs QVeris</Link></li>
                <li><Link href="/comparisons/mcp-vs-utcp" className="hover:text-brand-600">MCP vs UTCP</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Discover</h4>
              <ul className="space-y-2 text-slate-600">
                <li><Link href="/ai-agent-tool-finder" className="hover:text-brand-600">Tool Finder Wizard</Link></li>
                <li><Link href="/categories/frameworks" className="hover:text-brand-600">Categories</Link></li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 mt-8 pt-6 border-t text-center text-xs text-slate-400">
            © 2026 AI Agent Tool Finder. Tools and logos are property of their respective owners.
          </div>
        </footer>
      </body>
    </html>
  );
}
