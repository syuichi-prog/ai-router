export const CAPABILITIES = [
  "vision",
  "long-context",
  "coding",
  "reasoning",
  "writing",
  "workspace",
  "general",
] as const;

export type Capability = (typeof CAPABILITIES)[number];

export const CAPABILITY_LABELS: Record<Capability, string> = {
  vision: "画像・UI理解",
  "long-context": "長文読解",
  coding: "プログラミング",
  reasoning: "論理・分析",
  writing: "文章作成",
  workspace: "Google Workspace連携",
  general: "汎用対話",
};

export interface Provider {
  id: string;
  name: string;
  url: string;
  capabilities: Record<Capability, number>;
  promptTips: string[];
}

export interface TaskCategory {
  id: string;
  label: string;
  requiredCapabilities: Partial<Record<Capability, number>>;
  promptTemplate: string;
}

export interface ClassificationRule {
  categoryId: string;
  keywords: string[];
  priority: number;
}

export interface ProviderScore {
  provider: Provider;
  score: number;
}

export interface RoutingResult {
  question: string;
  category: TaskCategory;
  recommended: Provider;
  alternatives: ProviderScore[];
  reason: string;
  optimizedPrompt: string;
}
