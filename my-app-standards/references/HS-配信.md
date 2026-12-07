---
title: 配信
tags: ["テンプレート"]
created: 2026-10-25
updated: 2026-11-07
---

# 配信

## HS01 Vercel

### ひな形

```mermaid
treeView-beta
    templates/
        nextjs/
            vercel.json ## Next.js のインストール、配信地域、ヘッダー、CSP
        vite/
            vercel.json ## Vite のインストール、配信地域、ヘッダー、CSP、画面への書き換え
        out-auth/
            package.json ## 認証外のアプリのビルドにデータ取得を追加する
            .github/
                workflows/
                    refresh-data.yml ## 定期実行と手動実行で本番を再デプロイする
```

### 設定

| 設定 | 対象 | 値 |
| --- | --- | --- |
| Vercel Authentication | Preview | 有効 |
| Production Branch | Git | `main` |

- 環境変数は `.env.example` の指定に従い、Preview と Production に設定する。

### ルール

- CSP は、外部 API などアプリが読み込む場所だけを許可する。
- フォントは自分で配信する。
  - Next.js は `next/font`
  - Vite は Fontsource を使う。

### アクセス解析

- 必要なアプリだけ使う。
- 読み込み先を CSP の `script-src` に、送信先を `connect-src` に追加する。
- 送信先、送る内容、目的、止める方法を画面に書く。

### 認証外のデータ取得

| ビルド環境 | 取得元 |
| --- | --- |
| Production | 外部 API |
| Preview・手元 | リポジトリに置いた見本のデータ |

- `main` 向けの Deploy Hook を作り、URL をワークフローが参照する GitHub の Secret に設定する。
- 取得のリクエストは1件ずつ、間隔を空けて送る。
- 取得に失敗したときはビルドを失敗させ、前回のデプロイを残す。
- ビルド時に配信用データを生成し、生成先を Git から外す。

#### 生成先

```mermaid
treeView-beta
    scripts/
        fetch-data.mjs ## ビルド環境に応じた取得元から配信用データを生成する
    public/
        data/ ## 生成した配信用データ。Git から外す
    fixtures/ ## リポジトリに置く見本のデータ
```
