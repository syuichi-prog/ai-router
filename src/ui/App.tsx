import { useState } from "react";
import { buildPrompt, route } from "../core";
import type { Provider, RoutingResult } from "../core";
import { categories, providers, rules } from "../data";
import { QuestionInput } from "./components/QuestionInput";
import { RecommendationCard } from "./components/RecommendationCard";
import { PromptPreview } from "./components/PromptPreview";

export default function App() {
  const [result, setResult] = useState<RoutingResult | null>(null);
  const [overrideId, setOverrideId] = useState<string | null>(null);

  const handleSubmit = (question: string) => {
    setResult(route(question, { providers, categories, rules }));
    setOverrideId(null);
  };

  const selected: Provider | null = result
    ? (providers.find((p) => p.id === overrideId) ?? result.recommended)
    : null;

  const prompt =
    result && selected
      ? selected.id === result.recommended.id
        ? result.optimizedPrompt
        : buildPrompt(result.question, result.category, selected)
      : "";

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-slate-50 to-slate-100">
      <div className="mx-auto max-w-2xl px-4 py-10">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900">AI Router</h1>
          <p className="mt-2 text-sm text-slate-500">
            質問を入力すると、最適なAIと専用プロンプトを提案します
          </p>
        </header>

        <div className="space-y-5">
          <QuestionInput onSubmit={handleSubmit} />

          {result && selected && (
            <>
              <RecommendationCard
                result={result}
                selected={selected}
                onSelect={(p) => setOverrideId(p.id)}
              />
              <PromptPreview prompt={prompt} provider={selected} />
            </>
          )}
        </div>

        <footer className="mt-10 text-center text-xs text-slate-400">
          MVP — 分類はルールベースです。判定が違うときは手動で切り替えてください。
        </footer>
      </div>
    </div>
  );
}
