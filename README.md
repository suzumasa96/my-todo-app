# Todoリスト

React + Vite で構築した Todo アプリケーションです。初期バージョンは JavaScript（`.jsx`）で新規開発し、その後、保守性と型安全性の向上を目的としてコードベース全体を TypeScript（`.tsx` / `.ts`）へ移行・改修しました。

## 開発の経緯と改修内容

- **初期開発（JavaScript / JSX）**
  - React + Vite + Tailwind CSS をベースに、タスク管理・ゴミ箱機能・`localStorage` によるデータ永続化を備えた SPA として新規開発
- **TypeScript 移行（JS → TS リファクタリング）**
  - タスクデータの型定義（`src/types/task.ts`）を導入し、カスタムフック（`src/hooks/useTasks.ts` 等）、全 UI コンポーネント（`.tsx`）、エントリポイント（`src/main.tsx`・`index.html`）を段階的に TypeScript 化
  - `tsconfig.json` の strict モードおよび ESLint / Prettier（スペース4個インデント）を整備し、型チェックとコードフォーマットを統一
- **連続入力 UX の改善**
  - タスク追加後、入力欄（`CreateTaskForm`）へ自動でフォーカスを戻す処理を追加し、キーボード操作のみで連続してタスク登録できるように改善

## 主な機能

- **タスク管理**: タスクの追加（連続入力対応）、完了状態の切り替え、タイトルのインライン編集（Enter またはフォーカスアウトで確定）
- **ゴミ箱機能**: ゴミ箱（`/trash`）への移動、未着手状態での復元、個別完全削除、ゴミ箱を空にする一括削除
- **データ永続化**: ブラウザの `localStorage` を利用し、リロード後もタスク状態を保持

## 技術スタック

- **フロントエンド / ビルド**: React 19, TypeScript, Vite
- **ルーティング**: React Router (`/` タスク一覧、`/trash` ゴミ箱)
- **スタイリング / アイコン**: Tailwind CSS v4, `class-variance-authority` (`cva`), Lucide React
- **静的解析 / フォーマット**: ESLint v9, Prettier

## 開発・ビルドコマンド

\`\`\`bash

# 依存関係のインストール

npm install

# 開発サーバーの起動

npm run dev

# 型チェック

npx tsc --noEmit

# フォーマット確認（Prettier）

npx prettier --check .

# プロダクションビルド

npm run build
\`\`\`
