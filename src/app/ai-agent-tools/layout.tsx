import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Agent Tools — Browse All 30+ Tools",
  description: "Browse and filter all AI agent tools — frameworks, search APIs, MCP platforms, integrations, workflow automation, and more. Compare pricing, MCP support, and features.",
  alternates: { canonical: "https://aiagenttoolfinder.com/ai-agent-tools" },
  openGraph: {
    title: "AI Agent Tools — Browse All 30+ Tools",
    description: "Browse and filter all AI agent tools — frameworks, search APIs, MCP platforms, and more.",
    url: "https://aiagenttoolfinder.com/ai-agent-tools",
    type: "website",
  },
};

export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
