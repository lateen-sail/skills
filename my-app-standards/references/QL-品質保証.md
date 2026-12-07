---
title: 品質保証
tags: ["テンプレート"]
created: 2026-10-25
updated: 2026-11-09
---

# 品質保証

## QL01 TypeScript

### ひな形

```mermaid
treeView-beta
    templates/
        nextjs/
            tsconfig.compilerOptions.json ## 生成された tsconfig に追加する設定
        vite/
            tsconfig.json ## アプリと設定ファイルの型検査をまとめる
            tsconfig.app.json ## アプリの型検査
            tsconfig.node.json ## 設定ファイルと E2E の型検査
```

### ルール

- Next.js は create-next-app が作る tsconfig にひな形の設定を足す。
- Vite はひな形の3ファイルで置き換える。
- Vite の `tsconfig.app.json` の `types` にある `jest-dom` の型は、Vitest を入れるときに足す。

## QL02 ESLint

### ひな形

```mermaid
treeView-beta
    templates/
        nextjs/
            eslint.config.mjs ## Next.js の lint
        vite/
            eslint.config.mjs ## Vite の lint
```

### ルール

- Vite は生成時に入った oxlint を外し、ひな形の ESLint を使う。
- 型情報を使うルールは、設定ファイルなど型検査の対象外のファイルでは無効にする。

## QL03 Prettier

### ひな形

```mermaid
treeView-beta
    templates/common/
        .prettierrc.json ## 書式と Tailwind のクラスの並べ替え
        .prettierignore ## 整形の対象外
```

### ルール

- `prettier-plugin-tailwindcss` は、Tailwind と `styles.css` を置くときに追加する。それまでは `.prettierrc.json` を `{}` にする。
- Prettier を入れる Issue で既存ファイルを整形し、`style` のコミットに分ける。

- 手元だけのメモやツールの一時ファイルは、Git から外してから整形する。

## QL04 EditorConfig

ひな形 : `templates/common/.editorconfig`

## QL05 husky

### ひな形

```mermaid
treeView-beta
    templates/
        common/
            .husky/
                pre-commit ## 変更ファイルの lint と整形
                commit-msg ## コミットメッセージの検査
                pre-push ## 型検査と単体テスト
        nextjs/
            package.json ## フックの準備と lint-staged の設定
        vite/
            package.json ## フックの準備と lint-staged の設定
```

### ルール

- `pre-push` の単体テストは、Vitest を入れるときに足す。

## QL06 Vitest

### ひな形

```mermaid
treeView-beta
    templates/
        common/
            vitest.config.mts ## 単体テストとカバレッジの設定
            vitest.setup.ts ## テストの初期化と後片付け
        nextjs/
            src/test/render.tsx ## Next.js の描画の補助
        vite/
            src/test/render.tsx ## Vite の描画とルーターの補助
```

### ルール

- Provider を足す Issue で、`src/test/render.tsx` の `createWrapper` と `renderWithProviders` にも反映する。
- Provider が必要な Hook のテストは、`renderHook` に `createWrapper` を渡す。
- カバレッジは記録し、下限の設定は任意とする。

## QL07 Playwright

### ひな形

```mermaid
treeView-beta
    templates/common/
        playwright.config.ts ## 本番ビルドで E2E を実行する設定
        e2e/
            a11y.spec.ts ## アクセシビリティの検査
            vrt.spec.ts ## 画面の見た目を基準の画像と比べる
            support/
                test.ts ## 外部通信の制限と見本の応答
```

### ルール

- 外部 API を使わないアプリは、`e2e/support/test.ts` の `ENDPOINTS` を空にし、ほかのオリジンを止める処理は残す。

- spec は、`test` と `expect` を `e2e/support/test.ts` から import する。
- 場面を変えるテストは、`mockApi` に場面を渡す。
- 動きのある画面は、表示が安定した状態で axe による検査を行う。
- スタイルは、E2E で画面に効いている値を確かめ、VRT で見た目を比べる。CSS の出力やクラス名を単体テストで照らさない。
- VRT の基準の画像は、CI の Linux だけで作って比べる。手元では飛ばす。
- VRT の `PAGES` は初期構築では空にし、画面の見た目を最後に仕上げる Issue で足す。作っている途中の画面を足すと、毎回の PR で基準の画像の作り直しが続くため。
- VRT で比べる画面は、主な画面と崩れると困る部品に絞る。
- VRT で撮る画面は、見本のデータで描き、日時は `page.clock` で固定する。
- Safari と Firefox は、リリース前に手動で確認する。

