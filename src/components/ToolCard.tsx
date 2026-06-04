import Link from "next/link";
import type { Tool } from "@/types";
import { getPricingColor } from "@/lib/utils";

const CATEGORY_ICONS: Record<string, string> = {
  frameworks: "/images/cat-frameworks.png",
  search: "/images/cat-search.png",
  mcp: "/images/cat-mcp.png",
  integrations: "/images/cat-integrations.png",
  "workflow-automation": "/images/cat-workflows.png",
  "vector-databases": "/images/cat-vector-db.png",
  "browser-automation": "/images/cat-browser.png",
  "code-execution": "/images/cat-code.png",
  data: "/images/cat-data.png",
  observability: "/images/cat-observability.png",
  auth: "/images/cat-auth.png",
  infrastructure: "/images/cat-infrastructure.png",
};

export function ToolCard({ tool }: { tool: Tool }) {
  const iconSrc = CATEGORY_ICONS[tool.category] || "/images/tool-default.png";
  return (
    <Link href={`/tools/${tool.slug}`} className="block p-5 bg-white border rounded-xl card-hover group">
      <div className="flex items-start justify-between mb-3">
        <img src={iconSrc} alt={`${tool.name} icon`} width="40" height="40" className="w-10 h-10 rounded-lg" loading="lazy" />
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getPricingColor(tool.pricing)}`}>
          {tool.pricing}
        </span>
      </div>
      <h3 className="font-semibold text-sm text-slate-900 group-hover:text-brand-600 transition-colors">{tool.name}</h3>
      <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">{tool.shortDescription}</p>
      <div className="flex flex-wrap gap-1 mt-3">
        {tool.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">{tag}</span>
        ))}
        {tool.mcpSupport && (
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-brand-50 text-brand-600 font-medium">MCP</span>
        )}
      </div>
    </Link>
  );
}

export function ToolCardSkeleton() {
  return (
    <div className="p-5 bg-white border rounded-xl animate-pulse">
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-lg bg-slate-100" />
        <div className="w-14 h-5 rounded-full bg-slate-100" />
      </div>
      <div className="h-4 w-24 bg-slate-100 rounded mb-2" />
      <div className="h-3 w-full bg-slate-50 rounded mb-1" />
      <div className="h-3 w-3/4 bg-slate-50 rounded" />
    </div>
  );
}
