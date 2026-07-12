import type { ClassificationRule, TaskCategory } from "./types";

const FALLBACK_CATEGORY_ID = "general";

export function classify(
  question: string,
  rules: ClassificationRule[],
  categories: TaskCategory[],
): TaskCategory {
  const text = question.toLowerCase();

  let best: { rule: ClassificationRule; score: number } | null = null;
  for (const rule of rules) {
    const hits = rule.keywords.filter((kw) =>
      text.includes(kw.toLowerCase()),
    ).length;
    if (hits === 0) continue;
    const score = hits * rule.priority;
    if (
      !best ||
      score > best.score ||
      (score === best.score && rule.priority > best.rule.priority)
    ) {
      best = { rule, score };
    }
  }

  const categoryId = best?.rule.categoryId ?? FALLBACK_CATEGORY_ID;
  const category = categories.find((c) => c.id === categoryId);
  if (!category) {
    throw new Error(`カテゴリ定義が見つかりません: ${categoryId}`);
  }
  return category;
}
