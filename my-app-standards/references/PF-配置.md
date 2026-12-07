---
title: 配置
tags: ["テンプレート"]
created: 2026-10-26
updated: 2026-11-07
---

# 配置

## PF01 配置と公開範囲

### 選び方

```mermaid
flowchart TD
    A[新しいアプリ] --> B{不特定多数に使わせてよい？<br>外部APIや自分の環境が、多くの利用に耐えられる？}
    B -- はい --> C[認証外<br>アプリ名.lateen-sail.dev]
    B -- いいえ --> D[認証内<br>portfolio.lateen-sail.dev/アプリ名]
    C --> E{コードを公開してよい？}
    D --> E
    E -- はい --> F[Public]
    E -- いいえ --> G[Private]
```

### ひな形

```mermaid
treeView-beta
    templates/
        in-auth/
            nextjs/
                next.config.ts ## 認証内の Next.js の配信パスと検索除外
            vite/
                vite.config.ts ## 認証内の Vite の配信パスと出力先
                vercel.json ## 配信パスの書き換えと検索除外
            portfolio/
                next.config.relayZones.ts ## アプリへの転送設定
                proxy.relayPaths.ts ## ログインを確認するパス
            noindex.html ## HTML に追加する検索除外の指定
        out-auth/
            vercel.json ## 独自サブドメインへの転送
            package.json ## ビルド時のデータ取得
            .github/
                workflows/
                    refresh-data.yml ## 本番の定期再デプロイ
```

### ルール

- Vercel のプロジェクトはアプリごとに分ける。
- 認証内外の配置と、コードの公開範囲は別に決める。
- portfolio と contact は基盤として、アプリの認証内外の区分から外し、サブドメインと Private を使う。

### 認証内

- 公開 URL は `portfolio.lateen-sail.dev/<アプリ名>` とし、portfolio のログイン後のリンクから開く。
- portfolio がログインを確かめ、パスを保ったままアプリへ転送する。転送先のオリジンは portfolio の環境変数に設定する。
- 配信パスと出力先はひな形にそろえる。手元のプレビューも同じ配信パスで確認する。
- アプリの `vercel.app` への直接アクセスは許可し、検索対象からは外す。`robots.txt` は noindex を読めるようクロールを許可する。
- Next.js はルートレイアウトの `metadata.robots` にも noindex を設定する。
- アプリはログイン状態や利用者によらず同じ画面を返す。
- Playwright の `baseURL` と `webServer.url` に配信パスを含める。

```mermaid
C4Deployment
    title 認証内のアプリのシステム構成
    Deployment_Node(browser, "利用者のブラウザ") {
        Container(ui, "アプリの画面", "React")
    }
    Deployment_Node(vercel, "Vercel") {
        Deployment_Node(pf, "portfolio のプロジェクト") {
            Container(proxy, "proxy と rewrites", "Next.js", "ログインを確かめて転送する")
        }
        Deployment_Node(appnode, "アプリのプロジェクト") {
            Container(app, "アプリ", "Next.js または Vite", "/アプリ名 の下で配信する")
        }
    }
    System_Ext(api, "外部API")
    Rel(ui, proxy, "portfolio.lateen-sail.dev/アプリ名")
    Rel(proxy, app, "転送する")
    Rel(ui, api, "取得する")
```

### 認証外

- 公開 URL は `<アプリ名>.lateen-sail.dev` とし、portfolio からサブドメインへリンクする。
- 静的ファイルとして配信し、外部データはビルド時に取得する。
- 出典、非公式であること、プライバシーの扱いを画面の下部などに表示する。

```mermaid
C4Deployment
    title 認証外のアプリのシステム構成
    Deployment_Node(browser, "利用者のブラウザ") {
        Container(ui, "アプリの画面", "React")
    }
    Deployment_Node(vercel, "Vercel") {
        Container(static, "静的なファイルとデータ", "アプリ名.lateen-sail.dev")
    }
    Deployment_Node(github, "GitHub Actions") {
        Container(job, "refresh-data", "1日1回")
    }
    System_Ext(api, "外部API")
    Rel(ui, static, "読み込む")
    Rel(job, static, "Deploy Hook で再デプロイする")
    Rel(static, api, "本番のビルドで取得する")
```

### リポジトリの公開範囲

| 公開範囲 | 判断基準 |
| --- | --- |
| Public | コードが公開してよい内容だけでできている。認証内のアプリでもよい |
| Private | コードに秘密情報、非公開の仕組み、個人情報を含む。またはコードを手元だけに置きたい |

## PF02 外部 API の扱い

### ルール

- 提供元の負担を小さく保ち、攻撃を受けにくい取得方法を選ぶ。
- 呼び出しは共通の部品に集約する。

| 配置 | 取得方法 |
| --- | --- |
| 認証内 | ブラウザから取得して保存する。リクエストは同時に送らず、間隔を空ける |
| 認証外 | 定期処理で取得したデータを静的ファイルで配信し、ブラウザはそのファイルを読む |

### 見本のデータ

```mermaid
treeView-beta
    fixtures/
        README.md ## ファイルごとの取得した日とリクエストのURL
        <API>/
            <エンドポイント>/
                <場面>.json ## success.json、empty.json、error.json
```

- モック・テスト・認証外のビルドで同じ `fixtures` を使う。
- テストに必要な成功・0件・エラーの場面を用意する。
- 成功と0件は実際の API から各場面を1回ずつ、間隔を空けて取得し、応答を保存する。エラーは提供元の仕様に沿って作成してよい。
- 件数は必要な量に絞り、項目と応答の形は保持する。
- 公開してよい情報だけを保存し、利用者の情報を含めない。
- `fixtures/README.md` にファイルごとの取得日とリクエスト URL を記録し、応答の形が変わったらデータと記録を更新する。
