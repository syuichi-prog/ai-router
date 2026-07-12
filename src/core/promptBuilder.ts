import type { Provider, TaskCategory } from "./types";

export function buildPrompt(
  question: string,
  category: TaskCategory,
  provider: Provider,
): string {
  const body = category.promptTemplate.replace("{question}", question.trim());

  if (provider.promptTips.length === 0) return body;

  const tips = provider.promptTips.map((tip) => `- ${tip}`).join("\n");
  return `${body}\n\n【回答スタイルのお願い】\n${tips}`;
}
