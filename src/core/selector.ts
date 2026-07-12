import type { Capability, Provider, ProviderScore, TaskCategory } from "./types";
import { CAPABILITY_LABELS } from "./types";

export function rankProviders(
  category: TaskCategory,
  providers: Provider[],
): ProviderScore[] {
  const required = Object.entries(category.requiredCapabilities) as [
    Capability,
    number,
  ][];

  return providers
    .map((provider) => ({
      provider,
      score: required.reduce(
        (sum, [cap, weight]) => sum + weight * (provider.capabilities[cap] ?? 0),
        0,
      ),
    }))
    .sort((a, b) => b.score - a.score);
}

export function buildReason(category: TaskCategory, provider: Provider): string {
  const topCapabilities = (
    Object.entries(category.requiredCapabilities) as [Capability, number][]
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([cap]) => `「${CAPABILITY_LABELS[cap]}」`)
    .join("と");

  return `「${category.label}」のタスクには${topCapabilities}の能力が重要です。${provider.name}はこの能力に最も優れているため推薦します。`;
}
