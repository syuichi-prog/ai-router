import { useEffect, useState } from "react";
import type { Provider } from "../../core";

interface Props {
  prompt: string;
  provider: Provider;
}

type CopyStatus = "idle" | "copied" | "failed";

function fallbackCopy(text: string): boolean {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  textarea.remove();
  return ok;
}

export function PromptPreview({ prompt, provider }: Props) {
  const [status, setStatus] = useState<CopyStatus>("idle");

  useEffect(() => {
    setStatus("idle");
  }, [prompt]);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(prompt);
      ok = true;
    } catch {
      ok = fallbackCopy(prompt);
    }
    setStatus(ok ? "copied" : "failed");
    setTimeout(() => setStatus("idle"), 2000);
  };

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <p className="text-sm font-medium text-slate-500">
        {provider.name} 向けに最適化したプロンプト
      </p>
      <pre className="mt-3 max-h-72 overflow-y-auto whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
        {prompt}
      </pre>
      <div className="mt-4 flex gap-3">
        <button
          onClick={copy}
          className={`flex-1 rounded-xl px-4 py-3 font-medium text-white transition ${
            status === "copied"
              ? "bg-emerald-500"
              : status === "failed"
                ? "bg-rose-500"
                : "bg-indigo-600 hover:bg-indigo-500"
          }`}
        >
          {status === "copied"
            ? "✓ コピーしました"
            : status === "failed"
              ? "コピーできませんでした(手動で選択してください)"
              : "📋 プロンプトをコピー"}
        </button>
        <a
          href={provider.url}
          target="_blank"
          rel="noreferrer"
          className="flex-1 rounded-xl bg-white px-4 py-3 text-center font-medium text-indigo-600 ring-1 ring-indigo-200 transition hover:bg-indigo-50"
        >
          🔗 {provider.name} を開く
        </a>
      </div>
    </div>
  );
}