### VRT の基準の画像を作り直す手順

意図して見た目を変えたときに行う。`PAGES` に足した画面の基準の画像は、CI の `vrt` が失敗したときの成果物 `vrt-results` から取り込む。

1. 作業ブランチを push する
2. `VRT update` のワークフローを、作業ブランチで動かす
3. 成果物 `vrt-snapshots` を `e2e/vrt.spec.ts-snapshots/` に取り込み、画像を目で確かめてコミットする

```sh
gh workflow run vrt-update.yml --ref <ブランチ>
gh run watch "$(gh run list --workflow vrt-update.yml --branch <ブランチ> --limit 1 --json databaseId --jq '.[0].databaseId')"
gh run download "$(gh run list --workflow vrt-update.yml --branch <ブランチ> --limit 1 --json databaseId --jq '.[0].databaseId')" -n vrt-snapshots -D e2e/vrt.spec.ts-snapshots
```

## QL08 CI

### ひな形

```mermaid
treeView-beta
    templates/
        common/
            .github/
                workflows/
                    ci.yml ## PR の品質検査
                    vrt-update.yml ## VRT の基準の画像を作り直す
            lighthouserc.json ## Lighthouse の計測画面と基準値
        nextjs/
            .size-limit.json ## Next.js のバンドルサイズ上限
        vite/
            .size-limit.json ## Vite のバンドルサイズ上限
```

### ルール

- アプリごとのバンドルサイズ上限は `.size-limit.json` に、Lighthouse の計測画面と基準値は `lighthouserc.json` に設定する。
- 自分の API を持つアプリは、`quality` に Redocly CLI による `openapi.yaml` の lint を追加する。
- `vrt` は必須のジョブにしない。`vrt-update.yml` は `workflow_dispatch` のため、`main` に入ってから動く。

- `overrides` を残す場合は、理由と外す条件を PR に書く。

## QL09 完了の確かめ方

### テスト先行

- [ ] 設定だけの Issue と手動の完了条件は、テスト先行の対象外とする。
- [ ] 業務上の判断をする関数と外部 API の変換を先にテストする。

1. 完了条件の行ごとに、名前の先頭にタスクIDを付けたテストを書き、失敗することを確かめる
2. テストが通る最小限の実装をする
3. テストが通ったまま、触ったファイルを整える

### 自動確認

手元で次の順に実行する。

| 順序 | コマンド | 目的 |
| --- | --- | --- |
| 1 | `pnpm format:check` | 書式が設定に沿っているか確認する |
| 2 | `pnpm lint` | コードの規則違反を検出する |
| 3 | `pnpm typecheck` | 型の誤りを検出する |
| 4 | `pnpm test` | 関数や部品の動作を単体テストで確認する |
| 5 | `pnpm build` | 本番用のビルドが成功するか確認する |
| 6 | `pnpm test:e2e` | 画面操作を通した一連の動作を確認する |
| 7 | `pnpm test:a11y` | アクセシビリティの問題を検出する |
| 8 | `pnpm size` | バンドルサイズが上限内か確認する |
- CI も同じコマンドを使い、Lighthouse と `pnpm test:vrt` は CI で実行する。
- lint の規則を外す場合は、理由をコメントと PR に書く。
- アクセシビリティの警告は修正せず、ユーザーに確認を求める。

### 手動確認

- [ ] PR の Preview で確認する。認証内のアプリは portfolio を通して開く。
- [ ] Issue の完了条件に、環境、前提、操作、期待結果を書く。
- [ ] PR の確認方法には、人が確かめる手順を「操作 → 期待される結果」で書く。テストで確かめた行は書かない。
- [ ] 画面に出ない振る舞い（API の呼び出し、保存、キャッシュ、配信）も、開発者ツールで見られる手順を書く。開発環境だけの変更では「なし（開発環境だけの変更）」と書く。
- [ ] 実行した結果と、確かめられなかった理由は、PR のコメントに書く。CI で見られる結果は書かない。

### 完了条件

- [ ] 自動確認がすべて通っている。
- [ ] Issue の完了条件をすべて確認している。
- [ ] 手動の行を除く完了条件に、タスクID付きのテストがある。設定だけの Issue は対象外とする。
- [ ] CI と Vercel の Preview のデプロイが通っている。
