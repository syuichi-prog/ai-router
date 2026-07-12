import { describe, expect, it } from "vitest";
import { classify } from "../../src/core/classifier";
import { categories, rules } from "../../src/data";

describe("classify", () => {
  it.each([
    ["このUIのデザインをレビューして", "image-review"],
    ["スクショを見て改善点を教えて", "image-review"],
    ["この契約書のリスクを指摘して", "long-doc-review"],
    ["議事録を要約して", "long-doc-review"],
    ["スプレッドシートで集計表を作りたい", "workspace"],
    ["Gmailの自動振り分けを設定したい", "workspace"],
    ["TypeScriptのエラーを直したい", "coding"],
    ["この関数をリファクタして", "coding"],
    ["新製品の紹介文を書いて", "writing"],
    ["おすすめの旅行先は?", "general"],
  ])("「%s」 → %s", (question, expected) => {
    expect(classify(question, rules, categories).id).toBe(expected);
  });

  it("英語キーワードは大文字小文字を区別しない", () => {
    expect(classify("Fix this TYPESCRIPT bug", rules, categories).id).toBe(
      "coding",
    );
  });

  it("どのルールにも一致しない場合は general にフォールバックする", () => {
    expect(classify("こんにちは", rules, categories).id).toBe("general");
  });
});
