import tools from "@/data/tools.json";
import recommendations from "@/data/recommendations.json";
import type { Tool, RecommendationResult } from "@/types";

interface Answers {
  agent_type: string;
  capabilities: string[];
  open_source: string;
  team_size: string;
}

export function getRecommendations(answers: Answers): RecommendationResult {
  const rule = recommendations.rules[answers.agent_type as keyof typeof recommendations.rules];
  if (!rule) return { topTools: [], recommendedStack: [], whyMatch: "" };

  const allTools = tools as Tool[];

  // Score each tool based on multiple factors
  const scores = new Map<string, number>();

  for (const tool of allTools) {
    let score = 0;

    // Match tags from rules
    for (const tag of rule.tags) {
      if (tool.tags.includes(tag)) score += 10;
      if (tool.bestFor.some((bf) => bf.toLowerCase().includes(tag))) score += 5;
    }

    // Match capabilities selected by user
    for (const cap of answers.capabilities) {
      if (tool.tags.includes(cap)) score += 8;
      const capMap: Record<string, string[]> = {
        search: ["search", "web-search", "semantic-search", "web-scraping"],
        browser: ["browser-automation", "web-interaction", "headless"],
        crm: ["oauth", "crm", "saas-integration"],
        email: ["oauth", "email", "saas-integration"],
        database: ["postgres", "vector-database", "serverless", "vector-search"],
        workflows: ["workflow", "automation", "api-orchestration", "ipaaS"],
        mcp: ["mcp", "tool-calling"],
        knowledge: ["rag", "embeddings", "vector-search", "knowledge"],
      };
      const mapped = capMap[cap] || [cap];
      if (mapped.some((t) => tool.tags.includes(t))) score += 8;
    }

    // Open source preference
    if (answers.open_source === "yes" && tool.openSource) score += 6;

    // Team size pricing fit
    const pricingFit: Record<string, string[]> = {
      solo: ["Free", "Open Source", "Freemium"],
      startup: ["Free", "Open Source", "Freemium", "Paid"],
      smb: ["Freemium", "Paid"],
      enterprise: ["Enterprise", "Paid", "Freemium"],
    };
    if (pricingFit[answers.team_size]?.includes(tool.pricing)) score += 4;

    // Boost framework matches for framework-type answers
    if (rule.frameworks.includes(tool.id)) score += 15;
    if (rule.infra.includes(tool.id)) score += 12;

    // Featured tools get a small boost
    if (tool.featured) score += 5;

    scores.set(tool.id, score);
  }

  // Sort by score
  const ranked = [...scores.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  const topTools = ranked.map((r) => r[0]);

  // Build recommended stack
  const stack: { role: string; tool: string; reason: string }[] = [];

  // Find best framework
  const bestFramework = allTools
    .filter((t) => rule.frameworks.includes(t.id))
    .sort((a, b) => (scores.get(b.id) || 0) - (scores.get(a.id) || 0))[0];
  if (bestFramework) {
    stack.push({ role: "Agent Framework", tool: bestFramework.name, reason: `Best framework match for ${answers.agent_type} agents` });
  }

  // Find best infrastructure tool
  const bestInfra = allTools
    .filter((t) => rule.infra.includes(t.id))
    .sort((a, b) => (scores.get(b.id) || 0) - (scores.get(a.id) || 0))[0];
  if (bestInfra) {
    stack.push({ role: "Tool Infrastructure", tool: bestInfra.name, reason: `Optimal tool access for ${answers.agent_type} use case` });
  }

  // Add search if needed
  if (answers.capabilities.includes("search")) {
    const searchTools = allTools.filter((t) => t.category === "search");
    const bestSearch = searchTools.sort((a, b) => (scores.get(b.id) || 0) - (scores.get(a.id) || 0))[0];
    if (bestSearch && !topTools.includes(bestSearch.id)) {
      stack.push({ role: "Web Search", tool: bestSearch.name, reason: "AI-optimized search for agent consumption" });
    }
  }

  // Add observability for enterprise
  if (answers.team_size === "enterprise" || answers.team_size === "smb") {
    stack.push({ role: "Observability", tool: "Langfuse", reason: "Production monitoring and tracing for AI agents" });
  }

  // Generate why-match text
  const useCaseLabel: Record<string, string> = {
    sales: "sales automation",
    research: "deep research",
    finance: "financial analysis",
    "customer-support": "customer support",
    coding: "code generation",
    general: "general-purpose",
  };

  const whyMatch = `These tools are optimized for ${useCaseLabel[answers.agent_type] || answers.agent_type} AI agents${answers.open_source === "yes" ? ", with a preference for open-source solutions" : ""}${answers.team_size === "enterprise" ? " and enterprise-grade reliability and compliance" : answers.team_size === "solo" ? " with free tiers suitable for solo development" : ""}.`;

  return { topTools, recommendedStack: stack, whyMatch };
}

export function getToolBySlug(slug: string): Tool | undefined {
  return (tools as Tool[]).find((t) => t.slug === slug);
}

export function getToolsByCategory(category: string): Tool[] {
  return (tools as Tool[]).filter((t) => t.category === category);
}

export function getToolsByTag(tag: string): Tool[] {
  return (tools as Tool[]).filter((t) => t.tags.includes(tag));
}

export function searchTools(query: string): Tool[] {
  const q = query.toLowerCase();
  return (tools as Tool[]).filter(
    (t) =>
      t.name.toLowerCase().includes(q) ||
      t.shortDescription.toLowerCase().includes(q) ||
      t.tags.some((tag) => tag.includes(q)) ||
      t.category.includes(q)
  );
}

export function getRelatedTools(toolId: string, limit = 4): Tool[] {
  const tool = getToolBySlug(toolId);
  if (!tool) return [];
  return (tools as Tool[])
    .filter((t) => t.id !== toolId)
    .map((t) => {
      let score = 0;
      if (t.category === tool.category) score += 3;
      const sharedTags = t.tags.filter((tag) => tool.tags.includes(tag));
      score += sharedTags.length * 2;
      if (tool.alternatives.includes(t.id)) score += 5;
      return { tool: t, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.tool);
}
