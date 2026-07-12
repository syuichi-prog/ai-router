import { classify } from "./classifier";
import { buildPrompt } from "./promptBuilder";
import { buildReason, rankProviders } from "./selector";
import type {
  ClassificationRule,
  Provider,
  RoutingResult,
  TaskCategory,
} from "./types";

export * from "./types";
export { classify } from "./classifier";
export { rankProviders, buildReason } from "./selector";
export { buildPrompt } from "./promptBuilder";

export interface RouterData {
  providers: Provider[];
  categories: TaskCategory[];
  rules: ClassificationRule[];
}

export function route(question: string, data: RouterData): RoutingResult {
  const category = classify(question, data.rules, data.categories);
  const ranked = rankProviders(category, data.providers);
  const recommended = ranked[0].provider;

  return {
    question,
    category,
    recommended,
    alternatives: ranked.slice(1),
    reason: buildReason(category, recommended),
    optimizedPrompt: buildPrompt(question, category, recommended),
  };
}
