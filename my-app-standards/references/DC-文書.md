---
title: 文書
tags: ["テンプレート"]
created: 2026-10-25
updated: 2026-12-04
---

# 文書

## DC01 README

ひな形 : `templates/common/README.md`

対象 : 開発者

## DC02 LICENSE

ひな形 : `templates/common/LICENSE`

対象 : コード、文章、画像、辞書など、リポジトリのすべて

## DC03 第三者ライセンス

ひな形 : `templates/common/third-party-licenses.md`、`templates/common/scripts/licenses.ts`

適用箇所 : アプリについてのページ

### ルール

- 依存の一覧は pnpm の `licenses list` で取り、Node で TypeScript をそのまま実行して作る。一覧を作るためのパッケージは足さない。

## DC04 ADR

ひな形 : `templates/draft/adr.md`

ステータス : `提案`, `採用`, `却下`, `廃止`, `置き換え済み`

```mermaid
treeView-beta
 adr
  YYYYMMDD-kebab-case.md ## 決めた日付と、内容を示す英語のケバブケースの題（例：20260927-forecast-cache.md）
```