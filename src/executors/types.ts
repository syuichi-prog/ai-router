// API版(Phase 3)で実装する実行層のインターフェース。
// MVPでは定義のみ。RoutingResult.optimizedPrompt をそのまま渡せる形にしておく。
export interface Executor {
  providerId: string;
  execute(prompt: string): Promise<string>;
}
