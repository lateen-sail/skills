---
title: UX分析
tags: ["ドキュメント"]
created: <YYYY-MM-DD>
updated: <YYYY-MM-DD>
---

# UX分析

## シナリオ一覧

| シナリオ | 目的 | ゴール |
| --- | --- | --- |
| <シナリオ名> | <目的> | <ゴール> |

## 詳細

### <シナリオ名>

※ フォーマット作成時に注意すること（作成時は削除してください）: swimlane-betaを使う。他の図は使用しない。LRではなく、TDを必ず使う

```mermaid
swimlane-beta TD
    subgraph actor["<アクター名>"]
        step1["<操作>"]
    end
    subgraph app["<アプリ名>"]
        step2["<処理>"]
    end
    subgraph service["<外部サービス・データストア>"]
        step3["<処理>"]
    end
    step1 --> step2 --> step3
```