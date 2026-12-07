---
title: 運用
tags: ["テンプレート"]
created: 2026-10-31
updated: 2026-11-07
---

# 運用

## OP01 定期の確かめ

### ひな形

```mermaid
treeView-beta
    templates/
        api/
            scripts/
                checkApi.ts ## 本物の外部 API の応答をスキーマで検証する
            .github/
                workflows/
                    api-check.yml ## 定期チェックを実行し、失敗時に Issue を作る
            package.json ## check:api の実行コマンド
        common/
            .github/
                dependabot.yml ## 依存パッケージと GitHub Actions の更新を提案する
```

### 適用

- 外部 API を使うアプリに、API チェックのひな形を適用する。
- Vite で API チェックを使う場合は、`tsconfig.node.json` の `include` に `scripts` を追加する。

### 運用

- 毎月、Vercel の Usage で使用量を確認する。上限に近づいた場合は原因を調べ、Issue にする。

## OP02 攻撃時の対応

- 攻撃を受けたときは、Vercel の管理画面の Firewall で Attack Challenge Mode を有効にする。
