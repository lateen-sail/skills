# Vite + React

Vite で作る React の SPA と TypeScript の実装で使う標準。命名、配置、責務は my-app-standards の DE01、DE02 に従い、ここには Vite + React に固有のことだけを書く。

## 配置

```mermaid
treeView-beta
    src/
        main.tsx ## 描画の入口。取得のライブラリとルーターの Provider
        router.tsx ## TanStack Router のルーターと型の登録（my-app-standards の DE03）
        routes/ ## 画面のURL。Route の定義だけを置く
        routeTree.gen.ts ## TanStack Router が作るルートの一覧。手で直さない
        pages/ ## 画面。<名前>Page.tsx
        features/ ## DE02 の機能ごとのフォルダ
        components/
        hooks/
        lib/
        types/
        styles/ ## 全体のスタイル（DE06）
        mocks/ ## API のモック（DE05）。本番のビルドに入れない
        test/ ## 単体テストの補助（QL06）
```

- `main.tsx` は create-vite の生成する名前のまま使う。create-vite が作る `App.tsx`、`index.css`、`App.css` は消し、全体の枠はルートのルートに、スタイルは `src/styles/` に置き換える（my-app-standards の DE06、DE03）
- 画面のファイルとコンポーネントは `<名前>Page` とする（例：`HomePage.tsx`）。型や部品と同じ名前になるのを避けるため
- `pages/` の画面は、URLとの対応と、機能の部品の組み立てだけを担う。表示の部品は `features/<機能>/components/` か `components/` に置く
- 画面の分割読み込みは、TanStack Router のプラグインの autoCodeSplitting に任せる

## 環境変数

- ブラウザで使う値は `VITE_` で始め、`import.meta.env` から読む。読む場所は `lib/` の1つのファイルにまとめ、型を付ける
- `VITE_` で始まる値はすべて配信されるファイルに入るため、`L1 公開` の値だけにする（my-app-standards の RT03）

## 参照するスキル

プロジェクトの `.agents/skills/<スキル>/SKILL.md` を読む。導入済みのバージョンと適合するルールだけを使う。

| 条件 | スキル | タイミング |
| --- | --- | --- |
| Reactの実装・修正 | `vercel-react-best-practices`。Next.js に固有のルール（サーバーコンポーネント、Server Actions など）は除く | 実装前 |
| 再利用コンポーネントのAPI設計、Propsの複雑化、構成の見直し | `vercel-composition-patterns` | 設計前 |
| UIの新規作成・見た目の変更 | `frontend-design` | 設計前 |
| Web UIの変更 | `web-design-guidelines` | 差分レビュー時 |
| アニメーションの追加・変更 | `accessible-animation`と該当するアニメーションスキル | 実装前 |
