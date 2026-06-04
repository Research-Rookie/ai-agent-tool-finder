import type { Tool } from "@/types";
import { ToolCard, ToolCardSkeleton } from "./ToolCard";

export function ToolGrid({ tools, loading = false }: { tools: Tool[]; loading?: boolean }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 9 }).map((_, i) => (<ToolCardSkeleton key={i} />))}
      </div>
    );
  }

  if (tools.length === 0) {
    return (
      <div className="text-center py-16 text-slate-500">
        <p className="text-lg font-medium">No tools found</p>
        <p className="text-sm mt-1">Try adjusting your filters or search terms.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {tools.map((tool) => (<ToolCard key={tool.id} tool={tool} />))}
    </div>
  );
}
