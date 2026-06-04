"use client";

import { useState, useMemo } from "react";
import tools from "@/data/tools.json";
import type { Tool, Category } from "@/types";
import { ToolGrid } from "@/components/ToolGrid";
import { FilterBar, type FilterState } from "@/components/FilterBar";

export default function ToolsPage() {
  const allTools = tools as Tool[];
  const [filters, setFilters] = useState<FilterState>({ category: "", pricing: "", openSource: "", mcpSupport: "" });
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return allTools.filter((t) => {
      if (filters.category && t.category !== filters.category) return false;
      if (filters.pricing && t.pricing !== filters.pricing) return false;
      if (filters.mcpSupport === "true" && !t.mcpSupport) return false;
      if (search) {
        const q = search.toLowerCase();
        if (!t.name.toLowerCase().includes(q) && !t.shortDescription.toLowerCase().includes(q) && !t.tags.some((tag) => tag.includes(q))) return false;
      }
      return true;
    });
  }, [filters, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900">AI Agent Tools</h1>
      <p className="text-slate-600 mt-2 mb-8">Browse {allTools.length}+ tools for building AI agents</p>
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search tools by name, description, or tag..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
        />
      </div>
      <FilterBar onFilterChange={setFilters} />
      <p className="text-xs text-slate-400 mt-4 mb-6">{filtered.length} tool{filtered.length !== 1 ? "s" : ""} found</p>
      <ToolGrid tools={filtered} />
    </div>
  );
}
