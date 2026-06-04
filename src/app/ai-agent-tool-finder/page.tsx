import type { Metadata } from "next";
import { RecommendationWizard } from "@/components/RecommendationWizard";

export const metadata: Metadata = {
  title: "AI Agent Tool Finder — Get Your Personalized Tool Stack",
  description: "Answer 4 questions and get a personalized AI agent tool stack recommendation. Find the best frameworks, APIs, and infrastructure for your use case.",
};

export default function ToolFinderPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900">AI Agent Tool Finder</h1>
        <p className="text-slate-600 mt-2">Answer 4 questions and get a personalized tool stack recommendation</p>
      </div>
      <RecommendationWizard />
    </div>
  );
}
