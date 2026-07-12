import { describe, expect, it } from "vitest";
import { buildPrompt } from "../../src/core/promptBuilder";
import { categories, providers } from "../../src/data";

const coding = categories.find((c) => c.id === "coding")!;
const claude = providers.find((p) => p.id === "claude")!;

describe("buildPrompt", () => {
  it("質問がテンプレートに埋め込まれる", () => {
    const prompt = buildPrompt("バグを直して", coding, claude);
    expect(prompt).toContain("バグを直して");
    expect(prompt).not.toContain("{question}");
  });

  it("プロバイダのpromptTipsが付加される", () => {
    const prompt = buildPrompt("バグを直して", coding, claude);
    expect(prompt).toContain("【回答スタイルのお願い】");
    for (const tip of claude.promptTips) {
      expect(prompt).toContain(tip);
    }
  });

  it("質問の前後の空白は除去される", () => {
    const prompt = buildPrompt("  バグを直して  \n", coding, claude);
    expect(prompt).toContain("【依頼内容】\nバグを直して");
  });
});
