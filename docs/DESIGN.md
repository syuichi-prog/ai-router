# AI Router 設計書

作成日: 2026-07-12

## 目的

複数の生成AI(ChatGPT / Claude / Gemini)を使い分ける際の摩擦を減らす、自分専用のAIコンシェルジュ。
「どのAIを使うべきか」の判断、AIごとのプロンプト書き直し、複数AIへのコピペを不要にする。

## 設計思想

**「AIを選ぶ」のではなく「タスクに必要な能力を選ぶ」**

```
質問 → タスク分類 → 必要な能力を判定 → 最適なAIを選択 → AI向けプロンプト生成
```

- タスクカテゴリが「必要な能力」を宣言する
- 各AIが「持っている能力」をスコアで宣言する
- セレクタは両者を突き合わせてスコア最大のAIを選ぶ
- 新しいLLMの追加 = AI定義JSONを1ファイル追加するだけ(ベンダー非依存)

## 1. アーキテクチャ

```
┌─────────────────────────────────────────┐
│  UI層(Web画面)                          │  ← MVPではコピー&ペースト
│  入力フォーム / 推薦カード / コピーボタン    │     API版では実行ボタンに変わる
├─────────────────────────────────────────┤
│  コア層(純粋なTypeScriptロジック)        │  ← ここは将来も変わらない
│  ① 分類器: 質問 → タスクカテゴリ          │
│  ② 能力判定: カテゴリ → 必要な能力         │
│  ③ セレクタ: 能力 → 最適なAI(スコアリング)│
│  ④ プロンプト生成: AI別に最適化            │
├─────────────────────────────────────────┤
│  データ層(JSONで定義、コードではない)     │  ← 新AI追加=ファイル追加のみ
│  AI定義 / 分類ルール / プロンプトテンプレート │
├─────────────────────────────────────────┤
│  実行層(MVPでは空。API版で追加)          │  ← Executor インターフェースのみ定義
│  OpenAI / Anthropic / Google アダプタ      │
└─────────────────────────────────────────┘
```

## 2. 技術選定

| 項目 | 選定 | 理由 |
|---|---|---|
| 言語 | TypeScript | コアロジックを型で守る。将来Node.jsバックエンドへ流用可 |
| UI | React + Vite | 起動が速い。SPAで十分 |
| スタイル | Tailwind CSS | MVPを素早く整った見た目に |
| 状態管理 | なし(useState) | MVPには不要 |
| データ保存 | localStorage(Phase 2) | バックエンド不要 |
| バックエンド | なし | MVPは完全にブラウザ内で完結 |
| テスト | Vitest | コア層のみユニットテスト |

## 3. ディレクトリ構成

```
ai-router/
├── src/
│   ├── core/                  # UIに依存しない純粋ロジック(React import禁止)
│   │   ├── classifier.ts      # 質問 → タスクカテゴリ判定
│   │   ├── selector.ts        # 能力マッチング → AI選択
│   │   ├── promptBuilder.ts   # AI別プロンプト生成
│   │   ├── types.ts           # 全データ構造の型定義
│   │   └── index.ts           # route(question) => RoutingResult
│   ├── data/                  # 「AIの知識」は全部ここ
│   │   ├── providers/         # chatgpt.json / claude.json / gemini.json
│   │   ├── categories.json    # タスクカテゴリと必要能力
│   │   └── rules.json         # 分類ルール(キーワード)
│   ├── executors/             # MVPでは interface 定義のみ
│   ├── ui/                    # App.tsx + components/
│   └── main.tsx
├── tests/core/
└── docs/DESIGN.md
```

## 4. データ構造

能力軸(Capability): `vision` / `long-context` / `coding` / `reasoning` / `writing` / `workspace` / `general`

主要な型:

- `Provider` — AI定義。capabilities(0〜5スコア)、promptTips、URL
- `TaskCategory` — 必要能力と重み、プロンプトテンプレート
- `ClassificationRule` — キーワード + 優先度
- `RoutingResult` — カテゴリ / 推薦AI / 次点 / 理由 / 最適化プロンプト

`RoutingResult` が要。MVPでは「表示してコピー」、API版では「そのまま実行」に使う共通形式。

## 5. UI/UX

1画面のSPA。入力 → コピー → AIを開く、を3アクション以内で完結させる。

- 推薦理由を必ず表示(納得感 + 将来の得意分野表示の入口)
- 次点AIをワンクリックで選び直せる(ルールベースの誤分類への逃げ道)
- コピーボタン + 対象AIを開くリンク

## 6. MVP機能定義

やること: 質問入力 / ルールベース分類 / AI推薦+理由表示 / 次点AI手動切替 / AI別プロンプト生成 / ワンクリックコピー / 対象AIを開く

やらないこと: API実行、履歴保存、回答比較、学習型分類、添付資料の提案、ログイン

## 7. API版への拡張方針

MVP時点で `Executor` インターフェースのみ定義:

```typescript
interface Executor {
  providerId: string;
  execute(prompt: string): Promise<string>;
}
```

移行手順(コア層・データ層は無変更):

1. `executors/` に各社SDKのアダプタを実装
2. APIキー管理のための薄いバックエンド(Node.js + Hono 等)を追加
3. UIに「実行」ボタンを追加し `RoutingResult.optimizedPrompt` を Executor に渡す

回答比較 = 複数の Executor に同じ RoutingResult を渡すだけ。

## 8. ロードマップ

| フェーズ | 内容 |
|---|---|
| Phase 0 | 設計確定(本書) |
| Phase 1 | MVP実装(コア層はテスト付き) |
| Phase 2 | 分類ルール充実、履歴保存、推薦フィードバック記録(✓/✗) |
| Phase 3 | API版: Executor実装 + 実行ボタン + 回答比較 |
| Phase 4 | 学習型分類(Phase 2で貯めたフィードバックを活用) |
