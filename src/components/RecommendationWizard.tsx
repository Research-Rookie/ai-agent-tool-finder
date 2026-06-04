"use client";

import { useState } from "react";
import recommendations from "@/data/recommendations.json";
import { getRecommendations } from "@/lib/recommendation-engine";
import type { RecommendationResult } from "@/types";
import { ToolCard } from "./ToolCard";
import tools from "@/data/tools.json";
import type { Tool } from "@/types";

export function RecommendationWizard() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [result, setResult] = useState<RecommendationResult | null>(null);

  const question = recommendations.questions[step];
  const isLast = step === recommendations.questions.length - 1;

  function handleSelect(value: string) {
    const id = question.id;
    if (id === "capabilities") {
      const current = (answers[id] as string[]) || [];
      const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
      setAnswers({ ...answers, [id]: next });
    } else {
      setAnswers({ ...answers, [id]: value });
      if (isLast) {
        const r = getRecommendations(answers as any);
        setResult(r);
      } else {
        setStep(step + 1);
      }
    }
  }

  function handleMultiNext() {
    setStep(step + 1);
  }

  function reset() {
    setStep(0);
    setAnswers({});
    setResult(null);
  }

  if (result) {
    const resultTools = result.topTools.map((id) => (tools as Tool[]).find((t) => t.id === id)).filter(Boolean) as Tool[];
    return (
      <div className="space-y-6">
        <div className="bg-green-50 border border-green-200 rounded-xl p-5">
          <h3 className="font-bold text-green-800 text-lg">Your Recommended Stack</h3>
          <p className="text-sm text-green-700 mt-1">{result.whyMatch}</p>
        </div>
        <div>
          <h4 className="font-semibold text-slate-900 mb-3">Recommended Architecture</h4>
          <div className="space-y-2">
            {result.recommendedStack.map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                <span className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-bold">{i + 1}</span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{item.role}: <span className="text-brand-600">{item.tool}</span></p>
                  <p className="text-xs text-slate-500">{item.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-slate-900 mb-3">Top Tools for Your Stack</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {resultTools.map((tool) => (<ToolCard key={tool.id} tool={tool} />))}
          </div>
        </div>
        <button onClick={reset} className="text-sm text-brand-600 font-medium hover:underline">← Start Over</button>
      </div>
    );
  }

  const isMulti = question.id === "capabilities";
  const selected = answers[question.id];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex gap-1 mb-6">
        {recommendations.questions.map((_, i) => (
          <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-brand-600" : "bg-slate-200"}`} />
        ))}
      </div>
      <h2 className="text-xl font-bold text-slate-900 mb-2">{question.question}</h2>
      {isMulti && <p className="text-xs text-slate-500 mb-4">Select all that apply, then click Continue</p>}
      <div className="space-y-2">
        {question.options.map((opt) => {
          const active = isMulti ? (selected as string[])?.includes(opt.value) : false;
          return (
            <button
              key={opt.value}
              onClick={() => handleSelect(opt.value)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                isMulti && active
                  ? "border-brand-500 bg-brand-50"
                  : "border-slate-200 hover:border-brand-300 hover:bg-slate-50"
              }`}
            >
              <p className="font-semibold text-sm">{opt.label}</p>
              {opt.description && <p className="text-xs text-slate-500 mt-0.5">{opt.description}</p>}
            </button>
          );
        })}
      </div>
      {isMulti && (selected as string[])?.length > 0 && (
        <button onClick={handleMultiNext} className="mt-4 w-full py-2.5 bg-brand-600 text-white rounded-xl font-semibold text-sm hover:bg-brand-700 transition-colors">
          Continue with {(selected as string[]).length} selected →
        </button>
      )}
    </div>
  );
}
