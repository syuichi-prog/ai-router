import { describe, expect, it } from "vitest";
import { route } from "../../src/core";
import { categories, providers, rules } from "../../src/data";

const data = { providers, categories, rules };

describe("route: 設計時に決めたルーティング方針を満たす", () => {
  it.each([
    ["UI・画像レビュー → ChatGPT", "この画面のUIをレビューして", "chatgpt"],
    ["長文・契約書 → Claude", "この契約書のリスクをレビューして", "claude"],
    ["Google Workspace → Gemini", "スプレッドシートの関数を教えて", "gemini"],
    ["プログラミング → ChatGPT(OpenAI系)", "Pythonのバグを直して", "chatgpt"],
    ["その他 → ChatGPT", "おすすめの本を教えて", "chatgpt"],
  ])("%s", (_label, question, expectedProvider) => {
    expect(route(question, data).recommended.id).toBe(expectedProvider);
  });

  it("次点のAIが全プロバイダ分(推薦を除く)返る", () => {
    const result = route("こんにちは", data);
    expect(result.alternatives).toHaveLength(providers.length - 1);
    expect(result.alternatives.map((a) => a.provider.id)).not.toContain(
      result.recommended.id,
    );
  });

  it("推薦理由にカテゴリ名とAI名が含まれる", () => {
    const result = route("この契約書をレビューして", data);
    expect(result.reason).toContain("長文・契約書レビュー");
    expect(result.reason).toContain("Claude");
  });
});
