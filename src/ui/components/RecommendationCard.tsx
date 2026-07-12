import type { Provider, RoutingResult } from "../../core";

interface Props {
  result: RoutingResult;
  selected: Provider;
  onSelect: (provider: Provider) => void;
}

export function RecommendationCard({ result, selected, onSelect }: Props) {
  const all = [
    { provider: result.recommended, score: null },
    ...result.alternatives.map((a) => ({ provider: a.provider, score: a.score })),
  ];
  const isOverridden = selected.id !== result.recommended.id;

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <span className="rounded-full bg-indigo-50 px-3 py-1 font-medium text-indigo-700">
          {result.category.label}
        </span>
        と判定しました
      </div>

      <div className="mt-4 flex items-baseline gap-3">
        <span className="text-2xl">🎯</span>
        <div>
          <p className="text-sm text-slate-500">おすすめのAI</p>
          <p className="text-2xl font-bold text-slate-900">
            {result.recommended.name}
          </p>
        </div>
      </div>

      <p className="mt-3 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">
        {result.reason}
      </p>

      <div className="mt-4">
        <p className="mb-2 text-xs font-medium text-slate-400">
          別のAIに切り替える
          {isOverridden && (
            <span className="ml-2 text-amber-600">(手動で選択中)</span>
          )}
        </p>
        <div className="flex flex-wrap gap-2">
          {all.map(({ provider }) => {
            const active = provider.id === selected.id;
            return (
              <button
                key={provider.id}
                onClick={() => onSelect(provider)}
                className={`rounded-xl px-4 py-2 text-sm font-medium ring-1 transition ${
                  active
                    ? "bg-indigo-600 text-white ring-indigo-600"
                    : "bg-white text-slate-600 ring-slate-200 hover:bg-slate-50"
                }`}
              >
                {provider.name}
                {provider.id === result.recommended.id && " ⭐"}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
