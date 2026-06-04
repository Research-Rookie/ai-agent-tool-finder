"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { value: "", label: "All Categories" },
  { value: "frameworks", label: "Frameworks" },
  { value: "search", label: "Search" },
  { value: "mcp", label: "MCP" },
  { value: "integrations", label: "Integrations" },
  { value: "workflows", label: "Workflows" },
  { value: "vector-databases", label: "Vector DBs" },
  { value: "browser-automation", label: "Browser" },
  { value: "data", label: "Data" },
  { value: "observability", label: "Observability" },
  { value: "auth", label: "Auth" },
  { value: "infrastructure", label: "Infrastructure" },
];

const PRICING_OPTIONS = [
  { value: "", label: "Any Pricing" },
  { value: "Free", label: "Free" },
  { value: "Open Source", label: "Open Source" },
  { value: "Freemium", label: "Freemium" },
  { value: "Paid", label: "Paid" },
  { value: "Enterprise", label: "Enterprise" },
];

interface FilterBarProps {
  onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
  category: string;
  pricing: string;
  openSource: string;
  mcpSupport: string;
}

export function FilterBar({ onFilterChange }: FilterBarProps) {
  const [filters, setFilters] = useState<FilterState>({ category: "", pricing: "", openSource: "", mcpSupport: "" });

  function update(key: keyof FilterState, value: string) {
    const next = { ...filters, [key]: value };
    setFilters(next);
    onFilterChange(next);
  }

  const btn = (active: boolean, label: string, onClick: () => void) => (
    <button
      onClick={onClick}
      className={cn(
        "px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap",
        active ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
      )}
    >
      {label}
    </button>
  );

  return (
    <div className="space-y-3">
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Category</p>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => btn(filters.category === c.value, c.label, () => update("category", c.value)))}
        </div>
      </div>
      <div className="flex flex-wrap gap-4">
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Pricing</p>
          <div className="flex flex-wrap gap-1.5">
            {PRICING_OPTIONS.map((p) => btn(filters.pricing === p.value, p.label, () => update("pricing", p.value)))}
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase mb-2">MCP Support</p>
          <div className="flex flex-wrap gap-1.5">
            {btn(filters.mcpSupport === "", "Any", () => update("mcpSupport", ""))}
            {btn(filters.mcpSupport === "true", "MCP Supported", () => update("mcpSupport", "true"))}
          </div>
        </div>
      </div>
    </div>
  );
}
