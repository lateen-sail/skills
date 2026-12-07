# Next.js

Next.js（App Router）、React、TypeScriptの実装で使う標準。命名、配置、責務は my-app-standards の DE01、DE02 に従い、ここには Next.js に固有のことだけを書く。

## 配置

```mermaid
treeView-beta
    src/
        app/ ## ルーティング。page.tsx、layout.tsx など Next.js が決める名前のファイルだけを置く
        features/ ## DE02 の機能ごとのフォルダ
        components/
        hooks/
        lib/
        types/
```

- `app/` の中のファイルは、画面の組み立てだけを担う。表示の部品は `features/<機能>/components/` か `components/` に置き、`page.tsx` から import する
- `app/` のフォルダ名は、URLの区切りと Next.js の記法（`[id]`、`(group)`、`_private`）に従う
- `page.tsx`、`layout.tsx`、`route.ts` などは、Next.js の求めるとおり default export にする

## サーバーとクライアント

- コンポーネントは、サーバーコンポーネントを既定にする。状態、副作用、ブラウザのAPIが要るものだけに `"use client"` を付ける
- `"use client"` を付けるのは、木のできるだけ末端のコンポーネントにする
- 秘密の値を使うコードは、`server-only` を import して、クライアントへ入らないようにする

## Route Handler

API の形、エラー、セキュリティは my-app-standards の DE04 に従い、ここには Next.js 16 と Vercel に固有のことだけを書く。

| 項目 | 決定 |
| --- | --- |
| 置き場所 | `src/app/api/<集まり>/route.ts`。処理は `features/<機能>/services/` か `lib/` に置き、`route.ts` は入力の検証、呼び出し、応答の組み立てだけを担う |
| 引数 | 動的な区切りは `RouteContext<'/api/...'>` で型を付け、`await ctx.params` で読む |
| キャッシュ | `GET` は既定でキャッシュされない。キャッシュするときは、応答の `Cache-Control`（`s-maxage`、`stale-while-revalidate`）で Vercel の CDN に任せる。CDN だけの期間は `CDN-Cache-Control` か `Vercel-CDN-Cache-Control` で分ける |
| キャッシュしない応答 | エラー、ログインした人だけの応答、個人情報を含む応答は `Cache-Control: no-store` にする |
| ルートの設定 | `dynamic`、`revalidate`、`fetchCache` は使わない（Cache Components を有効にすると使えなくなる）。`runtime` は既定の `nodejs` のまま書かない（`edge` は非推奨） |
| 実行の時間 | 既定（Vercel の Fluid compute で300秒）のまま使う。外部APIを待つ処理だけ、`export const maxDuration` で短く区切る |
| 実行の地域 | `preferredRegion`（非推奨）は使わず、`vercel.json` の `regions` で、データの置き場所に近い地域にする |

参考：[route.js](https://nextjs.org/docs/app/api-reference/file-conventions/route)、[Route Segment Config](https://nextjs.org/docs/app/api-reference/file-conventions/route-segment-config)、[Cache-Control headers](https://vercel.com/docs/caching/cache-control-headers)、[Configuring Maximum Duration](https://vercel.com/docs/functions/configuring-functions/duration)、[Configuring regions](https://vercel.com/docs/functions/configuring-functions/region)

## 参照するスキル

プロジェクトの `.agents/skills/<スキル>/SKILL.md` を読む。導入済みのバージョンと適合するルールだけを使う。

| 条件 | スキル | タイミング |
| --- | --- | --- |
| React／Next.jsの実装・修正 | `vercel-react-best-practices` | 実装前 |
| 再利用コンポーネントのAPI設計、Propsの複雑化、構成の見直し | `vercel-composition-patterns` | 設計前 |
| UIの新規作成・見た目の変更 | `frontend-design` | 設計前 |
| Web UIの変更 | `web-design-guidelines` | 差分レビュー時 |
| アニメーションの追加・変更 | `accessible-animation`と該当するアニメーションスキル | 実装前 |
