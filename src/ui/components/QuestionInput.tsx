import { useState } from "react";

interface Props {
  onSubmit: (question: string) => void;
}

export function QuestionInput({ onSubmit }: Props) {
  const [text, setText] = useState("");

  const submit = () => {
    if (text.trim()) onSubmit(text);
  };

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit();
        }}
        placeholder="AIに聞きたいことを入力してください&#10;例: この契約書のリスクをレビューしてほしい"
        rows={4}
        className="w-full resize-y rounded-xl border border-slate-200 p-4 text-slate-800 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
      />
      <div className="mt-3 flex items-center justify-between">
        <p className="text-xs text-slate-400">⌘+Enter でも実行できます</p>
        <button
          onClick={submit}
          disabled={!text.trim()}
          className="rounded-xl bg-indigo-600 px-6 py-2.5 font-medium text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          ルーティング
        </button>
      </div>
    </div>
  );
}
