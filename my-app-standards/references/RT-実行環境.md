---
title: 実行環境
tags: ["テンプレート"]
created: 2026-10-25
updated: 2026-11-07
---

# 実行環境

## RT01 実行環境

### ひな形

```mermaid
treeView-beta
    templates/
        nextjs/
            package.json ## Next.js の Node・pnpm の版と実行コマンド
        vite/
            package.json ## Vite の Node・pnpm の版と実行コマンド
        api/
            package.json ## API のモックと定期チェックの追加コマンド
```

### ルール

- `@types/node` は Node と同じメジャー版にする。
- 依存のビルドスクリプトは、`pnpm-workspace.yaml` の `allowBuilds` で許可する。
- 手元では Volta で Node の版だけを指定し、`volta run --node <engines の版> pnpm <コマンド>` で実行する。pnpm の版は `packageManager` に合わせる。
- Node のメンテナンス終了が近づいたら、その時点の Active LTS に上げる。

## RT02 コマンド

### ルール

- 実行コマンドはひな形にそろえ、README、CI、husky から同じ名前で呼び出す。
- `prepare` は husky を入れるときに追加する。
- Vite の `tsr generate` は、TanStack Router を入れるときに lint、型検査、ビルドの前に追加する。
- API 用のコマンドは、API を使うアプリに適用する。

## RT03 環境変数

ひな形 : `templates/common/.env.example`

### ルール

- ひな形には `L1 公開` の値を記載し、それ以外の値は空欄にする。

### 機密レベル

| レベル | 区分 |
| --- | --- |
| L1 | 公開 |
| L2 | 内部限定 |
| L3 | 機密 |
| L4 | 極秘 |
